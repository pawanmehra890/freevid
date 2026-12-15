"use client";

import React, { useEffect, useState } from "react";

// Chrome fires `beforeinstallprompt` when the site can be installed as an app.
// Once installed, FreeVid appears in Android's Share sheet (see manifest share_target),
// so people can share a Reel or YouTube video straight to FreeVid.
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "freevid_install_banner_dismissed_v1";
const DISMISS_DAYS = 7;

export default function InstallAppBanner() {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let dismissedRecently = false;
    try {
      const at = Number(localStorage.getItem(DISMISS_KEY) || 0);
      dismissedRecently = at > 0 && Date.now() - at < DISMISS_DAYS * 24 * 60 * 60 * 1000;
    } catch {
      // storage unavailable — show the banner anyway
    }

    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPromptEvent(e as BeforeInstallPromptEvent);
      if (!dismissedRecently) setVisible(true);
    };
    const onInstalled = () => {
      setVisible(false);
      setPromptEvent(null);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // ignore
    }
    setVisible(false);
  };

  const install = async () => {
    if (!promptEvent) return;
    await promptEvent.prompt();
    try {
      await promptEvent.userChoice;
    } catch {
      // ignore
    }
    setPromptEvent(null);
    setVisible(false);
  };

  if (!visible || !promptEvent) return null;

  return (
    <div className="fixed inset-x-2 top-2 z-50 sm:inset-x-auto sm:top-auto sm:right-4 sm:bottom-24 sm:max-w-sm rounded-2xl border border-indigo-200 bg-white p-4 shadow-xl">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-lg font-black text-white">
          ▶
        </div>
        <div className="flex-1 space-y-1">
          <p className="text-sm font-bold text-zinc-900">FreeVid app install karein — free</p>
          <p className="text-xs leading-relaxed text-zinc-600">
            Install ke baad Instagram, YouTube ya Facebook mein <strong>Share → FreeVid</strong> dabaiye,
            video seedha download page par khul jayega. Link copy-paste ki zaroorat nahi.
          </p>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Band karein"
          className="text-zinc-400 hover:text-zinc-700"
        >
          ✕
        </button>
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={install}
          className="flex-1 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700"
        >
          Install karein
        </button>
        <button
          type="button"
          onClick={dismiss}
          className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
        >
          Baad mein
        </button>
      </div>
    </div>
  );
}
