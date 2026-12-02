"use client";

import React, { useState } from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import FaqAccordion from "@/components/content/FaqAccordion";
import {
  Tag,
  ClipboardPaste,
  X,
  Copy,
  Check,
  Sparkles,
  Hash,
  RefreshCw,
  Image as ImageIcon,
} from "lucide-react";

interface TagResult {
  videoId: string;
  title: string;
  channel: string;
  description: string;
  tags: string[];
  hashtags: string[];
  thumbnail: string;
}

export default function YouTubeTagExtractorClient({
  locale = "en",
}: {
  locale?: "en" | "hi";
}) {
  const isHi = locale === "hi";
  const [urlInput, setUrlInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TagResult | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleExtract = async (overrideUrl?: string) => {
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
      const res = await fetch(`/api/youtube-tags?url=${encodeURIComponent(target)}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || (isHi ? "टैग्स निकालने में समस्या आई।" : "Failed to extract tags."));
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

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1800);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  const faqs = isHi
    ? [
        {
          question: "YouTube वीडियो के Tags कैसे निकालें और कॉपी करें?",
          answer:
            "किसी भी YouTube वीडियो या Shorts का लिंक कॉपी करें, ऊपर पेस्ट बॉक्स में डालें और Extract Tags दबाएं। FreeVid तुरंत वीडियो के सभी Tags, Title और Hashtags दिखा देगा जिन्हें आप 1 क्लिक में कॉपी कर सकते हैं।",
        },
        {
          question: "क्या YouTube Tag Extractor इस्तेमाल करना फ्री है?",
          answer:
            "हाँ, FreeVid का YouTube Tag Extractor 100% फ्री है और आप रोज़ अनलिमिटेड वीडियो के टैग्स और हैशटैग चेक कर सकते हैं।",
        },
      ]
    : [
        {
          question: "How do I extract tags from any YouTube video or Short?",
          answer:
            "Copy any YouTube video or Shorts URL, paste it into the FreeVid Tag Extractor above, and click Extract Tags. You can copy all tags comma-separated or copy individual tags in one click.",
        },
        {
          question: "Does this tool also show video titles, hashtags, and descriptions?",
          answer:
            "Yes! FreeVid extracts the video's hidden SEO tags, #hashtags, title, channel name, and description so creators can research keywords faster.",
        },
      ];

  const pageUrl = isHi
    ? "https://www.freevid.in/hi/youtube-tag-extractor/"
    : "https://www.freevid.in/youtube-tag-extractor/";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: isHi ? "FreeVid YouTube टैग एक्सट्रैक्टर" : "FreeVid YouTube Tag Extractor",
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
            name: isHi ? "YouTube टैग एक्सट्रैक्टर" : "YouTube Tag Extractor",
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
            <span>{isHi ? "फ्री क्रिएटर SEO टूल" : "Free Creator SEO Tool"}</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
            {isHi
              ? "YouTube टैग, टाइटल और हैशटैग एक्सट्रैक्टर"
              : "YouTube Tags, Title & Hashtag Extractor"}
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-zinc-600">
            {isHi
              ? "किसी भी YouTube वीडियो या Shorts के SEO Tags, Title, Description और #Hashtags 1 क्लिक में निकालें और कॉपी करें।"
              : "Extract hidden SEO tags, #hashtags, title, and description from any public YouTube video or Short in one click."}
          </p>
        </div>

        <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-indigo-200 bg-gradient-to-b from-white via-indigo-50/20 to-white shadow-lg space-y-4">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="flex-1 min-w-0 bg-white rounded-xl px-3 py-2 border border-indigo-200 flex items-center gap-2 focus-within:ring-2 focus-within:ring-indigo-500/40">
              <Tag className="w-4 h-4 text-indigo-600 shrink-0" />
              <input
                type="url"
                value={urlInput}
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  if (error) setError(null);
                }}
                onKeyDown={(e) => e.key === "Enter" && handleExtract()}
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
                        handleExtract(t.trim());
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
              onClick={() => handleExtract()}
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-500 text-white font-extrabold text-xs sm:text-sm shadow-md hover:opacity-95 disabled:opacity-60 inline-flex items-center justify-center gap-1.5 shrink-0"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>{isHi ? "निकाल रहे हैं..." : "Extracting..."}</span>
                </>
              ) : (
                <span>{isHi ? "Tags निकालें" : "Extract Tags"}</span>
              )}
            </button>
          </div>

          {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}

          {result && (
            <div className="space-y-5 pt-2">
              <div className="p-4 rounded-2xl border border-zinc-200 bg-white flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={result.thumbnail}
                    alt={result.title || "YouTube thumbnail"}
                    className="w-24 h-14 rounded-lg object-cover border border-zinc-200 shrink-0"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs sm:text-sm font-extrabold text-zinc-900 line-clamp-2">
                      {result.title}
                    </p>
                    {result.channel && (
                      <p className="text-[11px] text-zinc-500 truncate">{result.channel}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => copyText("title", result.title)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold"
                  >
                    {copiedKey === "title" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === "title" ? "Copied" : isHi ? "Title कॉपी" : "Copy Title"}</span>
                  </button>
                  <a
                    href={isHi ? "/hi/youtube-thumbnail-downloader/" : "/youtube-thumbnail-downloader/"}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-zinc-200 text-zinc-700 hover:bg-zinc-50 text-xs font-bold"
                  >
                    <ImageIcon className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{isHi ? "थंबनेल" : "Thumbnails"}</span>
                  </a>
                </div>
              </div>

              {/* Tags */}
              <div className="p-4 rounded-2xl border border-zinc-200 bg-white space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h2 className="text-sm font-extrabold text-zinc-900 flex items-center gap-1.5">
                    <Tag className="w-4 h-4 text-indigo-600" />
                    <span>
                      {isHi ? `वीडियो टैग्स (${result.tags.length})` : `Video Tags (${result.tags.length})`}
                    </span>
                  </h2>
                  {result.tags.length > 0 && (
                    <button
                      type="button"
                      onClick={() => copyText("all-tags", result.tags.join(", "))}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-sm"
                    >
                      {copiedKey === "all-tags" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>
                        {copiedKey === "all-tags"
                          ? "Copied!"
                          : isHi
                          ? "सभी Tags कॉपी करें"
                          : "Copy All Tags"}
                      </span>
                    </button>
                  )}
                </div>

                {result.tags.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {result.tags.map((tag, i) => (
                      <button
                        key={`${tag}-${i}`}
                        type="button"
                        onClick={() => copyText(`tag-${i}`, tag)}
                        className="px-3 py-1 rounded-full bg-indigo-50/70 hover:bg-indigo-100 border border-indigo-200 text-xs font-semibold text-indigo-800 inline-flex items-center gap-1 transition-colors"
                      >
                        <span>{tag}</span>
                        {copiedKey === `tag-${i}` && <Check className="w-3 h-3 text-indigo-600" />}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-zinc-500">
                    {isHi
                      ? "इस वीडियो में पब्लिक टैग्स नहीं जोड़े गए हैं।"
                      : "This video does not have public tags set by the creator."}
                  </p>
                )}
              </div>

              {/* Hashtags */}
              {result.hashtags.length > 0 && (
                <div className="p-4 rounded-2xl border border-zinc-200 bg-white space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-extrabold text-zinc-900 flex items-center gap-1.5">
                      <Hash className="w-4 h-4 text-indigo-600" />
                      <span>
                        {isHi ? `हैशटैग्स (${result.hashtags.length})` : `Hashtags (${result.hashtags.length})`}
                      </span>
                    </h2>
                    <button
                      type="button"
                      onClick={() => copyText("hashtags", result.hashtags.join(" "))}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-bold"
                    >
                      {copiedKey === "hashtags" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === "hashtags" ? "Copied!" : isHi ? "Hashtags कॉपी" : "Copy Hashtags"}</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {result.hashtags.map((h) => (
                      <span
                        key={h}
                        className="px-2.5 py-1 rounded-lg bg-zinc-100 text-zinc-800 text-xs font-semibold"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              {result.description && (
                <div className="p-4 rounded-2xl border border-zinc-200 bg-white space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-extrabold text-zinc-900">
                      {isHi ? "वीडियो डिस्क्रिप्शन" : "Video Description"}
                    </h2>
                    <button
                      type="button"
                      onClick={() => copyText("desc", result.description)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-zinc-200 text-xs font-bold text-zinc-700 hover:bg-zinc-50"
                    >
                      {copiedKey === "desc" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === "desc" ? "Copied!" : "Copy"}</span>
                    </button>
                  </div>
                  <p className="text-xs text-zinc-600 whitespace-pre-line leading-relaxed max-h-44 overflow-y-auto">
                    {result.description}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        <FaqAccordion faqs={faqs} locale={locale} />
      </main>

      <Footer />
    </div>
  );
}
