import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import ToolShell from "@/components/tools/ToolShell";
import ThumbnailDownloaderClient from "@/components/tools/ThumbnailDownloaderClient";
import YouTubeTagExtractorClient from "@/components/tools/YouTubeTagExtractorClient";
import YouTubeTranscriptClient from "@/components/tools/YouTubeTranscriptClient";
import FaqAccordion from "@/components/content/FaqAccordion";
import RelatedTools from "@/components/content/RelatedTools";
import { HINDI_TOOL_ROUTES, HINDI_TOOL_SLUGS } from "@/config/hindiRoutes";
import { TOOL_ROUTES } from "@/config/routes";

const STANDALONE_EN_SLUGS = new Set([
  "youtube-thumbnail-downloader",
  "youtube-tag-extractor",
  "youtube-transcript",
]);

const PHOTO_CTA_SLUGS = new Set([
  "whatsapp-par-hd-video-kaise-bheje",
  "video-se-photo-kaise-nikale",
  "iphone-video-files-se-photos",
  "android-downloaded-video-kahan",
  "youtube-thumbnail-downloader",
]);

const RINGTONE_CTA_SLUGS = new Set([
  "gaane-se-ringtone-kaise-banaye",
  "reel-ka-gaana-kaise-nikale",
  "instagram-reels-audio-downloader",
  "instagram-reel-audio-mp3-download",
  "video-se-mp3-kaise-banaye",
  "youtube-to-mp3",
]);

const SHORTCUT_TIPS: Record<string, string> = {
  instagram: "Reel ke link mein instagram.com ki jagah freevid.in likh dijiye — jaise freevid.in/reel/ABC123 — aur download page seedha khul jayega.",
  youtube: "YouTube link mein youtube.com ki jagah freevid.in likh dijiye — jaise freevid.in/watch?v=abc ya freevid.in/shorts/abc — download page seedha khulega.",
};
const DEFAULT_SHORTCUT_TIP =
  "Kisi bhi video link ke aage freevid.in/ likh dijiye — jaise freevid.in/https://… — aur download page seedha khul jayega.";

function getRelatedHindiGuides(slug: string, platform: string) {
  const all = HINDI_TOOL_SLUGS.filter((s) => s !== slug && HINDI_TOOL_ROUTES[s]);
  const start = HINDI_TOOL_SLUGS.indexOf(slug as (typeof HINDI_TOOL_SLUGS)[number]);
  const rotate = (list: string[]) => {
    const after = list.filter((s) => HINDI_TOOL_SLUGS.indexOf(s as (typeof HINDI_TOOL_SLUGS)[number]) > start);
    const before = list.filter((s) => HINDI_TOOL_SLUGS.indexOf(s as (typeof HINDI_TOOL_SLUGS)[number]) < start);
    return [...after, ...before];
  };
  const samePlatform = rotate(all.filter((s) => HINDI_TOOL_ROUTES[s].platform === platform));
  const general = rotate(all.filter((s) => HINDI_TOOL_ROUTES[s].platform === "general" && !samePlatform.includes(s)));
  const rest = rotate(all.filter((s) => !samePlatform.includes(s) && !general.includes(s)));
  return [...samePlatform.slice(0, 4), ...general.slice(0, 2), ...rest].slice(0, 6).map((s) => ({
    slug: s,
    name: HINDI_TOOL_ROUTES[s].name,
  }));
}

interface PageProps {
  params: {
    "tool-slug": string;
  };
}

export async function generateStaticParams() {
  return HINDI_TOOL_SLUGS.map((slug) => ({
    "tool-slug": slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slug = params["tool-slug"];
  const config = HINDI_TOOL_ROUTES[slug];

  if (!config) {
    return { title: "पेज नहीं मिला | FreeVid हिंदी" };
  }

  return {
    title: config.metadata.title,
    description: config.metadata.description,
    keywords: [
      config.name,
      "FreeVid हिंदी",
      "freevid.in",
      "video download kaise kare",
      "reels download",
    ],
    alternates: {
      canonical: `/hi/${slug}/`,
      ...(TOOL_ROUTES[slug] || STANDALONE_EN_SLUGS.has(slug)
        ? {
            languages: {
              en: `/${slug}/`,
              hi: `/hi/${slug}/`,
              "x-default": `/${slug}/`,
            },
          }
        : {}),
    },
    openGraph: {
      title: config.metadata.title,
      description: config.metadata.description,
      url: `/hi/${slug}/`,
      type: "website",
      siteName: "FreeVid",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: config.name }],
    },
  };
}

export default function HindiToolPage({ params }: PageProps) {
  const slug = params["tool-slug"];
  if (slug === "youtube-thumbnail-downloader") {
    return <ThumbnailDownloaderClient locale="hi" />;
  }
  if (slug === "youtube-tag-extractor") {
    return <YouTubeTagExtractorClient locale="hi" />;
  }
  if (slug === "youtube-transcript") {
    return <YouTubeTranscriptClient locale="hi" />;
  }

  const config = HINDI_TOOL_ROUTES[slug];
  if (!config) {
    notFound();
  }

  const relatedHindiGuides = getRelatedHindiGuides(slug, config.platform);

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: config.name,
    operatingSystem: "All",
    applicationCategory: "MultimediaApplication",
    inLanguage: "hi",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: config.metadata.description,
    url: `https://www.freevid.in/hi/${slug}/`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "होम",
        item: "https://www.freevid.in/hi/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: config.name,
        item: `https://www.freevid.in/hi/${slug}/`,
      },
    ],
  };

  const faqSchema =
    config.faqs && config.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: config.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <main className="flex-1 py-6 sm:py-10 px-2 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8 sm:space-y-12">
        <nav className="text-xs text-zinc-600 flex items-center gap-2 flex-wrap">
          <a href="/hi/" className="hover:text-zinc-900 transition-colors">
            हिंदी होम
          </a>
          <span>/</span>
          <span className="text-indigo-700 font-semibold">{config.name}</span>
        </nav>

        <ToolShell config={config} />

        {slug !== "freevid-link-trick" && (
          <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5 text-xs sm:text-sm text-amber-900">
            <strong>⚡ Shortcut:</strong> {SHORTCUT_TIPS[config.platform] ?? DEFAULT_SHORTCUT_TIP}{" "}
            <a href="/hi/freevid-link-trick/" className="font-semibold underline">
              Poora tarika dekhein
            </a>
          </aside>
        )}

        {config.platform === "instagram" && (
          <a
            href="/reel-notes/"
            className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5 hover:bg-emerald-100"
          >
            <span className="text-xs sm:text-sm text-emerald-900">
              <strong>📝 Naya: Reel Notes</strong> — recipe, workout ya tips wali Reel ka link daaliye aur saaf list
              paaiye. Caption copy bhi.
            </span>
            <span className="shrink-0 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white">Kholiye →</span>
          </a>
        )}

        {RINGTONE_CTA_SLUGS.has(slug) && (
          <a
            href="/ringtone-maker/"
            className="flex items-center justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50 p-4 sm:p-5 hover:bg-indigo-100"
          >
            <span className="text-xs sm:text-sm text-indigo-900">
              <strong>🎵 Naya: Ringtone Maker</strong> — gaane ka pasand ka 30 second ka hissa kaatkar phone par hi
              ringtone banaiye.
            </span>
            <span className="shrink-0 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white">Kholiye →</span>
          </a>
        )}

        {PHOTO_CTA_SLUGS.has(slug) && (
          <a
            href="/video-se-photo/"
            className="flex items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5 hover:bg-amber-100"
          >
            <span className="text-xs sm:text-sm text-amber-900">
              <strong>📸 Naya: Video Se Photo</strong> — video ki asli HD quality mein photo, ya ek click mein 9 sabse
              saaf photos.
            </span>
            <span className="shrink-0 rounded-xl bg-amber-500 px-3 py-2 text-xs font-bold text-white">Kholiye →</span>
          </a>
        )}

        {config.guide && config.guide.length > 0 && (
          <section className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-sm space-y-3">
            <h2 className="text-lg sm:text-2xl font-extrabold text-zinc-900">
              {config.name} – पूरी जानकारी
            </h2>
            {config.guide.map((para) => (
              <p key={para} className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                {para}
              </p>
            ))}
          </section>
        )}

        <RelatedTools currentSlug={config.slug} relatedSlugs={config.relatedTools} />

        {relatedHindiGuides.length > 0 && (
          <section className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-sm space-y-3">
            <h2 className="text-lg sm:text-2xl font-extrabold text-zinc-900">और हिंदी गाइड</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {relatedHindiGuides.map((g) => (
                <li key={g.slug}>
                  <a
                    href={`/hi/${g.slug}/`}
                    className="text-xs sm:text-sm text-indigo-700 hover:text-indigo-900 hover:underline"
                  >
                    {g.name}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <FaqAccordion faqs={config.faqs} locale="hi" />
      </main>

      <Footer />
    </div>
  );
}
