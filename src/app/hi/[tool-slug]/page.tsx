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

        <FaqAccordion faqs={config.faqs} locale="hi" />
      </main>

      <Footer />
    </div>
  );
}
