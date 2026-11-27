import React from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import { ShieldCheck, Zap, Download } from "lucide-react";

export const metadata = {
  title: "About Us | FreeVid",
  description: "Learn about FreeVid, our fast HD video and MP3 downloader.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-1 max-w-4xl mx-auto w-full py-10 sm:py-12 px-4 sm:px-6 space-y-8">
        <div className="text-center space-y-2.5">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
            About FreeVid
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">About FreeVid</h1>
          <p className="text-zinc-600 max-w-xl mx-auto text-xs sm:text-sm">
            Fast, free HD video and audio downloading across YouTube, Spotify, Instagram, TikTok, Facebook, Pinterest, and X.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6 text-zinc-700 leading-relaxed text-xs sm:text-sm">
          <h2 className="text-lg sm:text-xl font-bold text-zinc-900">Built for Speed &amp; Simplicity</h2>
          <p>
            FreeVid makes it effortless to save public videos, Shorts, Reels, and MP3 tracks in high quality directly to your phone or computer—with no sign-up, no software installation, and clean mobile-first design.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-2">
              <Download className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-zinc-900 text-sm">HD MP4 &amp; MP3</h3>
              <p className="text-xs text-zinc-600">Download 1080p, 720p, and 480p videos or 320kbps MP3 audio in seconds.</p>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-2">
              <Zap className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-zinc-900 text-sm">No App Needed</h3>
              <p className="text-xs text-zinc-600">Works natively in Safari, Chrome, and all mobile and desktop browsers.</p>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h3 className="font-bold text-zinc-900 text-sm">No Login Required</h3>
              <p className="text-xs text-zinc-600">Paste any supported link and download immediately without an account.</p>
            </div>
          </div>

          <p className="text-xs text-zinc-600 pt-2">
            Questions or feedback? Reach us at{" "}
            <a href="mailto:mehrapawan070@gmail.com" className="text-emerald-700 underline">
              mehrapawan070@gmail.com
            </a>
            .
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
