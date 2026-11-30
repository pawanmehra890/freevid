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
import { saveDownloadItem, formatBytes } from "@/lib/storage/downloadsStore";
import { triggerBrowserFileDownload } from "@/lib/media/sampleGenerator";
import { fetchMediaDownload } from "@/lib/media/directDownload";

export default function HomePage({ locale = "en" }: { locale?: "en" | "hi" }) {
  const isHi = locale === "hi";
  const [urlInput, setUrlInput] = useState("");
  const [parsedUrlResult, setParsedUrlResult] = useState<ParsedPlatformUrl | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [downloadStatus, setDownloadStatus] = useState("");
  const [downloadedBytes, setDownloadedBytes] = useState(0);
  const [downloadedMedia, setDownloadedMedia] = useState<{
    url: string;
    blob: Blob;
    filename: string;
    isAudio: boolean;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedQuality, setSelectedQuality] = useState<string>("best");
  const [ytVideoInfo, setYtVideoInfo] = useState<{
    title: string;
    thumbnail: string;
    uploader?: string;
    duration?: number;
  } | null>(null);

  useEffect(() => {
    const paramUrl = new URLSearchParams(window.location.search).get("url");
    if (paramUrl && paramUrl.trim()) {
      const cleaned = paramUrl.trim();
      setUrlInput(cleaned);
      setParsedUrlResult(parseAndValidateUrl(cleaned));
    }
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

  const handleSaveDownloadedMedia = async () => {
    if (!downloadedMedia) return;
    const { url, blob, filename } = downloadedMedia;
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile && typeof navigator.share === "function") {
      try {
        const file = new File([blob], filename, { type: blob.type || "video/mp4" });
        if (!navigator.canShare || navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: filename });
          return;
        }
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
      }
    }

    triggerBrowserFileDownload(url, filename);
  };

  const handleRealYouTubeVideoDownload = async (targetUrl?: string, qualityOverride?: string) => {
    if (isProcessing) return;
    const raw = (targetUrl || urlInput).trim();
    if (!raw) return;

    if (downloadedMedia?.url) {
      URL.revokeObjectURL(downloadedMedia.url);
      setDownloadedMedia(null);
    }

    const parsed = parseAndValidateUrl(raw);
    const quality = qualityOverride || selectedQuality || "best";

    setIsProcessing(true);
    setDownloadProgress(8);
    setDownloadedBytes(0);
    setDownloadStatus("Preparing download...");
    showToast("Starting download...");

    // Smooth progress ticker while worker prepares & streams
    let currentPct = 8;
    const ticker = setInterval(() => {
      if (currentPct < 88) {
        currentPct = Math.min(88, currentPct + Math.max(1, Math.round((90 - currentPct) * 0.12)));
        setDownloadProgress(currentPct);
      }
    }, 600);

    try {
      const resp = await fetchMediaDownload(raw, quality, parsed.platform);

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err.error || "Download failed");
      }

      clearInterval(ticker);
      setDownloadStatus("Downloading media...");

      const contentLength = Number(resp.headers.get("Content-Length") || 0);
      const chunks: BlobPart[] = [];
      let received = 0;

      if (resp.body) {
        const reader = resp.body.getReader();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) {
            chunks.push(value);
            received += value.byteLength;
            setDownloadedBytes(received);

            if (contentLength > 0) {
              currentPct = Math.min(99, Math.max(currentPct, Math.round((received / contentLength) * 99)));
            } else {
              // Smoothly approach 99% without getting stuck
              currentPct = Math.min(99, currentPct + Math.max(0.5, (99 - currentPct) * 0.15));
            }
            setDownloadProgress(Math.round(currentPct));
          }
        }
      } else {
        const fallbackBlob = await resp.blob();
        chunks.push(fallbackBlob);
        received = fallbackBlob.size;
        setDownloadedBytes(received);
      }

      setDownloadProgress(100);
      setDownloadStatus("Finalizing file...");

      const contentType = resp.headers.get("Content-Type") || "application/octet-stream";
      const blob = new Blob(chunks, { type: contentType });
      const blobUrl = URL.createObjectURL(blob);
      const headerFilename = resp.headers.get("X-Video-Filename");
      const filename = headerFilename
        ? decodeURIComponent(headerFilename)
        : `freevid_media.${quality === "audio" ? "m4a" : "mp4"}`;

      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      setDownloadedMedia({
        url: blobUrl,
        blob,
        filename,
        isAudio: quality === "audio",
      });

      // On desktop, auto-save immediately; on mobile, show inline player + Save button so Safari doesn't open a broken blob:id URL
      if (!isMobile) {
        triggerBrowserFileDownload(blobUrl, filename);
      }

      saveDownloadItem({
        id: `dl-${Date.now()}`,
        name: ytVideoInfo?.title || parsed.title || filename,
        originalSize: blob.size,
        processedSize: blob.size,
        format: quality === "audio" ? "Audio" : `MP4 • ${quality === "best" ? "HD" : quality}`,
        status: "complete",
        progress: 100,
        timestamp: Date.now(),
        url: blobUrl,
        sourceUrl: raw,
        toolType: quality === "audio" ? "audio" : "convert",
        platform: parsed.platform !== "unknown" ? parsed.platform : "general",
        thumbnail: ytVideoInfo?.thumbnail || parsed.thumbnailUrl,
      });

      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#10b981", "#7c3aed", "#3b82f6"],
      });
      showToast(`Saved "${filename}"!`);
    } catch (err: unknown) {
      clearInterval(ticker);
      const msg = err instanceof Error ? err.message : "Download failed";
      showToast(msg);
    } finally {
      setIsProcessing(false);
      setDownloadProgress(0);
      setDownloadStatus("");
      setDownloadedBytes(0);
    }
  };

  const handleMainDownloadAction = async () => {
    if (isProcessing) return;
    const raw = urlInput.trim();
    if (!raw) {
      showToast("Please enter a YouTube, TikTok, or video link first.");
      return;
    }

    const parsed = parseAndValidateUrl(raw);
    setParsedUrlResult(parsed);

    if (isSocialVideoPlatform(parsed.platform)) {
      setYtVideoInfo(null);
      const defaultQuality = parsed.platform === "spotify" ? "audio" : "best";
      setSelectedQuality(defaultQuality);

      setTimeout(() => {
        document.getElementById("youtube-result-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 150);

      await handleRealYouTubeVideoDownload(raw, defaultQuality);
    } else if (parsed.platform === "youtube") {
      showToast("Could not extract YouTube video ID. Please check the link.");
    } else {
      showToast(`${parsed.platform.toUpperCase()} link detected!`);
    }
  };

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
            "@graph": [
              {
                "@type": "Organization",
                "@id": "https://www.freevid.in/#organization",
                name: "FreeVid",
                url: "https://www.freevid.in/",
                logo: "https://www.freevid.in/logo.jpeg",
                sameAs: [
                  "https://github.com/pawanmehra890/freevid",
                ],
              },
              {
                "@type": "WebSite",
                "@id": "https://www.freevid.in/#website",
                name: "FreeVid",
                url: "https://www.freevid.in/",
                publisher: { "@id": "https://www.freevid.in/#organization" },
                description:
                  "Free online HD 1080p MP4 video and 320kbps MP3 downloader for YouTube, Shorts, Instagram Reels, TikTok, Facebook, Twitter, Spotify, and Pinterest.",
                potentialAction: {
                  "@type": "SearchAction",
                  target: "https://www.freevid.in/?url={search_term_string}",
                  "query-input": "required name=search_term_string",
                },
              },
              {
                "@type": "WebPage",
                "@id": "https://www.freevid.in/#webpage",
                url: "https://www.freevid.in/",
                name: "FreeVid - Free Online Video & MP3 Downloader (1080p HD)",
                isPartOf: { "@id": "https://www.freevid.in/#website" },
                about: { "@id": "https://www.freevid.in/#organization" },
                inLanguage: "en",
              },
              {
                "@type": "WebApplication",
                name: "FreeVid Video & Audio Downloader",
                url: "https://www.freevid.in/",
                applicationCategory: "MultimediaApplication",
                operatingSystem: "All",
                offers: {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
                },
              },
              {
                "@type": "FAQPage",
                mainEntity: homepageFaqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: faq.answer,
                  },
                })),
              },
            ],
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
            {isHi ? (
              <>
                YouTube, Reels &amp; Videos{" "}
                <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-green-500 bg-clip-text text-transparent">
                  Free Download Karein
                </span>
              </>
            ) : (
              <>
                Save Videos &amp;{" "}
                <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-green-500 bg-clip-text text-transparent">
                  Reels Instantly
                </span>
              </>
            )}
          </h1>

          <p className="max-w-xl mx-auto text-xs sm:text-sm text-zinc-600 leading-relaxed">
            {isHi
              ? "YouTube Shorts, Instagram Reels, Facebook Reels, TikTok, Twitter, aur Spotify se 1080p HD MP4 video aur 320kbps MP3 audio bina kisi app ke free download karein."
              : "Download HD videos, Shorts, Reels, and MP3 audio from YouTube, Spotify, Instagram, TikTok, Facebook, Pinterest, and Twitter."}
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
                  aria-label="Paste video or audio URL"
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
                className="px-5 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-1.5 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-60 shrink-0"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Downloading... {downloadProgress}%</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </>
                )}
              </button>
            </div>

            {isProcessing && (
              <div className="mt-3 p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-800">
                  <span>{downloadStatus || "Downloading..."}</span>
                  <span>
                    {downloadProgress}%
                    {downloadedBytes > 0 ? ` (${formatBytes(downloadedBytes)})` : ""}
                  </span>
                </div>
                <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-600 via-green-500 to-teal-500 transition-all duration-300"
                    style={{ width: `${Math.max(5, downloadProgress)}%` }}
                  />
                </div>
              </div>
            )}

            {!isProcessing && downloadedMedia && (
              <div className="mt-3 p-3 sm:p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="truncate">Ready: {downloadedMedia.filename}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveDownloadedMedia}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Save to Device</span>
                  </button>
                </div>

                {downloadedMedia.isAudio ? (
                  <audio controls src={downloadedMedia.url} className="w-full" />
                ) : (
                  <video
                    controls
                    playsInline
                    src={downloadedMedia.url}
                    className="w-full max-h-80 rounded-xl bg-black"
                  />
                )}
              </div>
            )}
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
                      <span>Downloading... {downloadProgress}%</span>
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
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">Twitter</span>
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

        {/* Popular Downloaders (SEO Internal Links) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-extrabold text-zinc-900">
              Popular Video &amp; Audio Downloaders
            </h2>
            <span className="text-[11px] font-semibold text-emerald-700">100% Free • HD</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
            {[
              { label: "YouTube Downloader", href: "/youtube-downloader/" },
              { label: "YouTube Shorts HD", href: "/youtube-shorts-downloader/" },
              { label: "YouTube 1080p", href: "/youtube-1080p-downloader/" },
              { label: "YouTube to MP3", href: "/youtube-to-mp3/" },
              { label: "Instagram Reels", href: "/instagram-reels-downloader/" },
              { label: "Reels Audio MP3", href: "/instagram-reels-audio-downloader/" },
              { label: "TikTok Downloader", href: "/tiktok-downloader/" },
              { label: "TikTok No Watermark", href: "/tiktok-without-watermark/" },
              { label: "Spotify MP3 320kbps", href: "/spotify-downloader/" },
              { label: "Facebook Video HD", href: "/facebook-video-tools/" },
              { label: "Pinterest Video", href: "/pinterest-video-tools/" },
              { label: "Twitter Video Download", href: "/x-video-tools/" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-zinc-50 hover:bg-emerald-50 border border-zinc-200 hover:border-emerald-300 text-xs font-bold text-zinc-800 hover:text-emerald-800 transition-colors"
              >
                <span className="truncate">{item.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              </a>
            ))}
          </div>
        </section>

        {/* Rich Editorial Guide (SEO Word Count + H2/H3 Structure) */}
        <section className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-zinc-50/70 p-5 sm:p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="text-lg sm:text-2xl font-extrabold text-zinc-900">
              Free All-in-One Online Video &amp; MP3 Downloader
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              FreeVid is a fast, free online video downloader built to save public videos, Shorts, Reels, and MP3 audio directly in your browser without installing any app or creating an account. Whether you want a YouTube video downloader online for 1080p MP4, an Instagram Reels downloader with full audio, a TikTok video downloader without watermark, or a Twitter video downloader, FreeVid handles everything cleanly on iPhone, Android, Windows, and macOS.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-zinc-200 space-y-1.5">
              <h3 className="text-sm font-extrabold text-zinc-900">
                YouTube Video, Shorts &amp; 320kbps MP3 Downloader
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Use FreeVid to download YouTube videos online for free in 1080p Full HD, 720p HD, or 480p MP4, save vertical YouTube Shorts without watermarks, or convert YouTube videos to 320kbps MP3 audio with one click.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-zinc-200 space-y-1.5">
              <h3 className="text-sm font-extrabold text-zinc-900">
                Instagram Reels, Audio Finder &amp; Facebook Reels
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Save Instagram Reels in original HD MP4 with sound, extract trending Reels audio as MP3, and download Facebook Reels (including share/r/ links) straight to your phone gallery with proper AAC audio.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-zinc-200 space-y-1.5">
              <h3 className="text-sm font-extrabold text-zinc-900">
                TikTok No Watermark, Twitter, Pinterest &amp; Spotify
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Download TikTok videos without watermark on iPhone and Android, save Twitter videos and GIFs as HD MP4, grab Pinterest video pins, and download Spotify songs as crisp 320kbps MP3 files.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-zinc-200 space-y-1.5">
              <h3 className="text-sm font-extrabold text-zinc-900">
                Mobile-First Playback &amp; Instant Save to Device
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Unlike sites that open broken tabs on iOS Safari, FreeVid renders an inline video preview with a one-tap Save to Device button so your downloaded MP4 or MP3 saves straight to Photos, Gallery, or Files.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works & FAQs */}
        <HowItWorks />
        <FaqAccordion faqs={homepageFaqs} />

      </main>

      <Footer />
    </div>
  );
}
