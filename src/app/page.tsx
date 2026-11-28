"use client";

import React, { useState, useEffect } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import HowItWorks from "@/components/content/HowItWorks";
import FaqAccordion from "@/components/content/FaqAccordion";
import { TOOL_ROUTES } from "@/config/routes";
import { 
  Link as LinkIcon,
  Download,
  Share2,
  Play,
  Pause,
  Crown,
  Sparkles,
  ArrowRight,
  RotateCcw,
  UploadCloud,
  CheckCircle2,
  Zap,
  Layers,
  Scissors,
  Music,
  Image as ImageIcon,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  Info
} from "lucide-react";
import confetti from "canvas-confetti";
import { parseAndValidateUrl, ParsedPlatformUrl, isSocialVideoPlatform } from "@/lib/platform-adapters/safeUrl";
import { getDownloadsHistory, saveDownloadItem, deleteDownloadItem, formatBytes } from "@/lib/storage/downloadsStore";
import { triggerBrowserFileDownload } from "@/lib/media/sampleGenerator";
import { DownloadItem } from "@/types";

export default function HomePage() {
  const [urlInput, setUrlInput] = useState("");
  const [parsedUrlResult, setParsedUrlResult] = useState<ParsedPlatformUrl | null>(null);
  const [activeTab, setActiveTab] = useState<"hub" | "downloads">("hub");
  const [downloadFilter, setDownloadFilter] = useState<"All" | "Complete" | "Failed">("All");
  const [downloads, setDownloads] = useState<DownloadItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedQuality, setSelectedQuality] = useState<string>("best");
  const [ytVideoInfo, setYtVideoInfo] = useState<{
    title: string;
    thumbnail: string;
    uploader?: string;
    duration?: number;
  } | null>(null);

  useEffect(() => {
    setDownloads(getDownloadsHistory());
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleUrlSubmit = (val: string) => {
    const raw = val.trim();
    if (!raw) {
      setParsedUrlResult(null);
      return;
    }
    const parsed = parseAndValidateUrl(raw);
    setParsedUrlResult(parsed);
  };

  // Real HD Thumbnail Download for YouTube / YouTube Shorts
  const handleDownloadThumbnail = async (imgUrl: string, title: string) => {
    showToast("Downloading HD Cover Thumbnail...");
    try {
      const resp = await fetch(imgUrl);
      const blob = await resp.blob();
      const url = URL.createObjectURL(blob);
      triggerBrowserFileDownload(url, `${title.toLowerCase().replace(/[^a-z0-9]/g, "_")}_thumb.jpg`);
      
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#7c3aed", "#ec4899", "#3b82f6"],
      });
      showToast("HD Thumbnail downloaded successfully!");
    } catch {
      window.open(imgUrl, "_blank");
    }
  };

  const handleRealYouTubeVideoDownload = async (targetUrl?: string, qualityOverride?: string) => {
    const raw = (targetUrl || urlInput).trim();
    if (!raw) return;

    const quality = qualityOverride || selectedQuality || "best";
    setIsProcessing(true);
    showToast("Downloading real video from YouTube... please wait");

    try {
      const resp = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: raw, quality }),
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err.error || "Download failed");
      }

      const blob = await resp.blob();
      const blobUrl = URL.createObjectURL(blob);
      const headerFilename = resp.headers.get("X-Video-Filename");
      const filename = headerFilename
        ? decodeURIComponent(headerFilename)
        : `youtube_video.${quality === "audio" ? "m4a" : "mp4"}`;

      triggerBrowserFileDownload(blobUrl, filename);

      const updated = saveDownloadItem({
        id: `dl-${Date.now()}`,
        name: ytVideoInfo?.title || parsedUrlResult?.title || filename,
        originalSize: blob.size,
        processedSize: blob.size,
        format: quality === "audio" ? "Audio" : `MP4 • ${quality === "best" ? "HD" : quality}`,
        status: "complete",
        progress: 100,
        timestamp: Date.now(),
        url: blobUrl,
        toolType: quality === "audio" ? "audio" : "convert",
        platform: parsedUrlResult && parsedUrlResult.platform !== "unknown" ? parsedUrlResult.platform : "general",
        thumbnail: ytVideoInfo?.thumbnail || parsedUrlResult?.thumbnailUrl,
      });
      setDownloads(updated);

      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#10b981", "#7c3aed", "#3b82f6"],
      });
      showToast(`Saved "${filename}"!`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Download failed";
      showToast(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleMainDownloadAction = async () => {
    const raw = urlInput.trim();
    if (!raw) {
      showToast("Please enter a YouTube, TikTok, or video link first.");
      return;
    }

    const parsed = parseAndValidateUrl(raw);
    setParsedUrlResult(parsed);

    if (isSocialVideoPlatform(parsed.platform)) {
      setActiveTab("hub");
      setYtVideoInfo(null);
      const defaultQuality = parsed.platform === "spotify" ? "audio" : "best";
      setSelectedQuality(defaultQuality);

      // Fetch metadata in parallel so title + embed appear
      fetch(`/api/download?url=${encodeURIComponent(raw)}`)
        .then((r) => r.json())
        .then((data) => {
          if (data?.success && data?.video) setYtVideoInfo(data.video);
        })
        .catch(() => {});

      setTimeout(() => {
        document.getElementById("youtube-result-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 150);

      // Immediately start the real 1-click download
      await handleRealYouTubeVideoDownload(raw, defaultQuality);
    } else if (parsed.platform === "youtube") {
      showToast("Could not extract YouTube video ID. Please check the link.");
    } else {
      showToast(`${parsed.platform.toUpperCase()} link detected!`);
    }
  };

  const filteredDownloads = downloads.filter((item) => {
    if (downloadFilter === "Complete") return item.status === "complete";
    if (downloadFilter === "Failed") return item.status === "failed";
    return true;
  });

  const coreTools = [
    {
      title: "Video Compressor",
      desc: "Shrink video file sizes up to 80% without quality loss.",
      slug: "video-compressor",
      icon: Zap,
      badge: "Popular",
      color: "from-emerald-600 to-green-600",
    },
    {
      title: "Video Converter",
      desc: "Convert media to MP4, WebM, MP3, and WAV.",
      slug: "video-converter",
      icon: Layers,
      badge: "Fast",
      color: "from-blue-600 to-green-600",
    },
    {
      title: "Video Trimmer",
      desc: "Cut unwanted sections with live frame preview.",
      slug: "video-trimmer",
      icon: Scissors,
      badge: "Timeline",
      color: "from-emerald-600 to-teal-600",
    },
    {
      title: "Extract Audio",
      desc: "Extract pristine 320kbps MP3 and lossless WAV audio.",
      slug: "extract-audio-from-video",
      icon: Music,
      badge: "Audio",
      color: "from-rose-600 to-pink-600",
    },
    {
      title: "Video to GIF",
      desc: "Create lightweight looping GIFs and animated clips.",
      slug: "video-to-gif",
      icon: Sparkles,
      badge: "GIF",
      color: "from-amber-600 to-orange-600",
    },
    {
      title: "Thumbnail Grabber",
      desc: "Extract full HD and 4K cover image captures as PNG.",
      slug: "thumbnail-tools",
      icon: ImageIcon,
      badge: "HD Frame",
      color: "from-violet-600 to-emerald-600",
    },
  ];

  const homepageFaqs = [
    {
      question: "Which platforms does FreeVid support?",
      answer: "FreeVid supports YouTube, YouTube Shorts, Spotify (MP3), Instagram Reels, TikTok, Facebook, Pinterest, X (Twitter), Threads, and Dailymotion.",
    },
    {
      question: "What video and audio formats can I download?",
      answer: "You can download videos in HD MP4 (1080p, 720p, 480p, or Best Available), extract MP3 audio (320kbps), or save full-resolution cover thumbnails.",
    },
    {
      question: "Is FreeVid free and does it work on mobile?",
      answer: "Yes, FreeVid is completely free with no registration required, and works smoothly on iPhone, Android, Mac, and Windows browsers.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "FreeVid",
            url: "https://www.freevid.in/",
            description:
              "Fast, free HD video & 320kbps MP3 downloader for YouTube, YouTube Shorts, Spotify, Instagram Reels, TikTok, Facebook, Pinterest, X, Threads, and Dailymotion.",
          }),
        }}
      />
      <SiteHeader />

      {/* Floating Action Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[92vw] max-w-md px-4 py-3 rounded-2xl bg-emerald-600 text-white font-semibold text-xs shadow-2xl border border-emerald-400 flex items-center gap-2.5 animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
          <span className="leading-snug break-words">{toastMessage}</span>
        </div>
      )}

      <main className="flex-1 pb-16 px-2 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8 sm:space-y-10">
        
        {/* Hero Banner */}
        <div className="text-center pt-6 sm:pt-10 space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Fast &amp; Free HD Downloader</span>
          </span>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 leading-tight">
            Save Videos &amp;{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-green-500 bg-clip-text text-transparent">
              Reels Instantly
            </span>
          </h1>

          <p className="max-w-xl mx-auto text-xs sm:text-sm text-zinc-600 leading-relaxed">
            Download HD videos, Shorts, Reels, and MP3 audio from YouTube, Spotify, Instagram, TikTok, Facebook, Pinterest, and X.
          </p>
        </div>

        {/* ======================================================== */}
        {/* DOWNLOADER HUB                                           */}
        {/* ======================================================== */}
        <div className="rounded-2xl sm:rounded-3xl p-3 sm:p-6 border border-emerald-200/80 shadow-xl shadow-emerald-950/5 relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/20 to-white">
          
          <div className="flex items-center justify-between pb-3.5 border-b border-zinc-200/80">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center shadow-md shadow-emerald-600/20 shrink-0">
                <Download className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-extrabold text-zinc-900 leading-tight truncate">
                  Video &amp; Audio Downloader
                </h2>
                <p className="text-[11px] text-zinc-600 truncate">
                  Paste any link below to save in HD
                </p>
              </div>
            </div>

            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 border border-emerald-200 shrink-0">
              MP4 • MP3
            </span>
          </div>

          {/* Search Bar with Download Button */}
          <div className="mt-4">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="flex-1 min-w-0 bg-white rounded-xl px-2.5 sm:px-3.5 py-2.5 sm:py-3 border border-emerald-200 shadow-inner flex items-center gap-2 focus-within:ring-2 focus-within:ring-emerald-500/40">
                <LinkIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => {
                    setUrlInput(e.target.value);
                    handleUrlSubmit(e.target.value);
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleMainDownloadAction()}
                  placeholder="Paste YouTube, Spotify, Instagram, TikTok, Pinterest link..."
                  className="w-full min-w-0 text-base sm:text-sm text-zinc-900 placeholder:text-zinc-400 bg-transparent focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={handleMainDownloadAction}
                disabled={isProcessing}
                className="px-5 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-1.5 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 shrink-0"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Downloading...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* REAL SOCIAL VIDEO DETECTION CARD */}
          {parsedUrlResult && isSocialVideoPlatform(parsedUrlResult.platform) && (
            <div id="youtube-result-card" className="mt-5 p-3 sm:p-5 rounded-2xl bg-zinc-50 border border-emerald-200 shadow-xl space-y-4 animate-in fade-in slide-in-from-top-2">
              {/* Header */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{ytVideoInfo?.title || parsedUrlResult.title}</span>
                </div>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 uppercase font-bold">
                  {parsedUrlResult.platform}
                </span>
              </div>

              {/* Quality Selector */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {[
                  { quality: "best", label: "Best (MP4)" },
                  { quality: "1080p", label: "1080p FHD" },
                  { quality: "720p", label: "720p HD" },
                  { quality: "480p", label: "480p" },
                  { quality: "audio", label: "Audio Only" },
                ].map((opt) => (
                  <button
                    key={opt.quality}
                    type="button"
                    onClick={() => setSelectedQuality(opt.quality)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                      selectedQuality === opt.quality
                        ? "bg-emerald-600 text-white border-emerald-400"
                        : "bg-zinc-100 text-zinc-700 border-zinc-200 hover:bg-zinc-200"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Action Buttons for this Real Video */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  disabled={isProcessing}
                  onClick={() => handleRealYouTubeVideoDownload()}
                  className="py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Downloading...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>Download {selectedQuality === "audio" ? "Audio" : "Video (MP4)"}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleDownloadThumbnail(
                      ytVideoInfo?.thumbnail || parsedUrlResult.thumbnailUrl || "",
                      ytVideoInfo?.title || parsedUrlResult.title || "video"
                    )
                  }
                  className="py-3.5 px-4 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-bold text-sm flex items-center justify-center gap-2 border border-zinc-300 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>Download HD Thumbnail</span>
                </button>
              </div>

              {/* Real YouTube Shorts/Video Player Embed (Below Buttons) */}
              {parsedUrlResult.embedUrl && (
                <div className="w-full max-w-sm mx-auto aspect-[9/16] sm:aspect-video rounded-2xl overflow-hidden border border-zinc-200 shadow-lg bg-black mt-2">
                  <iframe
                    src={parsedUrlResult.embedUrl}
                    title="YouTube Short"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              )}
            </div>
          )}

          {/* Quick Platform Buttons (From Screenshot) */}
          {/* Supported Platforms */}
          <div className="mt-5 pt-3 border-t border-zinc-200">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="h-px bg-emerald-900/50 w-8 sm:w-16" />
              <span className="text-[10px] sm:text-[11px] font-bold text-zinc-600 uppercase tracking-wider">
                Supported Platforms
              </span>
              <div className="h-px bg-emerald-900/50 w-8 sm:w-16" />
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-4 max-w-xl mx-auto">
              <a
                href="/spotify-downloader/"
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#1DB954] text-black flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Music className="w-5 h-5" />
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">Spotify</span>
              </a>

              <a
                href="/tiktok-downloader/"
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-black text-white flex items-center justify-center shadow-md border border-zinc-800 group-hover:scale-110 transition-transform">
                  <span className="font-extrabold text-xs">Tik</span>
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">TikTok</span>
              </a>

              <a
                href="/instagram-downloader/"
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-pink-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <span className="font-extrabold text-xs">IG</span>
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">Instagram</span>
              </a>

              <a
                href="/facebook-video-tools/"
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#1877F2] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <span className="font-extrabold text-sm">f</span>
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">Facebook</span>
              </a>

              <a
                href="/x-video-tools/"
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-zinc-900 text-white flex items-center justify-center shadow-md border border-zinc-700 group-hover:scale-110 transition-transform">
                  <span className="font-extrabold text-xs">𝕏</span>
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">X</span>
              </a>

              <a
                href="/pinterest-video-tools/"
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#E60023] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <span className="font-extrabold text-xs">P</span>
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">Pinterest</span>
              </a>
            </div>
          </div>
        </div>

        {/* How It Works & FAQs */}
        <HowItWorks />
        <FaqAccordion faqs={homepageFaqs} />

      </main>

      <Footer />
    </div>
  );
}
