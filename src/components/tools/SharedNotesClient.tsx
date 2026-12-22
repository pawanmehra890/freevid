"use client";

import React, { useEffect, useState } from "react";
import { kindLabel, isMethodHeading, notesToText, SPOKEN_HEADING } from "@/lib/notes/reelNotes";
import { decodeShare, type SharedNotes } from "@/lib/notes/shareLink";

function track(event: string, params: Record<string, string | number> = {}) {
  try {
    const g = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    g?.("event", event, params);
  } catch {
    // ignore
  }
}

export default function SharedNotesClient() {
  const [state, setState] = useState<"loading" | "ok" | "bad">("loading");
  const [data, setData] = useState<SharedNotes | null>(null);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    decodeShare(window.location.hash).then((d) => {
      if (!alive) return;
      if (d && (d.n.sections.length || d.n.intro.length)) {
        setData(d);
        setState("ok");
        track("shared_notes_open", { kind: d.n.kind });
      } else {
        setState("bad");
        track("shared_notes_bad");
      }
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  if (state === "loading") {
    return <p className="text-center text-sm text-zinc-500">Notes khul rahe hain…</p>;
  }

  if (state === "bad" || !data) {
    return (
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 text-center space-y-3">
        <h1 className="text-xl font-extrabold text-zinc-900">Ye notes link poora nahi khula</h1>
        <p className="text-sm text-zinc-600">
          Shayad link adhoora copy hua hai. Bhejne wale se poora link dobara maangiye, ya apni Reel ke notes khud banaiye.
        </p>
        <a href="/reel-notes/" className="inline-block rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700">
          📝 Reel ke notes banaiye
        </a>
      </section>
    );
  }

  const notes = data.n;
  const checkable = (heading: string) => heading !== SPOKEN_HEADING && !isMethodHeading(heading);
  const numbered = (heading: string) => notes.kind === "recipe" && isMethodHeading(heading) && heading !== SPOKEN_HEADING;

  function shareShoppingList() {
    const lines: string[] = [];
    notes.sections.forEach((s, si) => {
      if (!checkable(s.heading)) return;
      const left = s.items.filter((_, ii) => !checked[`${si}-${ii}`]);
      if (left.length) lines.push("", `*${s.heading}*`, ...left.map((i) => `☐ ${i}`));
    });
    if (!lines.length) {
      setToast("Saara saaman tick ho chuka hai ✅");
      return;
    }
    track("shared_notes_shopping_list");
    const text = [`🛒 Shopping list: ${notes.title}`, ...lines, "", "List banayi: freevid.in/reel-notes"].join("\n");
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }

  async function copyNotes() {
    try {
      await navigator.clipboard.writeText(notesToText(notes, data?.u));
      setToast("Notes copy ho gaye ✅");
    } catch {
      setToast("Copy nahi ho paaya — text ko lamba dabakar copy kijiye");
    }
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl sm:rounded-3xl border border-indigo-200 bg-white p-4 sm:p-6 shadow-sm space-y-4">
        <p className="text-xs font-semibold text-zinc-500">📩 Kisi ne ye notes aapke saath share kiye hain</p>
        <div className="space-y-1">
          <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-700">
            {kindLabel(notes.kind)}
            {data.f && data.f !== 1 ? ` • ${data.f === 0.5 ? "½" : data.f}× quantity` : ""}
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-zinc-900">{notes.title}</h1>
        </div>

        {notes.intro.length > 0 && (
          <div className="space-y-1 text-sm text-zinc-700">
            {notes.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}

        {notes.sections.map((s, si) => (
          <div key={si} className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wide text-zinc-900">{s.heading}</h2>
            <ul className="space-y-1.5">
              {s.items.map((item, ii) => {
                const key = `${si}-${ii}`;
                return (
                  <li key={key} className="flex items-start gap-2 text-sm text-zinc-800">
                    {checkable(s.heading) ? (
                      <input
                        type="checkbox"
                        checked={!!checked[key]}
                        onChange={(e) => setChecked((c) => ({ ...c, [key]: e.target.checked }))}
                        className="mt-1 accent-indigo-600"
                        aria-label={item}
                      />
                    ) : (
                      <span className="mt-0.5 min-w-[1.25rem] text-xs font-bold text-indigo-600">
                        {numbered(s.heading) ? `${ii + 1}.` : "•"}
                      </span>
                    )}
                    <span className={checked[key] ? "text-zinc-400 line-through" : ""}>{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <div className="grid grid-cols-2 gap-2">
          {notes.kind === "recipe" ? (
            <button type="button" onClick={shareShoppingList} className="rounded-xl bg-green-600 px-3 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-green-700">
              🛒 Bacha saaman WhatsApp
            </button>
          ) : (
            <a
              href={`https://wa.me/?text=${encodeURIComponent(notesToText(notes, data.u))}`}
              target="_blank"
              rel="noopener"
              className="rounded-xl bg-green-600 px-3 py-2.5 text-center text-xs sm:text-sm font-bold text-white hover:bg-green-700"
            >
              WhatsApp par bhejein
            </a>
          )}
          <button type="button" onClick={copyNotes} className="rounded-xl border border-zinc-300 px-3 py-2.5 text-xs sm:text-sm font-semibold text-zinc-800 hover:bg-zinc-50">
            📋 Copy notes
          </button>
        </div>

        {data.u && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
            <a href={data.u} target="_blank" rel="noopener noreferrer nofollow" className="font-semibold text-indigo-700 hover:underline">
              Original Reel dekhiye ↗
            </a>
            <a href={`/?url=${encodeURIComponent(data.u)}`} className="font-semibold text-indigo-700 hover:underline">
              Video download karein →
            </a>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-6 text-center space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-zinc-900">Aap bhi kisi Reel ke notes banaiye</h2>
        <p className="text-sm text-zinc-700">
          Recipe, workout ya tips wali Reel ka link daaliye: saaf list, quantity 2× 3×, aur WhatsApp par share. Free, bina login.
        </p>
        <a
          href="/reel-notes/"
          onClick={() => track("shared_notes_cta")}
          className="inline-block rounded-xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-700"
        >
          📝 Apni Reel ke notes banaiye
        </a>
      </section>

      {toast && (
        <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-full bg-zinc-900 px-4 py-2 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
