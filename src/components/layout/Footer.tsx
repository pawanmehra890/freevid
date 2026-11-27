import React from "react";
import { FOOTER_LINKS } from "@/config/navigation";
import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-zinc-50 text-zinc-600 pt-12 pb-10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-zinc-200">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M4 5.5v13l7.5-6.5L4 5.5zm16 0l-7.5 6.5 7.5 6.5v-13z" />
                </svg>
              </div>
              <span className="font-extrabold text-lg text-zinc-900 tracking-tight">
                FreeVid
              </span>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed max-w-sm">
              Fast, free HD video &amp; MP3 downloader for YouTube, YouTube Shorts, Spotify, Instagram Reels, TikTok, Facebook, Pinterest, and X.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Fast HD Downloads • No Registration Required</span>
            </div>
          </div>

          {/* Core Downloaders */}
          <div>
            <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider mb-3">
              Downloaders
            </h4>
            <ul className="space-y-2 text-xs">
              {FOOTER_LINKS.tools.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-emerald-700 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Platforms */}
          <div>
            <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider mb-3">
              Platforms
            </h4>
            <ul className="space-y-2 text-xs">
              {FOOTER_LINKS.platforms.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-emerald-700 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider mb-3">
              Legal
            </h4>
            <ul className="space-y-2 text-xs">
              {FOOTER_LINKS.trust.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-emerald-700 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-zinc-500">
          <p>© {new Date().getFullYear()} FreeVid. All rights reserved.</p>
          <p className="text-zinc-500">HD Video &amp; Audio Downloader</p>
        </div>
      </div>
    </footer>
  );
}
