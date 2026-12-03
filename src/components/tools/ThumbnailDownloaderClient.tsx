"use client";

import React, { useState } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import FaqAccordion from "@/components/content/FaqAccordion";
import {
  Image as ImageIcon,
  Download,
  ClipboardPaste,
  X,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  Sun,
  Moon,
  Smartphone,
  Monitor,
  Upload,
} from "lucide-react";

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(normalized);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host.includes("youtube.com") || host.includes("youtube-nocookie.com")) {
      const v = url.searchParams.get("v");
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = url.pathname.split("/").filter(Boolean);
      if (
        parts.length >= 2 &&
        ["shorts", "embed", "live", "v"].includes(parts[0]) &&
        /^[a-zA-Z0-9_-]{11}$/.test(parts[1])
      ) {
        return parts[1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

const QUALITIES = [
  {
    key: "maxresdefault",
    labelEn: "4K / Full HD (1280×720)",
    labelHi: "4K / फुल HD (1280×720)",
    badge: "Best Quality",
  },
  {
    key: "sddefault",
    labelEn: "SD Quality (640×480)",
    labelHi: "SD क्वालिटी (640×480)",
    badge: "Standard",
  },
  {
    key: "hqdefault",
    labelEn: "HQ Quality (480×360)",
    labelHi: "HQ क्वालिटी (480×360)",
    badge: "High",
  },
  {
    key: "mqdefault",
    labelEn: "Medium (320×180)",
    labelHi: "मीडियम (320×180)",
    badge: "Fast",
  },
] as const;

export default function ThumbnailDownloaderClient({
  locale = "en",
}: {
  locale?: "en" | "hi";
}) {
  const isHi = locale === "hi";
  const [urlInput, setUrlInput] = useState("");
  const [videoId, setVideoId] = useState<string>("dQw4w9WgXcQ");
  const [error, setError] = useState<string | null>(null);
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState(
    isHi
      ? "मेरा नया वीडियो थंबनेल और टाइटल कैसा दिख रहा है? (Live Test)"
      : "How My New Video Thumbnail & Title Looks in YouTube Feed"
  );
  const [previewChannel, setPreviewChannel] = useState("FreeVid Creator");
  const [previewDark, setPreviewDark] = useState(false);
  const [previewMobile, setPreviewMobile] = useState(false);
  const [customThumbUrl, setCustomThumbUrl] = useState<string | null>(null);

  const handleParse = (val: string) => {
    setUrlInput(val);
    setError(null);
    if (!val.trim()) return;
    const id = extractYouTubeId(val);
    if (id) {
      setVideoId(id);
    }
  };

  const handleSubmit = () => {
    const id = extractYouTubeId(urlInput);
    if (!id) {
      setError(
        isHi
          ? "कृपया सही YouTube वीडियो या Shorts लिंक पेस्ट करें।"
          : "Please enter a valid YouTube video or Shorts URL."
      );
      return;
    }
    setError(null);
    setVideoId(id);
  };

  const handleDownloadImage = async (qualityKey: string) => {
    const imgUrl = `https://i.ytimg.com/vi/${videoId}/${qualityKey}.jpg`;
    setDownloadingKey(qualityKey);
    try {
      const res = await fetch(imgUrl);
      if (!res.ok) throw new Error("fetch failed");
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objectUrl;
      a.download = `freevid-thumbnail-${videoId}-${qualityKey}.jpg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
    } catch {
      window.open(imgUrl, "_blank", "noopener,noreferrer");
    } finally {
      setDownloadingKey(null);
    }
  };

  const faqs = isHi
    ? [
        {
          question: "YouTube वीडियो का 4K / HD थंबनेल कैसे डाउनलोड करें?",
          answer:
            "किसी भी YouTube वीडियो या Shorts का लिंक कॉपी करें, ऊपर बॉक्स में पेस्ट करें और Download दबाएं। आपको 1280×720 Full HD, SD और HQ थंबनेल तुरंत मिल जाएंगे।",
        },
        {
          question: "क्या YouTube Thumbnail Downloader फ्री है?",
          answer:
            "हाँ, FreeVid का YouTube Thumbnail Downloader 100% फ्री है और इसमें किसी लॉगिन या ऐप की जरूरत नहीं है।",
        },
      ]
    : [
        {
          question: "How do I download a YouTube thumbnail in 4K or 1080p HD?",
          answer:
            "Copy any YouTube video or Shorts URL, paste it above, and click Get Thumbnails. FreeVid instantly loads MaxRes (1280×720), SD (640×480), and HQ (480×360) JPG downloads.",
        },
        {
          question: "Is this YouTube Thumbnail Downloader free to use?",
          answer:
            "Yes, it is 100% free with unlimited downloads and works on iPhone, Android, Mac, and Windows browsers.",
        },
      ];

  const pageUrl = isHi
    ? "https://www.freevid.in/hi/youtube-thumbnail-downloader/"
    : "https://www.freevid.in/youtube-thumbnail-downloader/";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: isHi ? "FreeVid YouTube थंबनेल डाउनलोडर" : "FreeVid YouTube Thumbnail Downloader",
        operatingSystem: "All",
        applicationCategory: "MultimediaApplication",
        inLanguage: isHi ? "hi" : "en",
        url: pageUrl,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: isHi ? "होम" : "Home",
            item: isHi ? "https://www.freevid.in/hi/" : "https://www.freevid.in/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: isHi ? "YouTube थंबनेल डाउनलोडर" : "YouTube Thumbnail Downloader",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <main className="flex-1 py-8 sm:py-12 px-3 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8">
        <div className="text-center space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>{isHi ? "4K / 1080p HD थंबनेल ग्रैबर" : "4K / 1080p HD Thumbnail Grabber"}</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
            {isHi ? "YouTube थंबनेल डाउनलोडर (4K & HD)" : "YouTube Thumbnail Downloader (4K & HD)"}
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-zinc-600">
            {isHi
              ? "किसी भी YouTube वीडियो या Shorts का 1280×720 HD थंबनेल तुरंत फ्री में देखें और डाउनलोड करें।"
              : "Preview and download full-resolution 1280×720 HD, SD, and HQ thumbnails from any YouTube video or Shorts URL in one click."}
          </p>
        </div>

        <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-indigo-200 bg-gradient-to-b from-white via-indigo-50/20 to-white shadow-lg space-y-4">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="flex-1 min-w-0 bg-white rounded-xl px-3 py-2 border border-indigo-200 flex items-center gap-2 focus-within:ring-2 focus-within:ring-indigo-500/40">
              <ImageIcon className="w-4 h-4 text-indigo-600 shrink-0" />
              <input
                type="url"
                value={urlInput}
                onChange={(e) => handleParse(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                placeholder={
                  isHi
                    ? "YouTube वीडियो या Shorts का लिंक पेस्ट करें..."
                    : "Paste YouTube video or Shorts URL (e.g. https://youtu.be/...)"
                }
                className="w-full min-w-0 text-base sm:text-sm bg-transparent focus:outline-none"
              />
              {urlInput ? (
                <button
                  type="button"
                  onClick={() => {
                    setUrlInput("");
                    setError(null);
                  }}
                  aria-label="Clear"
                  className="p-1 rounded-lg text-zinc-400 hover:text-zinc-700"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const t = await navigator.clipboard.readText();
                      if (t?.trim()) handleParse(t.trim());
                    } catch {
                      setError(isHi ? "कृपया लिंक बॉक्स में पेस्ट करें।" : "Tap input and paste your link.");
                    }
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-[11px] font-bold shrink-0"
                >
                  <ClipboardPaste className="w-3.5 h-3.5" />
                  <span>{isHi ? "पेस्ट" : "Paste"}</span>
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-500 text-white font-extrabold text-xs sm:text-sm shadow-md hover:opacity-95 shrink-0"
            >
              {isHi ? "थंबनेल निकालें" : "Get Thumbnails"}
            </button>
          </div>

          {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {QUALITIES.map((q) => {
              const src = `https://i.ytimg.com/vi/${videoId}/${q.key}.jpg`;
              return (
                <div
                  key={q.key}
                  className="rounded-2xl border border-zinc-200 bg-white overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="aspect-video bg-zinc-100 relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={`YouTube ${q.labelEn} thumbnail for ${videoId}`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold shadow">
                      {q.badge}
                    </span>
                  </div>
                  <div className="p-3.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-extrabold text-zinc-900 truncate">
                        {isHi ? q.labelHi : q.labelEn}
                      </p>
                      <p className="text-[11px] text-zinc-500 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-indigo-600" />
                        <span>JPG • Ready</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <a
                        href={src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg border border-zinc-200 text-zinc-600 hover:text-indigo-700 hover:bg-indigo-50"
                        aria-label="Open image"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleDownloadImage(q.key)}
                        disabled={downloadingKey === q.key}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-sm disabled:opacity-60"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{isHi ? "डाउनलोड" : "Download"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live YouTube Feed Previewer (A/B Title + Thumbnail Tester) */}
        <section className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-zinc-200 bg-zinc-50/70 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-xl font-extrabold text-zinc-900">
                {isHi
                  ? "लाइव YouTube फीड प्रीव्यूअर (A/B टेस्टर)"
                  : "Live YouTube Feed Previewer (A/B Tester)"}
              </h2>
              <p className="text-xs text-zinc-600">
                {isHi
                  ? "चेक करें कि आपका थंबनेल और टाइटल YouTube मोबाइल, डेस्कटॉप और डार्क मोड में कैसा दिखेगा।"
                  : "Test how your thumbnail and title look in YouTube Mobile, Desktop, and Dark Mode before publishing."}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setPreviewMobile(false)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border ${
                  !previewMobile
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-zinc-700 border-zinc-200"
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewMobile(true)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border ${
                  previewMobile
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white text-zinc-700 border-zinc-200"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewDark(!previewDark)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100"
                aria-label="Toggle dark mode preview"
              >
                {previewDark ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-indigo-600" />}
                <span>{previewDark ? "Light" : "Dark"}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
            <div className="space-y-3 bg-white p-4 rounded-2xl border border-zinc-200">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-zinc-700 mb-1">
                  <label htmlFor="yt-preview-title">
                    {isHi ? "वीडियो टाइटल" : "Video Title"}
                  </label>
                  <span className={previewTitle.length > 60 ? "text-amber-600" : "text-indigo-600"}>
                    {previewTitle.length}/100 {previewTitle.length > 60 ? (isHi ? "(मोबाइल पर कट सकता है)" : "(may truncate on mobile)") : ""}
                  </span>
                </div>
                <input
                  id="yt-preview-title"
                  type="text"
                  maxLength={100}
                  value={previewTitle}
                  onChange={(e) => setPreviewTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                />
              </div>

              <div>
                <label htmlFor="yt-preview-channel" className="block text-xs font-bold text-zinc-700 mb-1">
                  {isHi ? "चैनल का नाम" : "Channel Name"}
                </label>
                <input
                  id="yt-preview-channel"
                  type="text"
                  value={previewChannel}
                  onChange={(e) => setPreviewChannel(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isHi ? "कस्टम थंबनेल अपलोड करें" : "Upload Custom Thumbnail"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const objUrl = URL.createObjectURL(file);
                        setCustomThumbUrl(objUrl);
                      }
                    }}
                  />
                </label>
                {customThumbUrl && (
                  <button
                    type="button"
                    onClick={() => setCustomThumbUrl(null)}
                    className="px-3 py-2 rounded-xl border border-zinc-200 text-xs font-bold text-zinc-600 hover:bg-zinc-100"
                  >
                    {isHi ? "YouTube थंबनेल इस्तेमाल करें" : "Use YouTube Thumbnail"}
                  </button>
                )}
              </div>
            </div>

            <div className="flex justify-center">
              <div
                className={`rounded-2xl p-3.5 border transition-colors ${
                  previewMobile ? "w-full max-w-[320px]" : "w-full max-w-[380px]"
                } ${
                  previewDark
                    ? "bg-[#0f0f0f] border-zinc-800 text-white"
                    : "bg-white border-zinc-200 text-zinc-900"
                }`}
              >
                <div className="aspect-video rounded-xl overflow-hidden bg-zinc-200 relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={customThumbUrl || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
                    alt="YouTube feed thumbnail preview"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/85 text-white text-[10px] font-bold">
                    10:24
                  </span>
                </div>
                <div className="mt-3 flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-500 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                    {(previewChannel.trim()[0] || "F").toUpperCase()}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p
                      className={`font-bold leading-snug line-clamp-2 ${
                        previewMobile ? "text-xs" : "text-sm"
                      } ${previewDark ? "text-white" : "text-zinc-900"}`}
                    >
                      {previewTitle || "Untitled Video"}
                    </p>
                    <p className={`text-[11px] ${previewDark ? "text-zinc-400" : "text-zinc-600"}`}>
                      {previewChannel || "Channel"} • 124K views • 2 hours ago
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FaqAccordion faqs={faqs} locale={locale} />
      </main>

      <Footer />
    </div>
  );
}
