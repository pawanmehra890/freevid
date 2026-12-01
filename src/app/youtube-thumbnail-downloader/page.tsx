import type { Metadata } from "next";
import ThumbnailDownloaderClient from "@/components/tools/ThumbnailDownloaderClient";

export const metadata: Metadata = {
  title: "YouTube Thumbnail Downloader - 4K & 1080p HD Free | FreeVid",
  description:
    "Preview and download 4K, 1280×720 Full HD, SD, and HQ thumbnails from any YouTube video or Shorts URL online for free.",
  keywords: [
    "youtube thumbnail downloader",
    "download youtube thumbnail 4k",
    "youtube thumbnail grabber hd",
    "youtube shorts thumbnail download",
    "FreeVid",
  ],
  alternates: {
    canonical: "/youtube-thumbnail-downloader/",
    languages: {
      en: "/youtube-thumbnail-downloader/",
      hi: "/hi/youtube-thumbnail-downloader/",
      "x-default": "/youtube-thumbnail-downloader/",
    },
  },
  openGraph: {
    title: "YouTube Thumbnail Downloader (4K & HD) | FreeVid",
    description:
      "Download full-resolution 1280×720 HD YouTube thumbnails in 1 click—free, fast, and no login required.",
    url: "/youtube-thumbnail-downloader/",
    type: "website",
    siteName: "FreeVid",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FreeVid Thumbnail Downloader" }],
  },
};

export default function YouTubeThumbnailDownloaderPage() {
  return <ThumbnailDownloaderClient locale="en" />;
}
