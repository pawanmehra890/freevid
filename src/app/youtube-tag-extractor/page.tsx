import type { Metadata } from "next";
import YouTubeTagExtractorClient from "@/components/tools/YouTubeTagExtractorClient";

export const metadata: Metadata = {
  title: "YouTube Tag Extractor - Copy Video Tags, Title & Hashtags Free | FreeVid",
  description:
    "Extract hidden SEO tags, #hashtags, title, and description from any public YouTube video or Short in one click—100% free.",
  keywords: [
    "youtube tag extractor",
    "youtube tags finder",
    "extract youtube video tags online",
    "youtube hashtag extractor",
    "FreeVid",
  ],
  alternates: {
    canonical: "/youtube-tag-extractor/",
    languages: {
      en: "/youtube-tag-extractor/",
      hi: "/hi/youtube-tag-extractor/",
      "x-default": "/youtube-tag-extractor/",
    },
  },
  openGraph: {
    title: "YouTube Tag & Hashtag Extractor | FreeVid",
    description:
      "Find and copy SEO tags, #hashtags, and descriptions from any YouTube video or Short.",
    url: "/youtube-tag-extractor/",
    type: "website",
    siteName: "FreeVid",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FreeVid Tag Extractor" }],
  },
};

export default function YouTubeTagExtractorPage() {
  return <YouTubeTagExtractorClient locale="en" />;
}
