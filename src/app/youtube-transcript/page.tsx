import type { Metadata } from "next";
import YouTubeTranscriptClient from "@/components/tools/YouTubeTranscriptClient";

export const metadata: Metadata = {
  title: "YouTube Transcript Downloader - Video to Text & SRT Free | FreeVid",
  description:
    "Extract full timestamped transcripts from any YouTube video or Short. Copy text or download .TXT and .SRT subtitles in 1 click—100% free.",
  keywords: [
    "youtube transcript generator",
    "youtube transcript downloader",
    "youtube video to text",
    "download youtube subtitles srt",
    "FreeVid",
  ],
  alternates: {
    canonical: "/youtube-transcript/",
    languages: {
      en: "/youtube-transcript/",
      hi: "/hi/youtube-transcript/",
      "x-default": "/youtube-transcript/",
    },
  },
  openGraph: {
    title: "YouTube Transcript & Subtitle Downloader | FreeVid",
    description:
      "Copy full YouTube video scripts or download .TXT and .SRT subtitles in 1 click.",
    url: "/youtube-transcript/",
    type: "website",
    siteName: "FreeVid",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FreeVid YouTube Transcript Downloader" }],
  },
};

export default function YouTubeTranscriptPage() {
  return <YouTubeTranscriptClient locale="en" />;
}
