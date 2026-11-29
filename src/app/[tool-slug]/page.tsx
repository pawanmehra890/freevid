import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import ToolShell from "@/components/tools/ToolShell";
import FaqAccordion from "@/components/content/FaqAccordion";
import RelatedTools from "@/components/content/RelatedTools";
import { TOOL_ROUTES } from "@/config/routes";

interface PageProps {
  params: {
    "tool-slug": string;
  };
}

export async function generateStaticParams() {
  return Object.keys(TOOL_ROUTES).map((slug) => ({
    "tool-slug": slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slug = params["tool-slug"];
  const config = TOOL_ROUTES[slug];

  if (!config) {
    return {
      title: "Tool Not Found | FreeVid",
    };
  }

  const platformLabel =
    config.platform === "general" ? "Downloader" : config.platform.toUpperCase();

  return {
    title: config.metadata.title,
    description: config.metadata.description,
    keywords: [
      config.name,
      ...(config.platform !== "general"
        ? [`${config.platform} video downloader`, `${config.platform} downloader`]
        : ["online video downloader"]),
      "FreeVid",
      "download HD video",
    ],
    alternates: {
      canonical: config.metadata.canonicalPath,
    },
    openGraph: {
      title: config.metadata.title,
      description: config.metadata.description,
      url: config.metadata.canonicalPath,
      type: "website",
      siteName: "FreeVid",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: config.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: config.metadata.title,
      description: config.metadata.description,
      images: ["/opengraph-image"],
    },
  };
}

export default function ToolDetailPage({ params }: PageProps) {
  const slug = params["tool-slug"];
  const config = TOOL_ROUTES[slug];

  if (!config) {
    notFound();
  }

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: config.name,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: config.metadata.description,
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

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.freevid.in/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: config.platform === "general" ? "Downloaders" : config.platform.toUpperCase(),
        item: TOOL_ROUTES[config.platform]
          ? `https://www.freevid.in/${config.platform}/`
          : "https://www.freevid.in/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: config.name,
        item: `https://www.freevid.in${config.metadata.canonicalPath}`,
      },
    ],
  };

  const howToSchema =
    config.instructions && config.instructions.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: `How to use ${config.name}`,
          description: config.metadata.description,
          step: config.instructions.map((stepText, idx) => ({
            "@type": "HowToStep",
            position: idx + 1,
            text: stepText,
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
      {howToSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <main className="flex-1 py-6 sm:py-10 px-2 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8 sm:space-y-12">
        {/* Breadcrumbs */}
        <nav className="text-xs text-zinc-600 flex items-center gap-2 flex-wrap">
          <a href="/" className="hover:text-zinc-900 transition-colors">Home</a>
          <span>/</span>
          <a
            href={TOOL_ROUTES[config.platform] ? `/${config.platform}/` : "/"}
            className="hover:text-zinc-900 transition-colors"
          >
            {config.platform === "general" ? "Downloaders" : config.platform.toUpperCase()}
          </a>
          <span>/</span>
          <span className="text-emerald-700 font-semibold">{config.name}</span>
        </nav>

        {/* Interactive Tool Shell */}
        <ToolShell config={config} />

        {/* Related Tools */}
        <RelatedTools currentSlug={config.slug} relatedSlugs={config.relatedTools} />

        {/* SEO Format Comparison Table & Cross-Platform Guide */}
        <section className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-lg sm:text-xl font-extrabold text-zinc-900">
              {config.name} — Supported Formats &amp; Quality Options
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              Save public videos and audio tracks directly in your browser with zero software installation, no account login, and full compatibility across iPhone (iOS Safari), Android, Windows, and macOS.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-zinc-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-zinc-50 text-zinc-800 font-bold border-b border-zinc-200">
                <tr>
                  <th className="py-3 px-4">Quality / Format</th>
                  <th className="py-3 px-4">Container &amp; Codec</th>
                  <th className="py-3 px-4">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-zinc-700">
                <tr>
                  <td className="py-3 px-4 font-semibold text-zinc-900">1080p Full HD</td>
                  <td className="py-3 px-4">MP4 (H.264 + AAC)</td>
                  <td className="py-3 px-4">Crisp desktop &amp; mobile playback with audio</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-zinc-900">720p HD</td>
                  <td className="py-3 px-4">MP4 (H.264 + AAC)</td>
                  <td className="py-3 px-4">Fast downloads &amp; WhatsApp/social sharing</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-zinc-900">480p SD</td>
                  <td className="py-3 px-4">MP4 (H.264 + AAC)</td>
                  <td className="py-3 px-4">Low data usage &amp; quick previews</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-zinc-900">Audio Only</td>
                  <td className="py-3 px-4">MP3 / M4A (up to 320kbps)</td>
                  <td className="py-3 px-4">Music, podcasts, Reels audio &amp; ringtones</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-zinc-900">HD Cover Thumbnail</td>
                  <td className="py-3 px-4">JPG / PNG</td>
                  <td className="py-3 px-4">Full-resolution video cover artwork</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            {[
              { title: "No App Required", desc: "Runs 100% online in Chrome, Safari, Edge, and Firefox." },
              { title: "Mobile & Desktop", desc: "Works smoothly on iPhone, iPad, Android, Mac, and PC." },
              { title: "Audio Included", desc: "Merges AAC audio cleanly so videos play with sound on iOS & Android." },
              { title: "Quick URL Trick", desc: "Bookmark freevid.in/?url=YOUR_LINK to pre-load any video instantly." },
            ].map((item) => (
              <div key={item.title} className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1">
                <h3 className="text-xs font-extrabold text-zinc-900">{item.title}</h3>
                <p className="text-[11px] text-zinc-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Accordion */}
        <FaqAccordion faqs={config.faqs} />
      </main>

      <Footer />
    </div>
  );
}
