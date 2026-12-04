"use client";

import React, { useState } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import FaqAccordion from "@/components/content/FaqAccordion";
import {
  FileText,
  ClipboardPaste,
  X,
  Copy,
  Check,
  Download,
  RefreshCw,
  Sparkles,
  Clock,
  Search,
} from "lucide-react";

interface TranscriptSegment {
  startMs: number;
  durationMs: number;
  text: string;
}

interface TranscriptResult {
  videoId: string;
  title: string;
  channel: string;
  thumbnail: string;
  selectedLanguage: string;
  languages: { code: string; name: string }[];
  segments: TranscriptSegment[];
  plainText: string;
}

function formatTimestamp(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatSrtTime(ms: number): string {
  const safe = Math.max(0, Math.floor(ms));
  const hrs = Math.floor(safe / 3600000);
  const mins = Math.floor((safe % 3600000) / 60000);
  const secs = Math.floor((safe % 60000) / 1000);
  const millis = safe % 1000;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")},${String(millis).padStart(3, "0")}`;
}

export default function YouTubeTranscriptClient({
  locale = "en",
}: {
  locale?: "en" | "hi";
}) {
  const isHi = locale === "hi";
  const [urlInput, setUrlInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TranscriptResult | null>(null);
  const [showTimestamps, setShowTimestamps] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [copied, setCopied] = useState(false);

  const fetchTranscript = async (overrideUrl?: string, lang?: string) => {
    const target = (overrideUrl ?? urlInput).trim();
    if (!target) {
      setError(
        isHi
          ? "कृपया YouTube वीडियो या Shorts का लिंक पेस्ट करें।"
          : "Please paste a YouTube video or Shorts URL."
      );
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams({ url: target });
      if (lang) qs.set("lang", lang);
      const res = await fetch(`/api/youtube-transcript/?${qs.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || (isHi ? "ट्रांसक्रिप्ट नहीं मिल सका।" : "Could not load transcript."));
        setResult(null);
      } else {
        setResult(data);
      }
    } catch {
      setError(isHi ? "नेटवर्क एरर, कृपया दोबारा कोशिश करें।" : "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const filteredSegments = result
    ? result.segments.filter((s) =>
        searchTerm.trim()
          ? s.text.toLowerCase().includes(searchTerm.trim().toLowerCase())
          : true
      )
    : [];

  const getFormattedOutput = () => {
    if (!result) return "";
    if (showTimestamps) {
      return filteredSegments
        .map((s) => `[${formatTimestamp(s.startMs)}] ${s.text}`)
        .join("\n");
    }
    return filteredSegments.map((s) => s.text).join(" ");
  };

  const handleCopy = async () => {
    const text = getFormattedOutput();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore restricted clipboard contexts
    }
  };

  const handleDownloadFile = (type: "txt" | "srt") => {
    if (!result) return;
    let content = "";
    if (type === "txt") {
      content = getFormattedOutput();
    } else {
      content = result.segments
        .map((s, idx) => {
          const start = formatSrtTime(s.startMs);
          const end = formatSrtTime(s.startMs + Math.max(1000, s.durationMs));
          return `${idx + 1}\n${start} --> ${end}\n${s.text}\n`;
        })
        .join("\n");
    }

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `freevid-transcript-${result.videoId}.${type}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const faqs = isHi
    ? [
        {
          question: "YouTube वीडियो का पूरा Transcript / Script कैसे निकालें?",
          answer:
            "वीडियो का लिंक कॉपी करके ऊपर बॉक्स में पेस्ट करें और Get Transcript दबाएं। FreeVid तुरंत टाइमस्टैम्प के साथ पूरा टेक्स्ट दिखा देगा जिसे आप 1 क्लिक में कॉपी या .txt / .srt फाइल में डाउनलोड कर सकते हैं।",
        },
        {
          question: "क्या इसमें .srt सबटाइटल फाइल भी डाउनलोड होती है?",
          answer:
            "हाँ! आप किसी भी कैप्शन वाले वीडियो का पूरा ट्रांसक्रिप्ट .TXT या .SRT सबटाइटल फॉर्मेट में फ्री डाउनलोड कर सकते हैं।",
        },
      ]
    : [
        {
          question: "How do I get a YouTube video transcript as text or SRT?",
          answer:
            "Paste any YouTube video or Shorts URL above and click Get Transcript. You can copy the full script with or without timestamps, search inside it, or download .TXT and .SRT subtitle files in one click.",
        },
        {
          question: "Can I switch caption languages?",
          answer:
            "Yes! Whenever a YouTube video has multiple subtitle languages, FreeVid shows a language dropdown so you can switch and download any available track.",
        },
      ];

  const pageUrl = isHi
    ? "https://www.freevid.in/hi/youtube-transcript/"
    : "https://www.freevid.in/youtube-transcript/";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: isHi ? "FreeVid YouTube ट्रांसक्रिप्ट डाउनलोडर" : "FreeVid YouTube Transcript & Subtitle Downloader",
        operatingSystem: "All",
        applicationCategory: "UtilitiesApplication",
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
            name: isHi ? "YouTube ट्रांसक्रिप्ट डाउनलोडर" : "YouTube Transcript Downloader",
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
            <span>{isHi ? "फ्री वीडियो-टू-टेक्स्ट & SRT टूल" : "Free Video-to-Text & SRT Tool"}</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
            {isHi
              ? "YouTube ट्रांसक्रिप्ट, स्क्रिप्ट और सबटाइटल डाउनलोडर"
              : "YouTube Transcript, Script & Subtitle Downloader"}
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-zinc-600">
            {isHi
              ? "किसी भी YouTube वीडियो का पूरा Transcript 1 क्लिक में निकालें — कॉपी करें या .TXT और .SRT फाइल डाउनलोड करें।"
              : "Extract full timestamped transcripts from any YouTube video or Short. Copy text or download .TXT and .SRT subtitles in 1 click."}
          </p>
        </div>

        <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-indigo-200 bg-gradient-to-b from-white via-indigo-50/20 to-white shadow-lg space-y-4">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="flex-1 min-w-0 bg-white rounded-xl px-3 py-2 border border-indigo-200 flex items-center gap-2 focus-within:ring-2 focus-within:ring-indigo-500/40">
              <FileText className="w-4 h-4 text-indigo-600 shrink-0" />
              <input
                type="url"
                value={urlInput}
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  if (error) setError(null);
                }}
                onKeyDown={(e) => e.key === "Enter" && fetchTranscript()}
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
                      if (t?.trim()) {
                        setUrlInput(t.trim());
                        fetchTranscript(t.trim());
                      }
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
              onClick={() => fetchTranscript()}
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-500 text-white font-extrabold text-xs sm:text-sm shadow-md hover:opacity-95 disabled:opacity-60 inline-flex items-center justify-center gap-1.5 shrink-0"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{isHi ? "लोड हो रहा है..." : "Fetching..."}</span>
                </>
              ) : (
                <span>{isHi ? "Transcript निकालें" : "Get Transcript"}</span>
              )}
            </button>
          </div>

          {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}

          {result && (
            <div className="space-y-4 pt-2">
              <div className="p-4 rounded-2xl border border-zinc-200 bg-white flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={result.thumbnail}
                    alt={result.title}
                    className="w-20 h-12 rounded-lg object-cover border border-zinc-200 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-extrabold text-zinc-900 line-clamp-1">
                      {result.title}
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      {result.channel} • {result.segments.length} lines
                    </p>
                  </div>
                </div>

                {result.languages.length > 1 && (
                  <select
                    value={result.selectedLanguage}
                    onChange={(e) => fetchTranscript(urlInput, e.target.value)}
                    aria-label="Caption language"
                    className="px-3 py-1.5 rounded-xl border border-zinc-200 bg-zinc-50 text-xs font-bold text-zinc-800"
                  >
                    {result.languages.map((l) => (
                      <option key={l.code} value={l.code}>
                        {l.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                  <div className="flex items-center gap-1.5 bg-white border border-zinc-200 rounded-xl px-2.5 py-1.5 flex-1 max-w-xs">
                    <Search className="w-3.5 h-3.5 text-zinc-400" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder={isHi ? "Transcript में खोजें..." : "Search transcript..."}
                      className="text-xs bg-transparent w-full focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowTimestamps(!showTimestamps)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border ${
                      showTimestamps
                        ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                        : "bg-white text-zinc-600 border-zinc-200"
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>{isHi ? "टाइमस्टैम्प" : "Timestamps"}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-sm"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? "Copied!" : isHi ? "कॉपी टेक्स्ट" : "Copy Text"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadFile("txt")}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>.TXT</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadFile("srt")}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>.SRT</span>
                  </button>
                </div>
              </div>

              {/* Transcript Box */}
              <div className="rounded-2xl border border-zinc-200 bg-white p-4 max-h-96 overflow-y-auto space-y-2">
                {filteredSegments.map((seg, i) => (
                  <div key={`${seg.startMs}-${i}`} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed">
                    {showTimestamps && (
                      <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-mono text-[11px] font-bold shrink-0 mt-0.5">
                        {formatTimestamp(seg.startMs)}
                      </span>
                    )}
                    <p className="text-zinc-800">{seg.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <FaqAccordion faqs={faqs} locale={locale} />
      </main>

      <Footer />
    </div>
  );
}
