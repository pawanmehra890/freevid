"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { encodeWav, cutClip } from "@/lib/media/wavEncoder";

const MAX_RINGTONE_SECONDS = 30;
const MIN_RINGTONE_SECONDS = 5;
const MAX_FILE_MB = 150;
const WAVE_BARS = 160;

type AudioContextCtor = typeof AudioContext;

function getAudioContextCtor(): AudioContextCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { AudioContext?: AudioContextCtor; webkitAudioContext?: AudioContextCtor };
  return w.AudioContext || w.webkitAudioContext || null;
}

function formatTime(seconds: number) {
  const s = Math.max(0, seconds);
  const m = Math.floor(s / 60);
  const rest = s - m * 60;
  return `${m}:${rest.toFixed(1).padStart(4, "0")}`;
}

function computePeaks(buffer: AudioBuffer, bars: number) {
  const data = buffer.getChannelData(0);
  const step = Math.max(1, Math.floor(data.length / bars));
  const peaks: number[] = [];
  for (let b = 0; b < bars; b++) {
    let max = 0;
    const from = b * step;
    const to = Math.min(data.length, from + step);
    for (let i = from; i < to; i += 16) {
      const v = Math.abs(data[i]);
      if (v > max) max = v;
    }
    peaks.push(max);
  }
  const top = Math.max(0.01, ...peaks);
  return peaks.map((p) => p / top);
}

export default function RingtoneMakerClient() {
  const [fileName, setFileName] = useState("");
  const [buffer, setBuffer] = useState<AudioBuffer | null>(null);
  const [peaks, setPeaks] = useState<number[]>([]);
  const [start, setStart] = useState(0);
  const [length, setLength] = useState(25);
  const [fade, setFade] = useState(true);
  const [loading, setLoading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneUrl, setDoneUrl] = useState<string | null>(null);

  const ctxRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const duration = buffer?.duration ?? 0;
  const clipLength = Math.min(length, Math.max(0, duration - start));

  const getCtx = () => {
    if (ctxRef.current) return ctxRef.current;
    const Ctor = getAudioContextCtor();
    if (!Ctor) return null;
    ctxRef.current = new Ctor();
    return ctxRef.current;
  };

  const stopPreview = useCallback(() => {
    try {
      sourceRef.current?.stop();
    } catch {
      // already stopped
    }
    sourceRef.current = null;
    setPlaying(false);
  }, []);

  useEffect(() => {
    return () => {
      stopPreview();
      ctxRef.current?.close().catch(() => {});
    };
  }, [stopPreview]);

  useEffect(() => {
    return () => {
      if (doneUrl) URL.revokeObjectURL(doneUrl);
    };
  }, [doneUrl]);

  // Draw waveform with the selected part highlighted.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || peaks.length === 0 || duration <= 0) return;
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    const g = canvas.getContext("2d");
    if (!g) return;
    g.scale(dpr, dpr);
    g.clearRect(0, 0, width, height);

    const selFrom = (start / duration) * width;
    const selTo = ((start + clipLength) / duration) * width;
    g.fillStyle = "rgba(79, 70, 229, 0.10)";
    g.fillRect(selFrom, 0, Math.max(2, selTo - selFrom), height);

    const barWidth = width / peaks.length;
    peaks.forEach((p, i) => {
      const x = i * barWidth;
      const h = Math.max(2, p * (height - 8));
      const inside = x + barWidth >= selFrom && x <= selTo;
      g.fillStyle = inside ? "#4f46e5" : "#d4d4d8";
      g.fillRect(x + barWidth * 0.15, (height - h) / 2, barWidth * 0.7, h);
    });
  }, [peaks, start, clipLength, duration]);

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    stopPreview();
    setError(null);
    setDoneUrl(null);
    setBuffer(null);
    setPeaks([]);
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setError(`File ${MAX_FILE_MB} MB se badi hai. Chhota gaana ya MP3 chuniye.`);
      return;
    }
    const ctx = getCtx();
    if (!ctx) {
      setError("Aapka browser audio edit nahi kar sakta. Chrome ya Safari ka naya version use kijiye.");
      return;
    }
    setLoading(true);
    setFileName(file.name.replace(/\.[^.]+$/, ""));
    try {
      const data = await file.arrayBuffer();
      const decoded = await new Promise<AudioBuffer>((resolve, reject) => {
        // callback form works on older Safari too
        ctx.decodeAudioData(data, resolve, reject);
      });
      setBuffer(decoded);
      setPeaks(computePeaks(decoded, WAVE_BARS));
      setStart(0);
      setLength(Math.min(25, Math.floor(decoded.duration) || MIN_RINGTONE_SECONDS));
    } catch {
      setError("Ye file padhi nahi ja saki. MP3, M4A, WAV ya MP4 video chuniye.");
    } finally {
      setLoading(false);
    }
  };

  const playPreview = async () => {
    if (!buffer) return;
    const ctx = getCtx();
    if (!ctx) return;
    stopPreview();
    if (ctx.state === "suspended") await ctx.resume();
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    if (fade) {
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(1, now + 0.3);
      gain.gain.setValueAtTime(1, now + Math.max(0.3, clipLength - 1.5));
      gain.gain.linearRampToValueAtTime(0, now + clipLength);
    }
    src.connect(gain).connect(ctx.destination);
    src.onended = () => {
      if (sourceRef.current === src) {
        sourceRef.current = null;
        setPlaying(false);
      }
    };
    src.start(0, start, clipLength);
    sourceRef.current = src;
    setPlaying(true);
  };

  const makeRingtone = () => {
    if (!buffer || clipLength <= 0) return;
    stopPreview();
    const channels = Array.from({ length: Math.min(2, buffer.numberOfChannels) }, (_, c) =>
      buffer.getChannelData(c)
    );
    const clip = cutClip(channels, buffer.sampleRate, {
      start,
      length: clipLength,
      fadeIn: fade ? 0.3 : 0,
      fadeOut: fade ? 1.5 : 0,
    });
    const wav = encodeWav(clip, buffer.sampleRate);
    const blob = new Blob([wav], { type: "audio/wav" });
    if (doneUrl) URL.revokeObjectURL(doneUrl);
    const url = URL.createObjectURL(blob);
    setDoneUrl(url);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${(fileName || "freevid").slice(0, 60)}-ringtone.wav`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const maxStart = Math.max(0, duration - MIN_RINGTONE_SECONDS);

  return (
    <section className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-sm space-y-6">
      <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 px-4 py-8 text-center hover:bg-indigo-50">
        <span className="text-3xl">🎵</span>
        <span className="text-sm font-bold text-indigo-700">
          {fileName ? `Chuna gaya: ${fileName}` : "Gaana ya video chuniye"}
        </span>
        <span className="text-xs text-zinc-600">MP3, M4A, WAV ya MP4 — file aapke phone se bahar nahi jaati</span>
        <input
          type="file"
          accept="audio/*,video/*,.mp3,.m4a,.wav,.mp4"
          className="hidden"
          onChange={(e) => onFile(e.target.files?.[0])}
        />
      </label>

      {loading && <p className="text-center text-sm text-zinc-600">Gaana khul raha hai…</p>}
      {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      {buffer && (
        <div className="space-y-5">
          <canvas ref={canvasRef} className="h-24 w-full rounded-xl bg-zinc-50" aria-label="Gaane ki waveform" />

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-zinc-700">
              <span>Shuru: {formatTime(start)}</span>
              <span>Gaana: {formatTime(duration)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={maxStart}
              step={0.1}
              value={Math.min(start, maxStart)}
              onChange={(e) => {
                stopPreview();
                setStart(Number(e.target.value));
              }}
              className="w-full accent-indigo-600"
              aria-label="Ringtone kahan se shuru ho"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-zinc-700">
              <span>Lambai: {clipLength.toFixed(1)} sec</span>
              <span>Max {MAX_RINGTONE_SECONDS} sec</span>
            </div>
            <input
              type="range"
              min={MIN_RINGTONE_SECONDS}
              max={MAX_RINGTONE_SECONDS}
              step={1}
              value={length}
              onChange={(e) => {
                stopPreview();
                setLength(Number(e.target.value));
              }}
              className="w-full accent-indigo-600"
              aria-label="Ringtone kitne second ki ho"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-zinc-700">
            <input type="checkbox" checked={fade} onChange={(e) => setFade(e.target.checked)} />
            Aakhir mein awaaz dheere-dheere band ho (fade)
          </label>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={playing ? stopPreview : playPreview}
              className="flex-1 rounded-xl border border-indigo-200 px-4 py-3 text-sm font-bold text-indigo-700 hover:bg-indigo-50"
            >
              {playing ? "⏹ Rokein" : "▶ Sunkar dekhein"}
            </button>
            <button
              type="button"
              onClick={makeRingtone}
              className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white hover:bg-indigo-700"
            >
              ⬇ Ringtone download karein
            </button>
          </div>

          {doneUrl && (
            <div className="space-y-2 rounded-xl bg-green-50 p-4 text-sm text-green-900">
              <p className="font-bold">Ringtone ban gayi! File Downloads folder mein hai.</p>
              <p>
                <strong>Android:</strong> Settings → Sound → Phone ringtone → “+” ya “From files” → Downloads se ye
                file chuniye.
              </p>
              <p>
                <strong>iPhone:</strong> GarageBand mein file import karke Share → Ringtone → Export kijiye (neeche
                poora tarika hai).
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
