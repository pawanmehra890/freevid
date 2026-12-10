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
  Info,
  Instagram,
  Facebook,
  Twitter,
  ClipboardPaste,
  X,
  Bookmark,
  History,
  Trash2,
  Copy,
  Check
} from "lucide-react";
import confetti from "canvas-confetti";
import { parseAndValidateUrl, ParsedPlatformUrl, isSocialVideoPlatform } from "@/lib/platform-adapters/safeUrl";
import { saveDownloadItem, getDownloadsHistory, deleteDownloadItem, formatBytes } from "@/lib/storage/downloadsStore";
import { DownloadItem } from "@/types";
import { triggerBrowserFileDownload } from "@/lib/media/sampleGenerator";
import { fetchMediaDownload } from "@/lib/media/directDownload";

type SupportedLocale = "en" | "hi" | "ta" | "te" | "bn" | "mr";

const REGIONAL_HERO: Record<
  Exclude<SupportedLocale, "en" | "hi">,
  { badge: string; titleLead: string; titleAccent: string; subtitle: string; downloadBtn: string }
> = {
  ta: {
    badge: "வேகமான மற்றும் இலவச HD டவுன்லோடர்",
    titleLead: "YouTube, Reels & வீடியோக்கள்",
    titleAccent: "இலவசமாக பதிவிறக்கவும்",
    subtitle: "Instagram Reels, YouTube Shorts, Facebook, Pinterest மற்றும் Spotify பாடல்களை 1080p HD MP4 & MP3 ஆக சேமிக்கவும்.",
    downloadBtn: "பதிவிறக்கு",
  },
  te: {
    badge: "వేగవంతమైన మరియు ఉచిత HD డౌన్‌లోడర్",
    titleLead: "YouTube, Reels & వీడియోలు",
    titleAccent: "ఉచితంగా డౌన్‌లోడ్ చేయండి",
    subtitle: "Instagram Reels, YouTube Shorts, Facebook, Pinterest మరియు Spotify ఆడియోను 1080p HD MP4 & MP3లో సేవ్ చేయండి.",
    downloadBtn: "డౌన్‌లోడ్",
  },
  bn: {
    badge: "দ্রুত ও ফ্রি HD ভিডিও ডাউনলোডার",
    titleLead: "YouTube, Reels ও ভিডিও",
    titleAccent: "ফ্রিতে ডাউনলোড করুন",
    subtitle: "Instagram Reels, YouTube Shorts, Facebook, Pinterest ও Spotify অডিও 1080p HD MP4 ও MP3 ফরম্যাটে সেভ করুন।",
    downloadBtn: "ডাউনলোড",
  },
  mr: {
    badge: "जलद आणि मोफत HD डाउनलोडर",
    titleLead: "YouTube, Reels आणि व्हिडिओ",
    titleAccent: "मोफत डाउनलोड करा",
    subtitle: "Instagram Reels, YouTube Shorts, Facebook, Pinterest आणि Spotify ऑडिओ 1080p HD MP4 व MP3 मध्ये सेव्ह करा.",
    downloadBtn: "डाउनलोड करा",
  },
};

export default function HomePage({ locale = "en" }: { locale?: SupportedLocale }) {
  const isHi = locale === "hi";
  const regional = locale !== "en" && locale !== "hi" ? REGIONAL_HERO[locale] : null;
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
  const [recentDownloads, setRecentDownloads] = useState<DownloadItem[]>([]);
  const [bookmarkletCopied, setBookmarkletCopied] = useState(false);

  const loadRealHistory = () => {
    const all = getDownloadsHistory();
    setRecentDownloads(all.filter((item) => Boolean(item.sourceUrl)).slice(0, 6));
  };

  useEffect(() => {
    const paramUrl = new URLSearchParams(window.location.search).get("url");
    if (paramUrl && paramUrl.trim()) {
      const cleaned = paramUrl.trim();
      setUrlInput(cleaned);
      setParsedUrlResult(parseAndValidateUrl(cleaned));
    }
    loadRealHistory();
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
      loadRealHistory();

      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#4f46e5", "#7c3aed", "#3b82f6"],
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

  const homepageFaqs = isHi
    ? [
        {
          question: "FreeVid कौन-कौन से प्लेटफॉर्म्स सपोर्ट करता है?",
          answer:
            "FreeVid YouTube, YouTube Shorts, Spotify (MP3), Instagram Reels, TikTok, Facebook, Pinterest, X (Twitter), Threads और Dailymotion को सपोर्ट करता है।",
        },
        {
          question: "मैं कौन-कौन से वीडियो और ऑडियो फॉर्मेट डाउनलोड कर सकता हूँ?",
          answer:
            "आप HD MP4 (1080p, 720p, 480p या Best Available) में वीडियो डाउनलोड कर सकते हैं, 320kbps MP3 ऑडियो निकाल सकते हैं, या फुल-रेजोल्यूशन कवर थंबनेल सेव कर सकते हैं।",
        },
        {
          question: "Instagram Reels ऑडियो के साथ मोबाइल गैलरी में कैसे डाउनलोड करें?",
          answer:
            "Instagram Reel का लिंक कॉपी करें, ऊपर पेस्ट बॉक्स में डालें और डाउनलोड करें। FreeVid ओरिजिनल HD MP4 को AAC ऑडियो के साथ प्रोसेस करता है जिसे आप 1-टैप में फोन गैलरी में सेव कर सकते हैं।",
        },
        {
          question: "YouTube वीडियो को 320kbps MP3 में कैसे बदलें?",
          answer:
            "YouTube या YouTube Shorts का लिंक पेस्ट करें और Audio Only (MP3) चुनें — FreeVid कुछ ही सेकंड में साफ 320kbps MP3 ऑडियो तैयार कर देगा।",
        },
        {
          question: "क्या TikTok वीडियो बिना वॉटरमार्क के डाउनलोड होते हैं?",
          answer:
            "हाँ, FreeVid TikTok वीडियो को बिना वॉटरमार्क के HD MP4 फॉर्मेट में iPhone, Android और PC पर सीधे डाउनलोड करने देता है।",
        },
        {
          question: "क्या FreeVid फ्री है और मोबाइल पर सुरक्षित है?",
          answer:
            "हाँ, FreeVid पूरी तरह फ्री है, इसमें किसी लॉगिन या ऐप की जरूरत नहीं है, और यह iPhone, Android, Mac और Windows ब्राउज़र पर सुरक्षित रूप से चलता है।",
        },
      ]
    : [
        {
          question: "Which platforms does FreeVid support?",
          answer: "FreeVid supports YouTube, YouTube Shorts, Spotify (MP3), Instagram Reels, TikTok, Facebook, Pinterest, X (Twitter), Threads, and Dailymotion.",
        },
        {
          question: "What video and audio formats can I download?",
          answer: "You can download videos in HD MP4 (1080p, 720p, 480p, or Best Available), extract MP3 audio (320kbps), or save full-resolution cover thumbnails.",
        },
        {
          question: "How do I download Instagram Reels with audio to my gallery?",
          answer: "Copy the Instagram Reel link, paste it into FreeVid, and tap Download. FreeVid saves an inline HD MP4 with full AAC audio and a one-tap Save to Device button for iPhone Photos and Android Gallery.",
        },
        {
          question: "How do I convert a YouTube video to 320kbps MP3 online?",
          answer: "Paste any YouTube or YouTube Shorts URL above and select Audio Only (MP3) to extract crisp 320kbps MP3 audio directly in your browser without installing software.",
        },
        {
          question: "Can I download TikTok videos without watermark?",
          answer: "Yes, FreeVid downloads public TikTok videos without watermark in clean HD MP4 quality on iOS, Android, Windows, and macOS.",
        },
        {
          question: "Is FreeVid free, safe, and mobile-friendly?",
          answer: "Yes, FreeVid is 100% free with no account registration or app download required, and works smoothly on iPhone Safari, Android Chrome, and desktop browsers.",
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
                "@id": isHi ? "https://www.freevid.in/hi/#webpage" : "https://www.freevid.in/#webpage",
                url: isHi ? "https://www.freevid.in/hi/" : "https://www.freevid.in/",
                name: isHi
                  ? "FreeVid हिंदी - फ्री ऑनलाइन वीडियो और MP3 डाउनलोडर (1080p HD)"
                  : "FreeVid - Free Online Video & MP3 Downloader (1080p HD)",
                isPartOf: { "@id": "https://www.freevid.in/#website" },
                about: { "@id": "https://www.freevid.in/#organization" },
                inLanguage: isHi ? "hi" : "en",
              },
              {
                "@type": "WebApplication",
                name: "FreeVid Video & Audio Downloader",
                url: isHi ? "https://www.freevid.in/hi/" : "https://www.freevid.in/",
                applicationCategory: "MultimediaApplication",
                operatingSystem: "All",
                offers: {
                  "@type": "Offer",
                  price: "0",
                  priceCurrency: "USD",
                },
              },
              {
                "@type": "HowTo",
                name: isHi
                  ? "FreeVid से HD वीडियो और MP3 कैसे डाउनलोड करें"
                  : "How to Download HD Videos & MP3s with FreeVid",
                step: isHi
                  ? [
                      { "@type": "HowToStep", position: 1, text: "YouTube, Instagram Reels, TikTok, Facebook या Spotify से वीडियो या ऑडियो का लिंक कॉपी करें।" },
                      { "@type": "HowToStep", position: 2, text: "FreeVid के पेस्ट बॉक्स में लिंक डालें और 1080p HD MP4 या 320kbps MP3 क्वालिटी चुनें।" },
                      { "@type": "HowToStep", position: 3, text: "डाउनलोड करें बटन दबाएं और Save to Device से सीधे अपने फोन या PC में सेव करें।" },
                    ]
                  : [
                      { "@type": "HowToStep", position: 1, text: "Copy the video or audio URL from YouTube, Instagram Reels, TikTok, Facebook, or Spotify." },
                      { "@type": "HowToStep", position: 2, text: "Paste the link into FreeVid and select 1080p HD MP4 or 320kbps MP3." },
                      { "@type": "HowToStep", position: 3, text: "Tap Download and save the file straight to your phone gallery or computer." },
                    ],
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
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[92vw] max-w-md px-4 py-3 rounded-2xl bg-indigo-600 text-white font-semibold text-xs shadow-2xl border border-indigo-400 flex items-center gap-2.5 animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
          <span className="leading-snug break-words">{toastMessage}</span>
        </div>
      )}

      <main className="flex-1 pb-16 px-2 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8 sm:space-y-10">

        {/* Hero Banner */}
        <div className="text-center pt-6 sm:pt-10 space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r from-indigo-50 to-violet-50 text-indigo-700 border border-indigo-200">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>{regional ? regional.badge : isHi ? "तेज़ और फ्री HD डाउनलोडर" : "Fast & Free HD Downloader"}</span>
          </span>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-900 leading-tight">
            {regional ? (
              <>
                {regional.titleLead}{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-violet-500 to-purple-500 bg-clip-text text-transparent">
                  {regional.titleAccent}
                </span>
              </>
            ) : isHi ? (
              <>
                YouTube, Reels और Videos{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-violet-500 to-purple-500 bg-clip-text text-transparent">
                  फ्री में डाउनलोड करें
                </span>
              </>
            ) : (
              <>
                Save Videos &amp;{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-violet-500 to-purple-500 bg-clip-text text-transparent">
                  Reels Instantly
                </span>
              </>
            )}
          </h1>

          <p className="max-w-xl mx-auto text-xs sm:text-sm text-zinc-600 leading-relaxed">
            {regional
              ? regional.subtitle
              : isHi
                ? "YouTube Shorts, Instagram Reels, Facebook Reels, TikTok, Twitter, Threads, Dailymotion और Spotify से 1080p HD MP4 और 320kbps MP3 फ्री डाउनलोड करें।"
                : "Download HD videos, Shorts, Reels, and MP3 audio from YouTube, Instagram, TikTok, Facebook, Pinterest, Threads, Dailymotion, Spotify, and X."}
          </p>

          {/* Prominent Above-the-Fold Viral URL Trick Callout */}
          <div className="pt-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50/80 border border-indigo-200 text-[11px] text-zinc-700">
              <Zap className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              <span>
                <strong className="text-indigo-700">{isHi ? "URL हैक:" : "URL Shortcut:"}</strong>{" "}
                {isHi ? "किसी भी लिंक के आगे " : "Add "}
                <code className="font-bold text-indigo-700">freevid.in/</code>
                {isHi ? " लिखें और तुरंत डाउनलोड करें!" : " before any video link to download instantly!"}
              </span>
            </span>
          </div>
        </div>

        {/* ======================================================== */}
        {/* DOWNLOADER HUB                                           */}
        {/* ======================================================== */}
        <div className="rounded-2xl sm:rounded-3xl p-3 sm:p-6 border border-indigo-200/80 shadow-xl shadow-indigo-950/5 relative overflow-hidden bg-gradient-to-b from-white via-indigo-50/20 to-white">

          <div className="flex items-center justify-between pb-3.5 border-b border-zinc-200/80">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-md shadow-indigo-600/20 shrink-0">
                <Download className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm sm:text-base font-extrabold text-zinc-900 leading-tight truncate">
                  {isHi ? "वीडियो और ऑडियो डाउनलोडर" : "Video & Audio Downloader"}
                </h2>
                <p className="text-[11px] text-zinc-600 truncate">
                  {isHi ? "HD में सेव करने के लिए नीचे कोई भी लिंक पेस्ट करें" : "Paste any link below to save in HD"}
                </p>
              </div>
            </div>

            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-gradient-to-r from-indigo-50 to-violet-50 text-indigo-700 border border-indigo-200 shrink-0">
              MP4 • MP3
            </span>
          </div>

          {/* Search Bar with Download Button */}
          <div className="mt-4">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <div className="flex-1 min-w-0 bg-white rounded-xl px-2.5 sm:px-3.5 py-2 sm:py-2.5 border border-indigo-200 shadow-inner flex items-center gap-2 focus-within:ring-2 focus-within:ring-indigo-500/40">
                <LinkIcon className="w-4 h-4 text-indigo-600 shrink-0" />
                <input
                  type="url"
                  aria-label={isHi ? "वीडियो या ऑडियो लिंक पेस्ट करें" : "Paste video or audio URL"}
                  value={urlInput}
                  onChange={(e) => {
                    setUrlInput(e.target.value);
                    handleUrlSubmit(e.target.value);
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleMainDownloadAction()}
                  placeholder={
                    isHi
                      ? "YouTube, Spotify, Instagram, TikTok, Pinterest का लिंक पेस्ट करें..."
                      : "Paste YouTube, Spotify, Instagram, TikTok, Pinterest link..."
                  }
                  className="w-full min-w-0 text-base sm:text-sm text-zinc-900 placeholder:text-zinc-400 bg-transparent focus:outline-none"
                />
                {urlInput ? (
                  <button
                    type="button"
                    onClick={() => {
                      setUrlInput("");
                      setParsedUrlResult(null);
                      setYtVideoInfo(null);
                      setDownloadedMedia(null);
                    }}
                    aria-label={isHi ? "लिंक साफ़ करें" : "Clear link"}
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        const text = await navigator.clipboard.readText();
                        if (text && text.trim()) {
                          const trimmed = text.trim();
                          setUrlInput(trimmed);
                          handleUrlSubmit(trimmed);
                        } else {
                          showToast(isHi ? "क्लिपबोर्ड खाली है" : "Clipboard is empty");
                        }
                      } catch {
                        showToast(isHi ? "कृपया लिंक यहाँ पेस्ट करें" : "Tap the input and paste your link");
                      }
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-[11px] font-bold transition-colors shrink-0"
                  >
                    <ClipboardPaste className="w-3.5 h-3.5" />
                    <span>{isHi ? "पेस्ट" : "Paste"}</span>
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={handleMainDownloadAction}
                disabled={isProcessing}
                className="px-5 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-violet-500 hover:from-indigo-500 hover:to-violet-400 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-1.5 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-60 shrink-0"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{isHi ? `डाउनलोड हो रहा है... ${downloadProgress}%` : `Downloading... ${downloadProgress}%`}</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>{isHi ? "डाउनलोड करें" : "Download"}</span>
                  </>
                )}
              </button>
            </div>

            {isProcessing && (
              <div className="mt-3 p-3 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-indigo-800">
                  <span>{downloadStatus || "Downloading..."}</span>
                  <span>
                    {downloadProgress}%
                    {downloadedBytes > 0 ? ` (${formatBytes(downloadedBytes)})` : ""}
                  </span>
                </div>
                <div className="w-full h-2 bg-indigo-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-600 via-violet-600 to-violet-500 transition-all duration-300"
                    style={{ width: `${Math.max(5, downloadProgress)}%` }}
                  />
                </div>
              </div>
            )}

            {!isProcessing && downloadedMedia && (
              <div className="mt-3 p-3 sm:p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-800 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span className="truncate">Ready: {downloadedMedia.filename}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveDownloadedMedia}
                    className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition-all shrink-0"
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
            <div id="youtube-result-card" className="mt-5 p-3 sm:p-5 rounded-2xl bg-zinc-50 border border-indigo-200 shadow-xl space-y-4 animate-in fade-in slide-in-from-top-2">
              {/* Header */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>{ytVideoInfo?.title || parsedUrlResult.title}</span>
                </div>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 uppercase font-bold">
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
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${selectedQuality === opt.quality
                        ? "bg-indigo-600 text-white border-indigo-400"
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
                  className="py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-violet-500 hover:from-indigo-500 hover:to-violet-400 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/25 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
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
              <div className="h-px bg-indigo-900/50 w-8 sm:w-16" />
              <span className="text-[10px] sm:text-[11px] font-bold text-zinc-600 uppercase tracking-wider">
                {isHi ? "सपोर्टेड प्लेटफॉर्म्स" : "Supported Platforms"}
              </span>
              <div className="h-px bg-indigo-900/50 w-8 sm:w-16" />
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5 sm:gap-3 max-w-2xl mx-auto">
              <a
                href="/spotify-downloader/"
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#1DB954] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                    <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12S6.2 22.5 12 22.5 22.5 17.8 22.5 12 17.8 1.5 12 1.5zm4.8 15.1c-.2.3-.6.4-.9.2-2.5-1.5-5.6-1.9-9.3-1-.4.1-.7-.1-.8-.5s.1-.7.5-.8c4-.9 7.5-.5 10.3 1.2.3.2.4.6.2.9zm1.3-2.9c-.2.4-.7.5-1.1.3-2.9-1.8-7.2-2.3-10.6-1.2-.4.1-.9-.1-1-.5-.1-.4.1-.9.5-1 3.9-1.2 8.7-.6 12 1.4.4.2.5.7.2 1zm.1-3c-3.4-2-9.1-2.2-12.4-1.2-.5.2-1.1-.1-1.2-.6-.2-.5.1-1.1.6-1.2 3.8-1.2 10.1-.9 14 1.4.5.3.6.9.3 1.4-.2.4-.8.5-1.3.2z" />
                  </svg>
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">Spotify</span>
              </a>

              <a
                href="/tiktok-downloader/"
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-black text-white flex items-center justify-center shadow-md border border-zinc-800 group-hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
                  </svg>
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">TikTok</span>
              </a>

              <a
                href="/instagram-downloader/"
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-pink-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Instagram className="w-5 h-5" />
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">Instagram</span>
              </a>

              <a
                href="/facebook-video-tools/"
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#1877F2] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Facebook className="w-5 h-5" />
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">Facebook</span>
              </a>

              <a
                href="/x-video-tools/"
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-zinc-900 text-white flex items-center justify-center shadow-md border border-zinc-700 group-hover:scale-110 transition-transform">
                  <Twitter className="w-5 h-5" />
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">Twitter</span>
              </a>

              <a
                href="/pinterest-video-tools/"
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#E60023] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.41 0 .86-.55 2.15-.83 3.34-.24 1 .5 1.81 1.48 1.81 1.78 0 3.14-1.88 3.14-4.59 0-2.4-1.72-4.08-4.18-4.08-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.78.75 2.28.08.1.09.19.07.29-.08.31-.25 1-.28 1.14-.04.18-.15.22-.34.13-1.25-.58-2.03-2.41-2.03-3.88 0-3.16 2.3-6.06 6.62-6.06 3.48 0 6.18 2.48 6.18 5.79 0 3.46-2.18 6.24-5.21 6.24-1.02 0-1.97-.53-2.3-1.15l-.63 2.39c-.23.87-.84 1.97-1.25 2.63.94.29 1.94.45 2.98.45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                  </svg>
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">Pinterest</span>
              </a>

              <a
                href="/threads-video-downloader/"
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-zinc-950 text-white flex items-center justify-center shadow-md border border-zinc-800 group-hover:scale-110 transition-transform">
                  <span className="font-extrabold text-sm">@</span>
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">Threads</span>
              </a>

              <a
                href="/dailymotion-video-tools/"
                className="flex flex-col items-center gap-1.5 group focus:outline-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#0066DC] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <span className="font-extrabold text-sm">dm</span>
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-zinc-700">Dailymotion</span>
              </a>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-100 text-center">
              <p className="text-[11px] text-zinc-600">
                <span className="font-bold text-indigo-700">
                  {isHi ? "⚡ प्रो ट्रिक (URL हैक): " : "⚡ Pro Tip (Universal Hack): "}
                </span>
                {isHi
                  ? "किसी भी वीडियो लिंक के आगे बस "
                  : "Type "}
                <code className="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold border border-indigo-200">
                  freevid.in/
                </code>
                {isHi
                  ? " लिखें (जैसे freevid.in/https://... या freevid.in/watch?v=...) — वीडियो तुरंत लोड हो जाएगा!"
                  : " before ANY link (e.g. freevid.in/https://... or freevid.in/watch?v=...) to load it instantly!"}
              </p>
            </div>
          </div>
        </div>

        {/* Recent Downloads History (Real User History) */}
        {recentDownloads.length > 0 && (
          <section className="rounded-2xl border border-indigo-200/80 bg-indigo-50/30 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm sm:text-base font-extrabold text-zinc-900 flex items-center gap-2">
                <History className="w-4 h-4 text-indigo-600" />
                <span>{isHi ? "हाल के डाउनलोड्स" : "Recent Downloads"}</span>
              </h2>
              <button
                type="button"
                onClick={() => {
                  recentDownloads.forEach((item) => deleteDownloadItem(item.id));
                  setRecentDownloads([]);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-zinc-500 hover:text-rose-600"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isHi ? "साफ़ करें" : "Clear"}</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {recentDownloads.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-white border border-zinc-200 flex items-center justify-between gap-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-zinc-900 truncate">{item.name}</p>
                    <p className="text-[10px] text-zinc-500">
                      {item.format} • {formatBytes(item.processedSize || item.originalSize)}
                    </p>
                  </div>
                  {item.sourceUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setUrlInput(item.sourceUrl || "");
                        handleUrlSubmit(item.sourceUrl || "");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-[11px] font-bold shrink-0"
                    >
                      {isHi ? "दोबारा लोड" : "Reload"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 1-Tap Browser Bookmarklet ("Drag & Save") */}
        <section className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-sm font-extrabold text-zinc-900 flex items-center gap-1.5">
              <Bookmark className="w-4 h-4 text-indigo-600" />
              <span>
                {isHi ? "1-टैप ब्राउज़र बुकमार्कलेट (Drag & Save)" : "1-Tap Browser Bookmarklet (Drag & Save)"}
              </span>
            </h2>
            <p className="text-xs text-zinc-600">
              {isHi
                ? "इस बटन को अपने ब्राउज़र के Bookmarks Bar में ड्रैग करें — किसी भी YouTube, Instagram या TikTok पेज पर 1 क्लिक में FreeVid खुलेगा।"
                : "Drag this button to your browser Bookmarks Bar to download any YouTube, Instagram, or TikTok page in 1 click."}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={"javascript:void(window.open('https://www.freevid.in/?url='+encodeURIComponent(location.href),'_blank'))"}
              onClick={(e) => {
                e.preventDefault();
                showToast(
                  isHi
                    ? "इस बटन को अपने Bookmarks Bar में Drag करें!"
                    : "Drag this button to your Bookmarks Bar!"
                );
              }}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-500 text-white text-xs font-extrabold shadow-sm cursor-grab active:cursor-grabbing"
            >
              Save with FreeVid
            </a>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    "javascript:void(window.open('https://www.freevid.in/?url='+encodeURIComponent(location.href),'_blank'))"
                  );
                  setBookmarkletCopied(true);
                  setTimeout(() => setBookmarkletCopied(false), 1800);
                } catch {
                  // Ignore
                }
              }}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-100 text-xs font-bold text-zinc-700"
            >
              {bookmarkletCopied ? <Check className="w-3.5 h-3.5 text-indigo-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{bookmarkletCopied ? "Copied!" : isHi ? "कोड कॉपी" : "Copy"}</span>
            </button>
          </div>
        </section>

        {/* Popular Downloaders (SEO Internal Links) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-extrabold text-zinc-900">
              {isHi ? "पॉपुलर वीडियो और ऑडियो डाउनलोडर" : "Popular Video & Audio Downloaders"}
            </h2>
            <span className="text-[11px] font-semibold text-indigo-700">
              {isHi ? "100% फ्री • HD" : "100% Free • HD"}
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
            {(isHi
              ? [
                { label: "YouTube डाउनलोडर", href: "/hi/youtube-downloader/" },
                { label: "YouTube Shorts HD", href: "/hi/youtube-shorts-downloader/" },
                { label: "YouTube थंबनेल 4K", href: "/hi/youtube-thumbnail-downloader/" },
                { label: "YouTube से MP3", href: "/hi/youtube-to-mp3/" },
                { label: "Instagram Reels", href: "/hi/instagram-reels-downloader/" },
                { label: "Reels ऑडियो MP3", href: "/instagram-reels-audio-downloader/" },
                { label: "TikTok डाउनलोडर", href: "/tiktok-downloader/" },
                { label: "TikTok बिना वॉटरमार्क", href: "/hi/tiktok-without-watermark/" },
                { label: "Spotify MP3 320kbps", href: "/spotify-downloader/" },
                { label: "Facebook वीडियो HD", href: "/hi/facebook-video-tools/" },
                { label: "Pinterest वीडियो", href: "/pinterest-video-tools/" },
                { label: "Twitter वीडियो डाउनलोड", href: "/x-video-tools/" },
              ]
              : [
                { label: "YouTube Downloader", href: "/youtube-downloader/" },
                { label: "YouTube Shorts HD", href: "/youtube-shorts-downloader/" },
                { label: "YouTube Thumbnail 4K", href: "/youtube-thumbnail-downloader/" },
                { label: "YouTube to MP3", href: "/youtube-to-mp3/" },
                { label: "Instagram Reels", href: "/instagram-reels-downloader/" },
                { label: "Reels Audio MP3", href: "/instagram-reels-audio-downloader/" },
                { label: "TikTok Downloader", href: "/tiktok-downloader/" },
                { label: "TikTok No Watermark", href: "/tiktok-without-watermark/" },
                { label: "Spotify MP3 320kbps", href: "/spotify-downloader/" },
                { label: "Facebook Video HD", href: "/facebook-video-tools/" },
                { label: "Pinterest Video", href: "/pinterest-video-tools/" },
                { label: "Twitter Video Download", href: "/x-video-tools/" },
              ]
            ).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-zinc-50 hover:bg-indigo-50 border border-zinc-200 hover:border-indigo-300 text-xs font-bold text-zinc-800 hover:text-indigo-800 transition-colors"
              >
                <span className="truncate">{item.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              </a>
            ))}
          </div>
        </section>

        {/* Rich Editorial Guide (SEO Word Count + H2/H3 Structure) */}
        <section className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-zinc-50/70 p-5 sm:p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="text-lg sm:text-2xl font-extrabold text-zinc-900">
              {isHi
                ? "फ्री ऑल-इन-वन ऑनलाइन वीडियो और MP3 डाउनलोडर"
                : "Free All-in-One Online Video & MP3 Downloader"}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              {isHi
                ? "FreeVid एक तेज़ और फ्री ऑनलाइन वीडियो डाउनलोडर है जिससे आप बिना किसी ऐप या अकाउंट के अपने ब्राउज़र में पब्लिक वीडियो, Shorts, Reels और MP3 ऑडियो सेव कर सकते हैं। चाहे आपको 1080p MP4 में YouTube वीडियो डाउनलोड करना हो, फुल ऑडियो के साथ Instagram Reels सेव करनी हो, बिना वॉटरमार्क TikTok वीडियो डाउनलोड करना हो या Twitter वीडियो सेव करना हो — FreeVid iPhone, Android, Windows और macOS पर तेज़ी से काम करता है।"
                : "FreeVid is a fast, free online video downloader built to save public videos, Shorts, Reels, and MP3 audio directly in your browser without installing any app or creating an account. Whether you want a YouTube video downloader online for 1080p MP4, an Instagram Reels downloader with full audio, a TikTok video downloader without watermark, or a Twitter video downloader, FreeVid handles everything cleanly on iPhone, Android, Windows, and macOS."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-zinc-200 space-y-1.5">
              <h3 className="text-sm font-extrabold text-zinc-900">
                {isHi
                  ? "YouTube वीडियो, Shorts और 320kbps MP3 डाउनलोडर"
                  : "YouTube Video, Shorts & 320kbps MP3 Downloader"}
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                {isHi
                  ? "FreeVid से आप 1080p Full HD, 720p HD या 480p MP4 में YouTube वीडियो फ्री डाउनलोड कर सकते हैं, बिना वॉटरमार्क YouTube Shorts सेव कर सकते हैं, या एक क्लिक में YouTube वीडियो को 320kbps MP3 ऑडियो में बदल सकते हैं।"
                  : "Use FreeVid to download YouTube videos online for free in 1080p Full HD, 720p HD, or 480p MP4, save vertical YouTube Shorts without watermarks, or convert YouTube videos to 320kbps MP3 audio with one click."}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-zinc-200 space-y-1.5">
              <h3 className="text-sm font-extrabold text-zinc-900">
                {isHi
                  ? "Instagram Reels, ऑडियो और Facebook Reels डाउनलोडर"
                  : "Instagram Reels, Audio Finder & Facebook Reels"}
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                {isHi
                  ? "ओरिजिनल HD MP4 और साउंड के साथ Instagram Reels सेव करें, ट्रेंडिंग Reels का ऑडियो MP3 में निकालें, और Facebook Reels (share/r/ लिंक सहित) को सही AAC ऑडियो के साथ सीधे फोन गैलरी में डाउनलोड करें।"
                  : "Save Instagram Reels in original HD MP4 with sound, extract trending Reels audio as MP3, and download Facebook Reels (including share/r/ links) straight to your phone gallery with proper AAC audio."}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-zinc-200 space-y-1.5">
              <h3 className="text-sm font-extrabold text-zinc-900">
                {isHi
                  ? "TikTok बिना वॉटरमार्क, Twitter, Pinterest और Spotify"
                  : "TikTok No Watermark, Twitter, Pinterest & Spotify"}
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                {isHi
                  ? "iPhone और Android पर बिना वॉटरमार्क TikTok वीडियो डाउनलोड करें, Twitter वीडियो और GIF को HD MP4 में सेव करें, Pinterest वीडियो पिन डाउनलोड करें, और Spotify गाने 320kbps MP3 में सेव करें।"
                  : "Download TikTok videos without watermark on iPhone and Android, save Twitter videos and GIFs as HD MP4, grab Pinterest video pins, and download Spotify songs as crisp 320kbps MP3 files."}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-zinc-200 space-y-1.5">
              <h3 className="text-sm font-extrabold text-zinc-900">
                {isHi
                  ? "मोबाइल-फर्स्ट प्लेबैक और तुरंत डिवाइस में सेव"
                  : "Mobile-First Playback & Instant Save to Device"}
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                {isHi
                  ? "दूसरी वेबसाइट्स की तरह नया टूटा हुआ टैब खोलने के बजाय, FreeVid इनलाइन वीडियो प्रीव्यू और एक-टैप Save to Device बटन देता है ताकि आपका MP4 या MP3 सीधे Photos, Gallery या Files में सेव हो जाए।"
                  : "Unlike sites that open broken tabs on iOS Safari, FreeVid renders an inline video preview with a one-tap Save to Device button so your downloaded MP4 or MP3 saves straight to Photos, Gallery, or Files."}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-zinc-200 bg-indigo-50/70 text-zinc-900">
                  <th className="py-2.5 px-3 font-extrabold">{isHi ? "प्लेटफॉर्म" : "Platform"}</th>
                  <th className="py-2.5 px-3 font-extrabold">{isHi ? "वीडियो क्वालिटी" : "Video Quality"}</th>
                  <th className="py-2.5 px-3 font-extrabold">{isHi ? "ऑडियो / खास फीचर" : "Audio / Key Feature"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-zinc-700">
                <tr>
                  <td className="py-2 px-3 font-semibold text-zinc-900">YouTube &amp; Shorts</td>
                  <td className="py-2 px-3">1080p Full HD, 720p, 480p MP4</td>
                  <td className="py-2 px-3">320kbps MP3 + Thumbnail</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-semibold text-zinc-900">Instagram Reels</td>
                  <td className="py-2 px-3">1080p Original HD MP4</td>
                  <td className="py-2 px-3">{isHi ? "फुल AAC ऑडियो + MP3 एक्सट्रैक्ट" : "Full AAC Audio + MP3 Extract"}</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-semibold text-zinc-900">TikTok</td>
                  <td className="py-2 px-3">HD MP4 (1080p / 720p)</td>
                  <td className="py-2 px-3">{isHi ? "बिना वॉटरमार्क डाउनलोड" : "No Watermark Download"}</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-semibold text-zinc-900">Facebook, X &amp; Pinterest</td>
                  <td className="py-2 px-3">HD MP4 &amp; GIF</td>
                  <td className="py-2 px-3">{isHi ? "सीधे फोन गैलरी में सेव" : "Direct Phone Gallery Save"}</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-semibold text-zinc-900">Spotify</td>
                  <td className="py-2 px-3">{isHi ? "कवर आर्ट + ऑडियो" : "Cover Art + Audio"}</td>
                  <td className="py-2 px-3">320kbps MP3</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Trending Search Tags (Internal SEO Links) */}
        <section className="space-y-2.5">
          <h2 className="text-sm sm:text-base font-extrabold text-zinc-900">
            {isHi ? "ट्रेंडिंग सर्च टैग्स" : "Trending Search Tags"}
          </h2>
          <div className="flex flex-wrap gap-2">
            {(isHi
              ? [
                  { label: "Instagram Reels डाउनलोड", href: "/instagram-reels-downloader/" },
                  { label: "YouTube वीडियो 1080p HD", href: "/youtube-1080p-downloader/" },
                  { label: "YouTube Shorts डाउनलोड", href: "/youtube-shorts-downloader/" },
                  { label: "YouTube से MP3 320kbps", href: "/youtube-to-mp3/" },
                  { label: "TikTok बिना वॉटरमार्क", href: "/tiktok-without-watermark/" },
                  { label: "Facebook Reels गैलरी सेव", href: "/facebook-video-tools/" },
                  { label: "Spotify गाने MP3 डाउनलोड", href: "/spotify-downloader/" },
                  { label: "Reels ऑडियो MP3", href: "/instagram-reels-audio-downloader/" },
                  { label: "Pinterest वीडियो पिन", href: "/pinterest-video-tools/" },
                  { label: "Twitter / X वीडियो डाउनलोड", href: "/x-video-tools/" },
                ]
              : [
                  { label: "Instagram Reels Downloader", href: "/instagram-reels-downloader/" },
                  { label: "YouTube 1080p Downloader", href: "/youtube-1080p-downloader/" },
                  { label: "YouTube Shorts HD", href: "/youtube-shorts-downloader/" },
                  { label: "YouTube to MP3 320kbps", href: "/youtube-to-mp3/" },
                  { label: "TikTok No Watermark", href: "/tiktok-without-watermark/" },
                  { label: "Facebook Reels to Gallery", href: "/facebook-video-tools/" },
                  { label: "Spotify MP3 Downloader", href: "/spotify-downloader/" },
                  { label: "Reels Audio MP3", href: "/instagram-reels-audio-downloader/" },
                  { label: "Pinterest Video Saver", href: "/pinterest-video-tools/" },
                  { label: "Twitter Video Downloader", href: "/x-video-tools/" },
                ]
            ).map((tag) => (
              <a
                key={tag.label}
                href={tag.href}
                className="px-3 py-1.5 rounded-full bg-indigo-50/70 hover:bg-indigo-100 border border-indigo-200 text-[11px] font-semibold text-indigo-700 transition-colors"
              >
                #{tag.label}
              </a>
            ))}
          </div>
        </section>

        {/* How It Works & FAQs */}
        <HowItWorks locale={isHi ? "hi" : "en"} />
        <FaqAccordion faqs={homepageFaqs} locale={isHi ? "hi" : "en"} />

      </main>

      <Footer />
    </div>
  );
}
