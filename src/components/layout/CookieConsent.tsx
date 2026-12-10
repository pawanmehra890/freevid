"use client";

import React, { useState, useEffect } from "react";

const CONSENT_KEY = "freevid_cookie_consent_v1";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("/sw.js").catch(() => {});
      }
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) setVisible(true);
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleChoice = (choice: "accepted" | "essential") => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 max-w-2xl mx-auto rounded-2xl bg-white/95 backdrop-blur-xl border border-zinc-200 p-4 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <p className="text-[11px] sm:text-xs text-zinc-700 leading-relaxed">
        FreeVid uses cookies and third-party advertising partners (such as Google AdSense) to improve your experience. See our{" "}
        <a href="/privacy-policy/" className="text-indigo-700 underline hover:text-indigo-600">
          Privacy Policy
        </a>
        .
      </p>
      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          className="px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-semibold border border-zinc-200 transition-colors"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleChoice("accepted")}
          className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
