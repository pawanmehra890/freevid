"use client";

import React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#07060f] text-zinc-900 flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl bg-[#140f2e] border border-purple-500/30 p-6 text-center space-y-4">
          <h2 className="text-xl font-bold text-zinc-900">Something went wrong</h2>
          <p className="text-xs text-zinc-600 break-words">
            {error?.message || "An unexpected error occurred."}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-zinc-900 text-sm font-bold transition-colors"
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
