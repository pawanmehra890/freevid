import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import ToolShell from "@/components/tools/ToolShell";
import FaqAccordion from "@/components/content/FaqAccordion";
import RelatedTools from "@/components/content/RelatedTools";
import SeoPlatformGuide from "@/components/content/SeoPlatformGuide";
import { TOOL_ROUTES } from "@/config/routes";
import { HINDI_TOOL_ROUTES } from "@/config/hindiRoutes";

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
      ...(HINDI_TOOL_ROUTES[slug]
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
          <span className="text-indigo-700 font-semibold">{config.name}</span>
        </nav>

        {/* Interactive Tool Shell */}
        <ToolShell config={config} />

        {/* Related Tools */}
        <RelatedTools currentSlug={config.slug} relatedSlugs={config.relatedTools} />

        {/* Rich Platform SEO Guide & Format Table */}
        <SeoPlatformGuide config={config} />

        {/* FAQ Accordion */}
        <FaqAccordion faqs={config.faqs} />
      </main>

      <Footer />
    </div>
  );
}
