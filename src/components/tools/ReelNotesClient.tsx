"use client";

import React, { useEffect, useState } from "react";
import { encodeShare, slimNotes } from "@/lib/notes/shareLink";
import { buildReelNotes, kindLabel, notesToText, scaleNotes, isMethodHeading, type ReelNotes, mergeSpokenNotes, SPOKEN_HEADING } from "@/lib/notes/reelNotes";

const STORAGE_KEY = "freevid_reel_notes_v1";
const MAX_SAVED = 100;

interface SavedNote {
  id: string;
  url: string;
  savedAt: number;
  notes: ReelNotes;
  caption: string;
}

interface ApiResult {
  success?: boolean;
  url?: string;
  caption?: string;
  title?: string;
  uploader?: string;
  thumbnail?: string;
  error?: string;
}

function loadSaved(): SavedNote[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list = raw ? (JSON.parse(raw) as SavedNote[]) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function storeSaved(list: SavedNote[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, MAX_SAVED)));
  } catch {
    // storage full or blocked — the note still shows on screen
  }
}

// Google Analytics event (no-op if analytics is blocked or not loaded).
function track(event: string, params: Record<string, string | number> = {}) {
  try {
    const g = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    g?.("event", event, params);
  } catch {
    // ignore
  }
}

function extractUrl(text: string) {
  const m = text.match(/https?:\/\/[^\s]+/i);
  return (m ? m[0] : text).trim();
}

export default function ReelNotesClient() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notes, setNotes] = useState<ReelNotes | null>(null);
  const [caption, setCaption] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [thumbnail, setThumbnail] = useState<string | undefined>(undefined);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [toast, setToast] = useState<string | null>(null);
  const [saved, setSaved] = useState<SavedNote[]>([]);
  const [factor, setFactor] = useState(1);
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [audioDone, setAudioDone] = useState(false);
  const [failedUrl, setFailedUrl] = useState("");

  useEffect(() => {
    setSaved(loadSaved());
    // Allow freevid.in/reel-notes/?url=… (shared links, link trick)
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("url") || params.get("text") || "";
    if (fromQuery) {
      const u = extractUrl(fromQuery);
      setInput(u);
      void makeNotes(u);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  async function makeNotes(rawUrl?: string) {
    const url = extractUrl(rawUrl ?? input);
    if (!url) {
      setError("Pehle Reel ya video ka link paste kijiye.");
      return;
    }
    setLoading(true);
    setError(null);
    setNotes(null);
    setChecked({});
    setFactor(1);
    setAudioError(null);
    setAudioDone(false);
    setFailedUrl("");
    try {
      const resp = await fetch(`/api/reel-notes/?url=${encodeURIComponent(url)}`);
      const data = (await resp.json().catch(() => ({}))) as ApiResult;
      if (!resp.ok || !data.caption) {
        setError(data.error || "Notes nahi ban paaye. Link check karke dobara try kijiye.");
        track("reel_notes_failed", { status: resp.status });
        if (resp.status === 404) setFailedUrl(url);
        return;
      }
      setCaption(data.caption);
      setSourceUrl(data.url || url);
      setThumbnail(data.thumbnail);
      const built = buildReelNotes({ caption: data.caption, title: data.title, uploader: data.uploader });
      setNotes(built);
      track("reel_notes_created", {
        kind: built.kind,
        sections: built.sections.length,
        empty: built.sections.length === 0 && built.intro.length === 0 ? 1 : 0,
      });
    } catch {
      setError("Internet ya server mein dikkat hai. Thodi der baad try kijiye.");
    } finally {
      setLoading(false);
    }
  }

  async function copy(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      setToast(`${label} copy ho gaya ✅`);
    } catch {
      setToast("Copy nahi ho paaya — text ko lamba dabakar copy kijiye");
    }
  }

  async function shareLink() {
    if (!notes) return;
    try {
      const code = await encodeShare({ v: 1, n: slimNotes(scaleNotes(notes, factor)), u: sourceUrl || undefined, f: factor });
      const url = `${window.location.origin}/n/#${code}`;
      const text = `${kindLabel(notes.kind)}: ${notes.title}\n👉 ${url}`;
      track("reel_notes_share_link", { kind: notes.kind, len: url.length });
      const nav = navigator as Navigator & { share?: (d: { title?: string; text?: string; url?: string }) => Promise<void> };
      if (nav.share && /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)) {
        await nav.share({ title: notes.title, text: `${kindLabel(notes.kind)}: ${notes.title}`, url }).catch(() => undefined);
        return;
      }
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    } catch {
      setToast("Link nahi ban paaya. 'WhatsApp' button se text bhej dijiye.");
    }
  }

  function shareWhatsApp() {
    if (!notes) return;
    const text = notesToText(scaleNotes(notes, factor), sourceUrl);
    track("reel_notes_whatsapp", { kind: notes.kind });
    track("reel_notes_shopping_list", { factor });
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }

  async function makeAudioNotes(where: string, urlOverride?: string) {
    const url = urlOverride || sourceUrl;
    if (!url || audioLoading) return;
    setAudioLoading(true);
    setAudioError(null);
    track("audio_notes_start", { where, kind: notes?.kind || "none" });
    try {
      const resp = await fetch(`/api/reel-notes/audio/?url=${encodeURIComponent(url)}`);
      const data = (await resp.json().catch(() => ({}))) as { transcript?: string; error?: string; code?: string };
      if (!resp.ok || !data.transcript) {
        setAudioError(data.error || "Awaaz se notes nahi ban paaye. Thodi der baad try kijiye.");
        track("audio_notes_failed", { code: data.code || String(resp.status) });
        return;
      }
      if (!notes) {
        setSourceUrl(url);
        setCaption("");
        setError(null);
        setFailedUrl("");
      }
      setNotes((n) => mergeSpokenNotes(n, data.transcript || ""));
      setAudioDone(true);
      track("audio_notes_created", { where, chars: (data.transcript || "").length });
    } catch {
      setAudioError("Internet ya server mein dikkat hai. Thodi der baad try kijiye.");
    } finally {
      setAudioLoading(false);
    }
  }

  const audioLabel = audioLoading ? "🎙️ Reel sun rahe hain… (20–40 second)" : "🎙️ Reel ki awaaz se notes banaiye";

  function saveNote() {
    if (!notes) return;
    const list = loadSaved().filter((n) => n.url !== sourceUrl);
    const entry: SavedNote = {
      id: `${Date.now()}`,
      url: sourceUrl,
      savedAt: Date.now(),
      notes,
      caption,
    };
    const next = [entry, ...list];
    storeSaved(next);
    setSaved(next.slice(0, MAX_SAVED));
    setToast("Meri Notes mein save ho gaya ⭐");
    track("reel_notes_saved", { kind: notes.kind });
  }

  function downloadTxt() {
    if (!notes) return;
    const blob = new Blob([notesToText(scaleNotes(notes, factor), sourceUrl)], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${notes.title.replace(/[^\p{L}\p{N}]+/gu, "-").slice(0, 50) || "reel-notes"}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function openSaved(n: SavedNote) {
    setFactor(1);
    setNotes(n.notes);
    setCaption(n.caption);
    setSourceUrl(n.url);
    setThumbnail(undefined);
    setChecked({});
    setError(null);
    setInput(n.url);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deleteSaved(id: string) {
    const next = loadSaved().filter((n) => n.id !== id);
    storeSaved(next);
    setSaved(next);
  }

  const view = notes ? scaleNotes(notes, factor) : null;
  const isEmpty = notes && notes.sections.length === 0 && notes.intro.length === 0;

  function shareShoppingList() {
    if (!view) return;
    const lines: string[] = [];
    view.sections.forEach((s, si) => {
      if (isMethodHeading(s.heading)) return;
      const left = s.items.filter((_, ii) => !checked[`${si}-${ii}`]);
      if (left.length === 0) return;
      lines.push("", `*${s.heading}*`, ...left.map((i) => `☐ ${i}`));
    });
    if (lines.length === 0) {
      setToast("Saara saaman tick ho chuka hai ✅");
      return;
    }
    const head = `🛒 Shopping list: ${view.title}${factor !== 1 ? ` (${factor}× quantity)` : ""}`;
    const text = [head, ...lines, "", "List banayi: freevid.in/reel-notes"].join("\n");
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }
  const checkable = (heading: string) =>
    heading !== SPOKEN_HEADING && !(notes?.kind === "recipe" && /method|step|विधि/i.test(heading));

  return (
    <div className="space-y-6">
      <section className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-4 sm:p-6 shadow-sm space-y-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void makeNotes();
          }}
          className="flex flex-col gap-2 sm:flex-row"
        >
          <input
            type="url"
            inputMode="url"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Reel / Short / video ka link paste kijiye"
            className="flex-1 rounded-xl border border-zinc-300 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none"
            aria-label="Video link"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Notes ban rahe hain…" : "📝 Notes banaiye"}
          </button>
        </form>
        <p className="text-xs text-zinc-500">
          Instagram Reel, YouTube Short/video, Facebook, Threads, Pinterest — public video ka link. Login ki zaroorat nahi.
        </p>
        {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {error && failedUrl && (
          <div className="space-y-2">
            <button
              type="button"
              disabled={audioLoading}
              onClick={() => void makeAudioNotes("no_caption", failedUrl)}
              className="w-full rounded-xl bg-amber-500 px-4 py-3 text-sm font-bold text-white hover:bg-amber-600 disabled:opacity-70"
            >
              {audioLabel}
            </button>
            {audioError && <p className="text-sm text-red-700">{audioError}</p>}
          </div>
        )}
        {notes && !isEmpty && audioError && <p className="text-sm text-red-700">{audioError}</p>}
      </section>

      {notes && (
        <section className="rounded-2xl sm:rounded-3xl border border-indigo-200 bg-white p-4 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-start gap-3">
            {thumbnail && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={thumbnail} alt="" className="h-20 w-14 shrink-0 rounded-lg object-cover" referrerPolicy="no-referrer" />
            )}
            <div className="space-y-1">
              <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
                {kindLabel(notes.kind)}
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-zinc-900">{notes.title}</h2>
            </div>
          </div>

          {isEmpty ? (
            <div className="space-y-2">
              <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
                Is Reel ke caption mein kaam ki baat likhi nahi hai. Koi baat nahi — Reel mein jo bola gaya hai, usse notes
                bana dete hain.
              </p>
              <button
                type="button"
                disabled={audioLoading}
                onClick={() => void makeAudioNotes("empty")}
                className="w-full rounded-xl bg-amber-500 px-4 py-3 text-sm font-bold text-white hover:bg-amber-600 disabled:opacity-70"
              >
                {audioLabel}
              </button>
              {audioError && <p className="text-sm text-red-700">{audioError}</p>}
            </div>
          ) : (
            <>
              {notes.intro.length > 0 && (
                <div className="space-y-1 text-sm text-zinc-700">
                  {notes.intro.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              )}
              {notes.kind === "recipe" && (
                <div className="space-y-2 rounded-xl bg-indigo-50/60 p-3">
                  <p className="text-xs font-bold text-indigo-900">
                    🍽️ Kitna banana hai? Saaman ki quantity apne aap badal jayegi
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[0.5, 1, 2, 3, 4].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => {
                          setFactor(f);
                          track("reel_notes_scale", { factor: f });
                        }}
                        className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                          factor === f ? "bg-indigo-600 text-white" : "bg-white text-indigo-700 border border-indigo-200"
                        }`}
                      >
                        {f === 0.5 ? "½×" : `${f}×`}
                        {f === 1 ? " (Reel jitna)" : ""}
                      </button>
                    ))}
                  </div>
                  {factor !== 1 && (
                    <p className="text-[11px] text-indigo-800">
                      Namak, mirch aur masale swaad anusaar thoda kam-zyada kar lijiye — ye seedha guna nahi hote.
                    </p>
                  )}
                </div>
              )}
              {view!.sections.map((s, si) => (
                <div key={si} className="space-y-2">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-zinc-900">{s.heading}</h3>
                  <ul className="space-y-1.5">
                    {s.items.map((item, ii) => {
                      const key = `${si}-${ii}`;
                      const numbered = notes.kind === "recipe" && /method|step|विधि/i.test(s.heading);
                      return (
                        <li key={key} className="flex items-start gap-2 text-sm text-zinc-800">
                          {checkable(s.heading) && !numbered ? (
                            <input
                              type="checkbox"
                              checked={!!checked[key]}
                              onChange={(e) => setChecked((c) => ({ ...c, [key]: e.target.checked }))}
                              className="mt-1 accent-indigo-600"
                              aria-label={item}
                            />
                          ) : (
                            <span className="mt-0.5 min-w-[1.25rem] text-xs font-bold text-indigo-600">
                              {numbered ? `${ii + 1}.` : "•"}
                            </span>
                          )}
                          <span className={checked[key] ? "text-zinc-400 line-through" : ""}>{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </>
          )}

          {(notes.hashtags.length > 0 || notes.mentions.length > 0) && (
            <p className="text-xs text-zinc-500 break-words">
              {[...notes.mentions, ...notes.hashtags].join(" ")}
            </p>
          )}

          <button
            type="button"
            onClick={() => void shareLink()}
            className="w-full rounded-xl border-2 border-green-600 bg-green-50 px-4 py-3 text-sm font-bold text-green-800 hover:bg-green-100"
          >
            🔗 Notes ka link bhejiye (family group ke liye)
          </button>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <button type="button" onClick={saveNote} className="rounded-xl bg-indigo-600 px-3 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-indigo-700">
              ⭐ Save
            </button>
            <button type="button" onClick={shareWhatsApp} className="rounded-xl bg-green-600 px-3 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-green-700">
              WhatsApp
            </button>
            <button type="button" onClick={() => copy(notesToText(scaleNotes(notes, factor), sourceUrl), "Notes")} className="rounded-xl border border-zinc-300 px-3 py-2.5 text-xs sm:text-sm font-semibold text-zinc-800 hover:bg-zinc-50">
              📋 Copy notes
            </button>
            <button type="button" onClick={downloadTxt} className="rounded-xl border border-zinc-300 px-3 py-2.5 text-xs sm:text-sm font-semibold text-zinc-800 hover:bg-zinc-50">
              ⬇ .txt
            </button>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
            {notes.kind === "recipe" && (
              <button type="button" onClick={shareShoppingList} className="font-semibold text-green-700 hover:underline">
                🛒 Bacha saaman WhatsApp karein
              </button>
            )}
            <button type="button" onClick={() => copy(caption, "Poora caption")} className="font-semibold text-indigo-700 hover:underline">
              Poora caption copy karein
            </button>
            {!isEmpty && !audioDone && (
              <button
                type="button"
                disabled={audioLoading}
                onClick={() => void makeAudioNotes("link")}
                className="font-semibold text-amber-700 hover:underline disabled:opacity-60"
              >
                {audioLoading ? "🎙️ Reel sun rahe hain…" : "🎙️ Reel mein jo bola gaya, wo bhi jodiye"}
              </button>
            )}
            <a href={`/?url=${encodeURIComponent(sourceUrl)}`} className="font-semibold text-indigo-700 hover:underline">
              Video bhi download karein →
            </a>
          </div>
        </section>
      )}

      {saved.length > 0 && (
        <section className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-4 sm:p-6 shadow-sm space-y-3">
          <h2 className="text-base sm:text-lg font-extrabold text-zinc-900">⭐ Meri Notes ({saved.length})</h2>
          <p className="text-xs text-zinc-500">Ye notes sirf isi phone/browser mein save hain.</p>
          <ul className="divide-y divide-zinc-100">
            {saved.map((n) => (
              <li key={n.id} className="flex items-center justify-between gap-3 py-2">
                <button type="button" onClick={() => openSaved(n)} className="flex-1 text-left">
                  <span className="block text-xs font-bold text-indigo-700">{kindLabel(n.notes.kind)}</span>
                  <span className="block text-sm text-zinc-800 line-clamp-1">{n.notes.title}</span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteSaved(n.id)}
                  className="text-xs text-zinc-400 hover:text-red-600"
                  aria-label="Note hataiye"
                >
                  Hataiye
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {toast && (
        <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-zinc-900 px-4 py-2 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
