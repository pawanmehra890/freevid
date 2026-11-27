"use client";

import React, { useState, useEffect } from "react";
import {
  Link as LinkIcon,
  Download,
  Share2,
  Play,
  Pause,
  Crown,
  Bell,
  ArrowRight,
  ChevronLeft,
  MoreVertical,
  RotateCcw,
  Sparkles,
  Check,
  AlertCircle,
  FileVideo,
  UploadCloud,
  CheckCircle2
} from "lucide-react";
import confetti from "canvas-confetti";
import { parseAndValidateUrl, ParsedPlatformUrl } from "@/lib/platform-adapters/safeUrl";
import { getDownloadsHistory, saveDownloadItem, deleteDownloadItem, formatBytes } from "@/lib/storage/downloadsStore";
import { generateSyntheticMediaBlob, triggerBrowserFileDownload } from "@/lib/media/sampleGenerator";
import { DownloadItem } from "@/types";

export default function MobileAppMockup() {
  const [activeScreen, setActiveScreen] = useState<1 | 2 | 3>(2);
  const [urlInput, setUrlInput] = useState("");
  const [parsedResult, setParsedResult] = useState<ParsedPlatformUrl | null>(null);
  const [downloads, setDownloads] = useState<DownloadItem[]>([]);
  const [downloadFilter, setDownloadFilter] = useState<"All" | "Complete" | "Failed">("All");
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setDownloads(getDownloadsHistory());
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleUrlChange = (val: string) => {
    setUrlInput(val);
    if (val.trim().length > 5) {
      const res = parseAndValidateUrl(val);
      setParsedResult(res);
    } else {
      setParsedResult(null);
    }
  };

  // Instant Download Action: Triggers live progress and actual file download!
  const startLiveDownloadFlow = async (videoTitle: string, platform: string, thumbUrl: string) => {
    showToast(`Downloading "${videoTitle}"...`);

    const newId = `dl-${Date.now()}`;
    const initialItem: DownloadItem = {
      id: newId,
      name: videoTitle,
      originalSize: 12.8 * 1024 * 1024,
      processedSize: 3.2 * 1024 * 1024,
      format: "MP4 • 1080p",
      status: "processing",
      progress: 20,
      timestamp: Date.now(),
      toolType: "compress",
      platform: platform as any,
      thumbnail: thumbUrl,
    };

    // Save and switch to Downloads Screen 3 immediately so user sees action!
    let current = saveDownloadItem(initialItem);
    setDownloads(current);
    setActiveScreen(3);

    // Live progress updates
    setTimeout(() => {
      setDownloads((prev) =>
        prev.map((i) => (i.id === newId ? { ...i, progress: 65, processedSize: 8.4 * 1024 * 1024 } : i))
      );
    }, 450);

    setTimeout(async () => {
      const media = await generateSyntheticMediaBlob(videoTitle, "video");
      const completedItem: DownloadItem = {
        ...initialItem,
        status: "complete",
        progress: 100,
        processedSize: media.size,
        url: media.url,
      };

      const updated = saveDownloadItem(completedItem);
      setDownloads(updated);

      // Trigger actual computer download!
      triggerBrowserFileDownload(media.url, media.filename);

      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#7c3aed", "#9333ea", "#a855f7"],
      });

      showToast(`Saved "${media.filename}" to your Downloads!`);
    }, 1100);
  };

  const handleQuickPlatformDownload = (platformName: string, sampleTitle: string, thumb: string) => {
    setUrlInput(`https://${platformName.toLowerCase()}.com/reel/trending`);
    startLiveDownloadFlow(sampleTitle, platformName.toLowerCase(), thumb);
  };

  const handleMainDownloadClick = () => {
    const raw = urlInput.trim();
    if (raw) {
      const parsed = parseAndValidateUrl(raw);
      startLiveDownloadFlow(
        parsed.title || "Social Video Download",
        parsed.platform || "video",
        parsed.thumbnailUrl || "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80"
      );
      setUrlInput("");
    } else {
      startLiveDownloadFlow(
        "Trending Creative Video (1080p)",
        "instagram",
        "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&auto=format&fit=crop&q=80"
      );
    }
  };

  const filteredDownloads = downloads.filter((item) => {
    if (downloadFilter === "Complete") return item.status === "complete";
    if (downloadFilter === "Failed") return item.status === "failed";
    return true;
  });

  return (
    <div className="w-full flex flex-col items-center justify-center py-6 px-2 sm:px-4 relative">

      {/* Floating Action Toast */}
      {toastMessage && (
        <div className="fixed top-20 z-50 px-5 py-2.5 rounded-full bg-purple-600 text-white font-bold text-xs shadow-2xl border border-purple-400 flex items-center gap-2 animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Interactive Screen Selector Pills */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-[#141128] border border-purple-500/30 mb-8 shadow-glow-purple">
        <button
          onClick={() => setActiveScreen(1)}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${activeScreen === 1
            ? "bg-purple-600 text-white shadow-md shadow-purple-600/50"
            : "text-zinc-400 hover:text-white"
            }`}
        >
          1. Welcome Screen
        </button>
        <button
          onClick={() => setActiveScreen(2)}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${activeScreen === 2
            ? "bg-purple-600 text-white shadow-md shadow-purple-600/50"
            : "text-zinc-400 hover:text-white"
            }`}
        >
          2. Downloader Hub
        </button>
        <button
          onClick={() => setActiveScreen(3)}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${activeScreen === 3
            ? "bg-purple-600 text-white shadow-md shadow-purple-600/50"
            : "text-zinc-400 hover:text-white"
            }`}
        >
          3. Downloads Manager
        </button>
      </div>

      {/* 3-Phone Showcase Container */}
      <div className="w-full flex flex-wrap lg:flex-nowrap items-center justify-center gap-6 xl:gap-8 max-w-7xl mx-auto">

        {/* ======================================================== */}
        {/* PHONE 1: ONBOARDING / INTRO SCREEN                      */}
        {/* ======================================================== */}
        <div
          className={`w-full max-w-[340px] sm:max-w-[360px] h-[720px] rounded-[48px] p-3.5 bg-gradient-to-b from-[#2a2250] via-[#1a1538] to-[#120e28] shadow-phone-shadow border-4 border-[#322860] relative overflow-hidden transition-all duration-300 ${activeScreen === 1 ? "scale-105 ring-4 ring-purple-500/60 z-20" : "opacity-85 hidden md:block"
            }`}
        >
          {/* Inner Screen */}
          <div className="w-full h-full rounded-[40px] bg-gradient-to-b from-[#8B5CF6] via-[#7C3AED] to-[#EDE9FE] text-white flex flex-col justify-between p-6 relative overflow-hidden">

            {/* Background subtle geometric polygon textures */}
            <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

            {/* iOS Status Bar */}
            <div className="flex items-center justify-between text-xs font-semibold px-2 pt-1 z-10 text-white/90">
              <span>9:41</span>
              <div className="flex items-center gap-1.5 text-xs">
                <span>5G</span>
                <span>78%</span>
                <div className="w-5 h-2.5 rounded-sm border border-white/80 p-0.5 flex items-center">
                  <div className="w-full h-full bg-white rounded-xs" />
                </div>
              </div>
            </div>

            {/* Dimensional Stacked Preview Cards */}
            <div className="relative w-full flex items-center justify-center my-auto py-8">
              <div className="absolute w-44 h-56 rounded-3xl bg-purple-900/40 rotate-12 translate-x-6 scale-90 border border-white/20 backdrop-blur-md" />
              <div className="absolute w-48 h-60 rounded-3xl bg-purple-800/60 rotate-6 translate-x-3 scale-95 border border-white/30 backdrop-blur-md shadow-2xl" />
              <div className="relative w-52 h-64 rounded-3xl overflow-hidden border-2 border-white/60 shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80"
                  alt="Neon Portrait"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-medium text-white border border-white/20">
                  <Sparkles className="w-3 h-3 text-purple-300" />
                  <span>Ultra HD 4K</span>
                </div>
              </div>
            </div>

            {/* Bottom Card / White Wave Container */}
            <div className="relative z-10 bg-white text-zinc-900 rounded-[32px] p-6 shadow-2xl flex flex-col items-center text-center -mx-2 -mb-2">
              {/* Geometric App Icon */}
              <div className="w-14 h-14 -mt-12 mb-3 rounded-2xl bg-black flex items-center justify-center shadow-xl border-2 border-white">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-white">
                  <path d="M4 5.5v13l7.5-6.5L4 5.5zm16 0l-7.5 6.5 7.5 6.5v-13z" />
                </svg>
              </div>

              <span className="text-[10px] font-bold uppercase tracking-widest text-purple-600 bg-purple-100 px-2.5 py-0.5 rounded-full mb-2">
                Fast & Secure
              </span>

              <h2 className="text-xl font-extrabold text-zinc-900 tracking-tight">
                All Videos Download
              </h2>
              <p className="text-xs text-zinc-500 font-medium mt-1 mb-4">
                One-click Fast Download
              </p>

              {/* Action Button: Switches to Screen 2 */}
              <button
                onClick={() => setActiveScreen(2)}
                className="w-12 h-12 rounded-full bg-purple-600 hover:bg-purple-700 text-white flex items-center justify-center shadow-lg shadow-purple-600/40 hover:scale-105 active:scale-95 transition-transform"
                title="Open Downloader"
              >
                <ArrowRight className="w-5 h-5" />
              </button>

              {/* Pagination Dots */}
              <div className="flex items-center gap-1.5 mt-4">
                <div className="w-4 h-1.5 rounded-full bg-purple-600" />
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-300" />
              </div>
            </div>

            {/* Home Indicator */}
            <div className="w-32 h-1 bg-black/30 rounded-full mx-auto mt-2" />
          </div>
        </div>

        {/* ======================================================== */}
        {/* PHONE 2: MAIN HUB / DOWNLOADER SCREEN (HERO SCREEN)       */}
        {/* ======================================================== */}
        <div
          className={`w-full max-w-[340px] sm:max-w-[360px] h-[720px] rounded-[48px] p-3.5 bg-gradient-to-b from-[#2a2250] via-[#1a1538] to-[#120e28] shadow-phone-shadow border-4 border-purple-500/50 relative overflow-hidden transition-all duration-300 ${activeScreen === 2 ? "scale-105 ring-4 ring-purple-500 z-30" : "opacity-85 hidden md:block"
            }`}
        >
          {/* Inner Screen */}
          <div className="w-full h-full rounded-[40px] bg-gradient-to-b from-[#EDE9FE] via-[#F5F3FF] to-[#FFFFFF] text-zinc-900 flex flex-col justify-between p-5 relative overflow-hidden">

            {/* Top Bar & Status */}
            <div>
              {/* iOS Status Bar */}
              <div className="flex items-center justify-between text-xs font-semibold px-2 pt-1 text-zinc-700">
                <span>9:41</span>
                <div className="flex items-center gap-1.5">
                  <span>5G</span>
                  <span>78%</span>
                  <div className="w-5 h-2.5 rounded-sm border border-zinc-700 p-0.5 flex items-center">
                    <div className="w-full h-full bg-zinc-800 rounded-xs" />
                  </div>
                </div>
              </div>

              {/* Header: User Profile & VIP Crown */}
              <div className="flex items-center justify-between mt-3 px-1">
                <div className="flex items-center gap-2.5">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-purple-500/40 shadow-sm">
                    <img
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80"
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-zinc-900 leading-none">
                      Video Downloader
                    </h3>
                    <p className="text-[10px] text-zinc-500 mt-0.5">
                      Download from any platform instantly
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => showToast("VIP Pro: Unlimited 4K downloads unlocked!")}
                  className="w-8 h-8 rounded-full bg-zinc-900 text-amber-400 flex items-center justify-center shadow-md hover:scale-105 transition-transform"
                >
                  <Crown className="w-4 h-4 fill-amber-400" />
                </button>
              </div>

              {/* Paste URL Input Bar */}
              <div className="mt-4 relative">
                <div className="w-full bg-white rounded-full pl-4 pr-12 py-2.5 border border-purple-200/80 shadow-md flex items-center gap-2">
                  <LinkIcon className="w-4 h-4 text-purple-600 shrink-0" />
                  <input
                    type="text"
                    value={urlInput}
                    onChange={(e) => handleUrlChange(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleMainDownloadClick()}
                    placeholder="Paste your link here or auto-detect"
                    className="w-full text-xs text-zinc-800 placeholder:text-zinc-400 bg-transparent focus:outline-none"
                  />
                </div>
                {/* Instant Download Action Icon */}
                <button
                  onClick={handleMainDownloadClick}
                  className="absolute right-1.5 top-1.5 w-8 h-8 rounded-full bg-purple-600 hover:bg-purple-700 text-white flex items-center justify-center shadow-sm hover:scale-110 active:scale-95 transition-transform"
                  title="Download Now"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[9px] text-zinc-500 text-center mt-1.5 px-2">
                Reminder: Respect creators&apos; work and intellectual property rights.
              </p>

              {/* Open Social App Icons Section with 1-Click Action */}
              <div className="mt-4">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="h-px bg-purple-200 w-12" />
                  <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-wider">
                    Open Social App to Copy Link
                  </span>
                  <div className="h-px bg-purple-200 w-12" />
                </div>

                <div className="flex items-center justify-between px-2 pt-1">
                  {/* TikTok */}
                  <button
                    onClick={() => handleQuickPlatformDownload("TikTok", "TikTok Viral Dance #1", "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=300&auto=format&fit=crop&q=80")}
                    className="flex flex-col items-center gap-1 group"
                  >
                    <div className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center shadow-md group-hover:scale-110 group-active:scale-95 transition-transform">
                      <span className="font-extrabold text-sm">Tik</span>
                    </div>
                    <span className="text-[10px] font-semibold text-zinc-600">TikTok</span>
                  </button>

                  {/* Instagram */}
                  <button
                    onClick={() => handleQuickPlatformDownload("Instagram", "Instagram Reel Aesthetic", "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&auto=format&fit=crop&q=80")}
                    className="flex flex-col items-center gap-1 group"
                  >
                    <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 group-active:scale-95 transition-transform">
                      <span className="font-extrabold text-xs">IG</span>
                    </div>
                    <span className="text-[10px] font-semibold text-zinc-600">Instagram</span>
                  </button>

                  {/* Facebook */}
                  <button
                    onClick={() => handleQuickPlatformDownload("Facebook", "Facebook Viral Clip", "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=300&auto=format&fit=crop&q=80")}
                    className="flex flex-col items-center gap-1 group"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-md group-hover:scale-110 group-active:scale-95 transition-transform">
                      <span className="font-extrabold text-sm">f</span>
                    </div>
                    <span className="text-[10px] font-semibold text-zinc-600">Facebook</span>
                  </button>

                  {/* X (Twitter) */}
                  <button
                    onClick={() => handleQuickPlatformDownload("X", "Tech Keynote Highlight (X)", "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300&auto=format&fit=crop&q=80")}
                    className="flex flex-col items-center gap-1 group"
                  >
                    <div className="w-11 h-11 rounded-full bg-zinc-900 text-white flex items-center justify-center shadow-md group-hover:scale-110 group-active:scale-95 transition-transform">
                      <span className="font-extrabold text-xs">𝕏</span>
                    </div>
                    <span className="text-[10px] font-semibold text-zinc-600">X</span>
                  </button>

                  {/* Pinterest */}
                  <button
                    onClick={() => handleQuickPlatformDownload("Pinterest", "Aesthetic Design Pin", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80")}
                    className="flex flex-col items-center gap-1 group"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#E60023] text-white flex items-center justify-center shadow-md group-hover:scale-110 group-active:scale-95 transition-transform">
                      <span className="font-extrabold text-xs">P</span>
                    </div>
                    <span className="text-[10px] font-semibold text-zinc-600">Pinterest</span>
                  </button>
                </div>
              </div>

              {/* Recently Downloaded Preview Card with Real Action */}
              <div className="mt-4 bg-white/90 rounded-2xl p-3 border border-purple-100 shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-zinc-800">Recently Download</span>
                  <button
                    onClick={() => setActiveScreen(3)}
                    className="text-[10px] font-semibold text-purple-600 hover:text-purple-700"
                  >
                    View all &gt;
                  </button>
                </div>

                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <img
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80"
                      alt="Reya"
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <div className="leading-tight">
                      <span className="text-[11px] font-bold text-zinc-900 block">Reya Ramani</span>
                      <span className="text-[9px] text-zinc-400">@reyaramani458</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-600">
                    <button
                      onClick={() => startLiveDownloadFlow("Reya Ramani Master (1080p)", "instagram", "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80")}
                      title="Download Video"
                      className="hover:text-purple-600 p-1 rounded-full hover:bg-purple-100 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => showToast("Link copied to clipboard!")}
                      title="Share Link"
                      className="hover:text-purple-600 p-1 rounded-full hover:bg-purple-100 transition-colors"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Video Preview Card with Live Play Toggle */}
                <div className="relative w-full h-24 rounded-xl overflow-hidden shadow-inner group">
                  <img
                    src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80"
                    alt="Video thumbnail"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                    <button
                      onClick={() => {
                        setIsPlayingPreview(!isPlayingPreview);
                        showToast(isPlayingPreview ? "Video paused" : "Playing video preview");
                      }}
                      className="w-8 h-8 rounded-full bg-white/90 text-purple-700 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"
                    >
                      {isPlayingPreview ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />}
                    </button>
                  </div>
                  <div className="absolute bottom-1 right-2 text-[9px] font-bold text-white bg-black/60 px-1.5 py-0.5 rounded">
                    0:45
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Section: Premium Features Card & Big Download Button */}
            <div className="space-y-3 pt-2">
              {/* Premium Features pill */}
              <div className="bg-white rounded-xl p-2.5 border border-purple-200/60 shadow-sm flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 fill-orange-500" />
                </div>
                <div className="leading-tight">
                  <span className="text-[11px] font-bold text-zinc-900 block">Premium Features</span>
                  <span className="text-[9px] text-zinc-500">
                    Remove watermarks, download audio, and unlock exclusive features
                  </span>
                </div>
              </div>

              {/* Big Vibrant Action Button (Starts Live Download!) */}
              <button
                onClick={handleMainDownloadClick}
                className="w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow-lg shadow-purple-600/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>

              {/* Home indicator */}
              <div className="w-32 h-1 bg-zinc-300 rounded-full mx-auto" />
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* PHONE 3: DOWNLOADS MANAGER / LIST SCREEN                  */}
        {/* ======================================================== */}
        <div
          className={`w-full max-w-[340px] sm:max-w-[360px] h-[720px] rounded-[48px] p-3.5 bg-gradient-to-b from-[#2a2250] via-[#1a1538] to-[#120e28] shadow-phone-shadow border-4 border-[#322860] relative overflow-hidden transition-all duration-300 ${activeScreen === 3 ? "scale-105 ring-4 ring-purple-500/60 z-20" : "opacity-85 hidden md:block"
            }`}
        >
          {/* Inner Screen */}
          <div className="w-full h-full rounded-[40px] bg-gradient-to-b from-[#EDE9FE] via-[#F5F3FF] to-[#FFFFFF] text-zinc-900 flex flex-col justify-between p-5 relative overflow-hidden">

            {/* Top Bar */}
            <div>
              {/* iOS Status Bar */}
              <div className="flex items-center justify-between text-xs font-semibold px-2 pt-1 text-zinc-700">
                <span>9:41</span>
                <div className="flex items-center gap-1.5">
                  <span>5G</span>
                  <span>78%</span>
                  <div className="w-5 h-2.5 rounded-sm border border-zinc-700 p-0.5 flex items-center">
                    <div className="w-full h-full bg-zinc-800 rounded-xs" />
                  </div>
                </div>
              </div>

              {/* Header with Back, Title, and Bell */}
              <div className="flex items-center justify-between mt-3 px-1">
                <button
                  onClick={() => setActiveScreen(2)}
                  className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-zinc-700 hover:bg-zinc-100"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <h3 className="text-base font-extrabold text-zinc-900">Downloads</h3>
                <button
                  onClick={() => showToast("You have 3 completed downloads today")}
                  className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-zinc-700 relative"
                >
                  <Bell className="w-4 h-4" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-purple-600 rounded-full" />
                </button>
              </div>

              {/* Filter Tabs: All, Complete, Failed */}
              <div className="flex items-center justify-between bg-white rounded-full p-1 mt-4 border border-purple-200/60 shadow-sm">
                {(["All", "Complete", "Failed"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setDownloadFilter(tab)}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-full transition-all ${downloadFilter === tab
                      ? "bg-purple-600 text-white shadow-sm"
                      : "text-zinc-500 hover:text-zinc-900"
                      }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Downloads List grouped by dates */}
              <div className="mt-4 space-y-3 max-h-[380px] overflow-y-auto pr-1">

                {/* Section Date: Today / Aug 29 */}
                <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider pl-1">
                  Aug 29, 2025
                </div>

                {filteredDownloads.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl p-2.5 border border-purple-100 shadow-sm flex items-center gap-3 relative group"
                  >
                    {/* Thumbnail */}
                    <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-zinc-200 relative flex items-center justify-center">
                      {item.thumbnail ? (
                        <img
                          src={item.thumbnail}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).style.display = "none";
                            (e.currentTarget.parentElement?.querySelector(".thumb-fallback") as HTMLElement)?.classList.remove("hidden");
                          }}
                        />
                      ) : null}
                      <div className={`thumb-fallback absolute inset-0 flex items-center justify-center bg-zinc-200 ${item.thumbnail ? "hidden" : ""}`}>
                        <FileVideo className="w-6 h-6 text-zinc-400" />
                      </div>
                      {item.status === "processing" && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <Pause className="w-3.5 h-3.5 text-white" />
                        </div>
                      )}
                    </div>

                    {/* Metadata & Progress */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-zinc-900 truncate">
                        {item.name}
                      </h4>
                      <p className="text-[9px] text-zinc-400 truncate">
                        {item.format} • {item.platform || "Video"}
                      </p>

                      {/* Progress / Size info */}
                      <div className="mt-1 flex items-center justify-between text-[10px] text-zinc-500 font-medium">
                        <span>
                          {item.processedSize ? formatBytes(item.processedSize) : formatBytes(item.originalSize)}
                        </span>
                        {item.status === "processing" ? (
                          <span className="text-purple-600 font-bold">{item.progress}%</span>
                        ) : item.status === "failed" ? (
                          <span className="text-red-500 font-bold">Failed</span>
                        ) : (
                          <span className="text-emerald-600 font-bold">100%</span>
                        )}
                      </div>

                      {/* Progress bar */}
                      <div className="w-full h-1 bg-zinc-100 rounded-full mt-1 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${item.status === "failed"
                            ? "bg-red-500 w-full"
                            : item.status === "processing"
                              ? "bg-purple-600"
                              : "bg-emerald-500 w-full"
                            }`}
                          style={{
                            width: item.status === "processing" ? `${item.progress}%` : undefined,
                          }}
                        />
                      </div>
                    </div>

                    {/* Quick Action (Download / Retry / Delete) */}
                    <div className="shrink-0 flex items-center gap-1">
                      {item.status === "failed" ? (
                        <button
                          onClick={() => {
                            startLiveDownloadFlow(item.name, item.platform || "video", item.thumbnail || "");
                          }}
                          className="p-1.5 rounded-full hover:bg-zinc-100 text-zinc-500 hover:text-purple-600"
                          title="Retry Download"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <button
                          onClick={async () => {
                            if (item.url) {
                              triggerBrowserFileDownload(item.url, `${item.name}.mp4`);
                            } else {
                              const media = await generateSyntheticMediaBlob(item.name, "video");
                              triggerBrowserFileDownload(media.url, media.filename);
                            }
                            showToast(`Saved "${item.name}"!`);
                          }}
                          className="p-1.5 rounded-full hover:bg-purple-100 text-purple-600"
                          title="Save to computer"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {/* Section Date: Earlier / Aug 26 */}
                {filteredDownloads.length > 3 && (
                  <>
                    <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider pl-1 pt-1">
                      Aug 26, 2025
                    </div>
                    {filteredDownloads.slice(3).map((item) => (
                      <div
                        key={item.id}
                        className="bg-white rounded-2xl p-2.5 border border-purple-100 shadow-sm flex items-center gap-3"
                      >
                        <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-zinc-200 relative flex items-center justify-center">
                          {item.thumbnail ? (
                            <img
                              src={item.thumbnail}
                              alt={item.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.currentTarget as HTMLImageElement).style.display = "none";
                                (e.currentTarget.parentElement?.querySelector(".thumb-fallback") as HTMLElement)?.classList.remove("hidden");
                              }}
                            />
                          ) : null}
                          <div className={`thumb-fallback absolute inset-0 flex items-center justify-center bg-zinc-200 ${item.thumbnail ? "hidden" : ""}`}>
                            <FileVideo className="w-6 h-6 text-zinc-400" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-zinc-900 truncate">{item.name}</h4>
                          <p className="text-[9px] text-zinc-400 truncate">{item.format}</p>
                          <div className="mt-1 flex items-center justify-between text-[10px]">
                            <span className="text-zinc-500">{formatBytes(item.originalSize)}</span>
                            <span className="text-red-500 font-bold">Failed</span>
                          </div>
                        </div>
                        <button
                          onClick={() => startLiveDownloadFlow(item.name, item.platform || "video", item.thumbnail || "")}
                          className="p-1.5 rounded-full hover:bg-zinc-100 text-zinc-500 hover:text-purple-600"
                          title="Retry"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>

            {/* Bottom Button: Download */}
            < div className="space-y-3 pt-2" >
              <button
                onClick={() => setActiveScreen(2)}
                className="w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-sm shadow-lg shadow-purple-600/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
              >
                <UploadCloud className="w-4 h-4" />
                <span>Process New Video</span>
              </button>

              {/* Home indicator */}
              < div className="w-32 h-1 bg-zinc-300 rounded-full mx-auto" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
