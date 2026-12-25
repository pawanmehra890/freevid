"use client";

import React, { useEffect, useRef, useState } from "react";

interface Shot {
  url: string;
  blob: Blob;
  time: number;
  name: string;
}

function track(event: string, params: Record<string, string | number> = {}) {
  try {
    const g = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    g?.("event", event, params);
  } catch {
    // ignore
  }
}

function fmt(t: number) {
  if (!isFinite(t)) return "0:00";
  const m = Math.floor(t / 60);
  const s = t - m * 60;
  return `${m}:${s.toFixed(1).padStart(4, "0")}`;
}

/** Sharpness score: variance of a Laplacian on a small grayscale copy (higher = sharper). */
function sharpness(video: HTMLVideoElement, scratch: HTMLCanvasElement): number {
  const w = 160;
  const h = Math.max(1, Math.round((video.videoHeight / video.videoWidth) * w));
  scratch.width = w;
  scratch.height = h;
  const ctx = scratch.getContext("2d", { willReadFrequently: true });
  if (!ctx) return 0;
  ctx.drawImage(video, 0, 0, w, h);
  const d = ctx.getImageData(0, 0, w, h).data;
  const g = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) g[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
  let sum = 0;
  let sumSq = 0;
  let n = 0;
  let bright = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const lap = 4 * g[i] - g[i - 1] - g[i + 1] - g[i - w] - g[i + w];
      sum += lap;
      sumSq += lap * lap;
      bright += g[i];
      n++;
    }
  }
  if (!n) return 0;
  const mean = sum / n;
  const avgBright = bright / n;
  // Very dark frames (fades, black screens) score low.
  const darkPenalty = avgBright < 25 ? 0.2 : 1;
  return (sumSq / n - mean * mean) * darkPenalty;
}

function seek(video: HTMLVideoElement, t: number): Promise<void> {
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      video.removeEventListener("seeked", finish);
      resolve();
    };
    video.addEventListener("seeked", finish);
    video.currentTime = Math.min(Math.max(0, t), Math.max(0, video.duration - 0.05));
    setTimeout(finish, 3000);
  });
}

export default function VideoFrameClient() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const scratchRef = useRef<HTMLCanvasElement | null>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [fileName, setFileName] = useState("video");
  const [duration, setDuration] = useState(0);
  const [time, setTime] = useState(0);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [shots, setShots] = useState<Shot[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [collage, setCollage] = useState<Shot | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    return () => {
      if (src) URL.revokeObjectURL(src);
    };
  }, [src]);

  function pickFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    shots.forEach((s) => URL.revokeObjectURL(s.url));
    setShots([]);
    if (collage) URL.revokeObjectURL(collage.url);
    setCollage(null);
    setError(null);
    setSize(null);
    setDuration(0);
    setTime(0);
    setFileName(f.name.replace(/\.[^.]+$/, "").slice(0, 40) || "video");
    setSrc(URL.createObjectURL(f));
    track("video_photo_file", { mb: Math.round(f.size / 1e6) });
  }

  function onLoaded() {
    const v = videoRef.current;
    if (!v) return;
    setDuration(v.duration || 0);
    setSize({ w: v.videoWidth, h: v.videoHeight });
    if (!v.videoWidth) setError("Is video ki picture browser nahi padh paaya. Doosra browser (Chrome) ya doosri video try kijiye.");
  }

  async function grab(label?: string): Promise<Shot | null> {
    const v = videoRef.current;
    if (!v || !v.videoWidth) return null;
    const c = document.createElement("canvas");
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    const ctx = c.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(v, 0, 0, c.width, c.height);
    const blob: Blob | null = await new Promise((res) => c.toBlob(res, "image/jpeg", 0.95));
    if (!blob) return null;
    const t = v.currentTime;
    return {
      url: URL.createObjectURL(blob),
      blob,
      time: t,
      name: `${fileName}-${label || fmt(t).replace(/[:.]/g, "-")}.jpg`,
    };
  }

  async function takePhoto() {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    const s = await grab();
    if (s) {
      setShots((list) => [s, ...list]);
      setToast("Photo le li 📸");
      track("video_photo_take");
    }
  }

  async function step(delta: number) {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    await seek(v, v.currentTime + delta);
    setTime(v.currentTime);
  }

  async function bestNine() {
    const v = videoRef.current;
    if (!v || !duration) return;
    v.pause();
    if (!scratchRef.current) scratchRef.current = document.createElement("canvas");
    const scratch = scratchRef.current;
    const count = duration < 6 ? 4 : 9;
    const start = duration * 0.04;
    const end = duration * 0.96;
    const gap = (end - start) / count;
    const found: Shot[] = [];
    try {
      for (let i = 0; i < count; i++) {
        setBusy(`Sabse saaf photos dhoondh rahe hain… ${i + 1}/${count}`);
        const center = start + gap * (i + 0.5);
        const spread = Math.min(0.4, gap / 3);
        let bestT = center;
        let bestScore = -1;
        for (const off of [-spread, 0, spread]) {
          await seek(v, center + off);
          const sc = sharpness(v, scratch);
          if (sc > bestScore) {
            bestScore = sc;
            bestT = v.currentTime;
          }
        }
        await seek(v, bestT);
        const s = await grab(`best-${i + 1}`);
        if (s) found.push(s);
      }
      setShots((list) => [...found, ...list]);
      setTime(v.currentTime);
      setToast(`${found.length} saaf photos taiyaar ✨`);
      track("video_photo_best", { count: found.length, secs: Math.round(duration) });
    } catch {
      setError("Photos nikaalte waqt dikkat aayi. Video thodi chhoti karke ya Chrome mein try kijiye.");
    } finally {
      setBusy(null);
    }
  }

  function download(s: Shot) {
    const a = document.createElement("a");
    a.href = s.url;
    a.download = s.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    track("video_photo_download");
  }

  async function share(s: Shot) {
    const file = new File([s.blob], s.name, { type: "image/jpeg" });
    const nav = navigator as Navigator & {
      canShare?: (d: { files: File[] }) => boolean;
      share?: (d: { files?: File[]; title?: string; text?: string }) => Promise<void>;
    };
    if (nav.canShare?.({ files: [file] }) && nav.share) {
      await nav.share({ files: [file], title: "Photo", text: "Video se photo nikaali: freevid.in/video-se-photo" }).catch(() => undefined);
      track("video_photo_share");
    } else {
      download(s);
    }
  }

  async function downloadAll() {
    for (const s of shots) {
      download(s);
      await new Promise((r) => setTimeout(r, 350));
    }
  }

  /** Joins up to 9 photos into one grid image (2×2 or 3×3) for WhatsApp/Status. Runs only in the browser. */
  async function makeCollage() {
    const pick = shots.slice(0, 9);
    if (pick.length < 2) return;
    setBusy("Collage ban raha hai…");
    try {
      const imgs = await Promise.all(pick.map((s) => createImageBitmap(s.blob)));
      const cols = pick.length <= 4 ? 2 : 3;
      const rows = Math.ceil(pick.length / cols);
      const cellW = cols === 2 ? 720 : 600;
      const ratio = imgs[0].height / imgs[0].width || 1;
      const cellH = Math.round(cellW * Math.min(Math.max(ratio, 0.5), 1.8));
      const gap = 8;
      const c = document.createElement("canvas");
      c.width = cols * cellW + (cols + 1) * gap;
      c.height = rows * cellH + (rows + 1) * gap;
      const ctx = c.getContext("2d");
      if (!ctx) throw new Error("no canvas");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, c.width, c.height);
      imgs.forEach((img, i) => {
        const x = gap + (i % cols) * (cellW + gap);
        const y = gap + Math.floor(i / cols) * (cellH + gap);
        // object-fit: cover
        const scale = Math.max(cellW / img.width, cellH / img.height);
        const sw = cellW / scale;
        const sh = cellH / scale;
        ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, cellW, cellH);
        img.close();
      });
      const blob: Blob | null = await new Promise((res) => c.toBlob(res, "image/jpeg", 0.92));
      if (!blob) throw new Error("no blob");
      if (collage) URL.revokeObjectURL(collage.url);
      setCollage({ url: URL.createObjectURL(blob), blob, time: 0, name: `${fileName}-collage.jpg` });
      setToast("Collage taiyaar 🧩");
      track("video_photo_collage", { count: pick.length });
    } catch {
      setError("Collage nahi ban paaya. Chrome mein try kijiye.");
    } finally {
      setBusy(null);
    }
  }

  function remove(i: number) {
    setShots((list) => {
      URL.revokeObjectURL(list[i].url);
      return list.filter((_, j) => j !== i);
    });
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-4 sm:p-6 shadow-sm space-y-4">
        <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-indigo-300 bg-indigo-50/50 px-4 py-6 text-center hover:bg-indigo-50">
          <span className="text-3xl">🎞️</span>
          <span className="text-sm font-bold text-indigo-800">{src ? "Doosri video chuniye" : "Video chuniye (Gallery / Files)"}</span>
          <span className="text-xs text-zinc-500">Video aapke phone mein hi rehti hai, kahin upload nahi hoti</span>
          <input type="file" accept="video/*" onChange={pickFile} className="hidden" />
        </label>

        {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        {src && (
          <div className="space-y-3">
            <video
              ref={videoRef}
              src={src}
              controls
              playsInline
              muted
              preload="auto"
              onLoadedMetadata={onLoaded}
              onTimeUpdate={(e) => setTime((e.target as HTMLVideoElement).currentTime)}
              onError={() => setError("Ye video browser mein nahi chal rahi. Chrome ya doosri video try kijiye.")}
              className="w-full max-h-[60vh] rounded-xl bg-black"
            />
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span>
                {fmt(time)} / {fmt(duration)}
              </span>
              {size && size.w > 0 && (
                <span>
                  Photo quality: {size.w}×{size.h}
                </span>
              )}
            </div>
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.01}
              value={Math.min(time, duration || 0)}
              onChange={(e) => {
                const v = videoRef.current;
                if (!v) return;
                v.pause();
                v.currentTime = Number(e.target.value);
                setTime(Number(e.target.value));
              }}
              className="w-full accent-indigo-600"
              aria-label="Video mein jagah chuniye"
            />
            <div className="grid grid-cols-4 gap-2 text-xs font-semibold">
              <button type="button" onClick={() => void step(-1)} className="rounded-lg border border-zinc-300 py-2 hover:bg-zinc-50">
                ⏪ 1 sec
              </button>
              <button type="button" onClick={() => void step(-1 / 30)} className="rounded-lg border border-zinc-300 py-2 hover:bg-zinc-50">
                ◀ 1 frame
              </button>
              <button type="button" onClick={() => void step(1 / 30)} className="rounded-lg border border-zinc-300 py-2 hover:bg-zinc-50">
                1 frame ▶
              </button>
              <button type="button" onClick={() => void step(1)} className="rounded-lg border border-zinc-300 py-2 hover:bg-zinc-50">
                1 sec ⏩
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => void takePhoto()}
                disabled={!!busy}
                className="rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                📸 Ye photo lijiye
              </button>
              <button
                type="button"
                onClick={() => void bestNine()}
                disabled={!!busy || !duration}
                className="rounded-xl bg-amber-500 px-4 py-3 text-sm font-bold text-white hover:bg-amber-600 disabled:opacity-60"
              >
                {busy ? "⏳ Dhoondh rahe hain…" : "✨ Sabse saaf 9 photos apne aap"}
              </button>
            </div>
            {busy && <p className="text-center text-xs text-amber-700">{busy}</p>}
          </div>
        )}
      </section>

      {shots.length > 0 && (
        <section className="rounded-2xl sm:rounded-3xl border border-indigo-200 bg-white p-4 sm:p-6 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-extrabold text-zinc-900">Aapki photos ({shots.length})</h2>
            <span className="flex gap-3">
              {shots.length >= 2 && (
                <button type="button" onClick={() => void makeCollage()} disabled={!!busy} className="text-xs font-bold text-amber-700 hover:underline disabled:opacity-60">
                  🧩 Ek collage banaiye
                </button>
              )}
              <button type="button" onClick={() => void downloadAll()} className="text-xs font-bold text-indigo-700 hover:underline">
                ⬇ Sab download karein
              </button>
            </span>
          </div>
          {collage && (
            <figure className="space-y-2 rounded-xl border border-amber-200 bg-amber-50/50 p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={collage.url} alt="Photos ka collage" className="w-full rounded-lg border border-zinc-200" />
              <figcaption className="flex items-center justify-between gap-2 text-xs">
                <span className="text-zinc-600">Pehli {Math.min(shots.length, 9)} photos ek hi photo mein. Status ya DP ke liye.</span>
                <span className="flex gap-3">
                  <button type="button" onClick={() => void share(collage)} className="font-bold text-green-700">
                    Share
                  </button>
                  <button type="button" onClick={() => download(collage)} className="font-bold text-indigo-700">
                    Save
                  </button>
                </span>
              </figcaption>
            </figure>
          )}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {shots.map((s, i) => (
              <figure key={s.url} className="space-y-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.url} alt={`Video se photo ${fmt(s.time)}`} className="w-full rounded-lg border border-zinc-200 object-cover" />
                <figcaption className="flex items-center justify-between gap-1 text-[11px] text-zinc-500">
                  <span>{fmt(s.time)}</span>
                  <span className="flex gap-2">
                    <button type="button" onClick={() => void share(s)} className="font-bold text-green-700">
                      Share
                    </button>
                    <button type="button" onClick={() => download(s)} className="font-bold text-indigo-700">
                      Save
                    </button>
                    <button type="button" onClick={() => remove(i)} className="text-zinc-400" aria-label="Hatao">
                      ✕
                    </button>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {toast && (
        <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-full bg-zinc-900 px-4 py-2 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
