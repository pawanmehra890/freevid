import React from "react";
import { Link2, SlidersHorizontal, DownloadCloud } from "lucide-react";

export default function HowItWorks({ locale = "en" }: { locale?: "en" | "hi" }) {
  const isHi = locale === "hi";
  const steps = isHi
    ? [
        {
          step: "01",
          icon: Link2,
          title: "वीडियो लिंक पेस्ट करें",
          description:
            "YouTube, YouTube Shorts, Spotify, Instagram Reels, TikTok, Pinterest या X से वीडियो/ऑडियो लिंक कॉपी करके ऊपर पेस्ट करें।",
        },
        {
          step: "02",
          icon: SlidersHorizontal,
          title: "क्वालिटी और फॉर्मेट चुनें",
          description:
            "Best Available (MP4), 1080p Full HD, 720p HD, 480p या सिर्फ ऑडियो (MP3) चुनें।",
        },
        {
          step: "03",
          icon: DownloadCloud,
          title: "तुरंत डाउनलोड करें",
          description:
            "डाउनलोड बटन दबाएं और HD वीडियो या कवर थंबनेल सीधे अपने फोन या कंप्यूटर में सेव करें।",
        },
      ]
    : [
        {
          step: "01",
          icon: Link2,
          title: "Paste Video Link",
          description:
            "Copy the video or audio URL from YouTube, YouTube Shorts, Spotify, Instagram Reels, TikTok, Pinterest, or X and paste it above.",
        },
        {
          step: "02",
          icon: SlidersHorizontal,
          title: "Select Quality & Format",
          description:
            "Choose Best Available (MP4), 1080p Full HD, 720p HD, 480p, or Audio Only.",
        },
        {
          step: "03",
          icon: DownloadCloud,
          title: "Download Instantly",
          description:
            "Click Download to save the HD video or cover thumbnail straight to your phone or computer.",
        },
      ];

  return (
    <section className="w-full max-w-6xl mx-auto py-10 px-4">
      <div className="text-center space-y-2 mb-8">
        <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-widest">
          {isHi ? "आसान 3-स्टेप प्रोसेस" : "Simple 3-Step Process"}
        </span>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-zinc-900">
          {isHi ? "FreeVid कैसे काम करता है" : "How FreeVid Works"}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {steps.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="glass-panel rounded-3xl p-5 sm:p-6 border border-zinc-200 relative overflow-hidden group hover:border-emerald-400/50 transition-all hover:-translate-y-1"
            >
              <div className="absolute top-4 right-4 text-2xl sm:text-3xl font-extrabold text-emerald-600/20">
                {item.step}
              </div>
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-zinc-900 mb-1.5">{item.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
