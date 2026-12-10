import type { Metadata } from "next";
import HomeClient from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: "FreeVid Hindi - YouTube Video, Shorts & Instagram Reels Download Karein",
  description:
    "YouTube video, YouTube Shorts, Instagram Reels, Facebook Reels aur Spotify MP3 bina kisi app ke 1080p HD mein free download karein.",
  keywords: [
    "FreeVid Hindi",
    "freevid.in",
    "instagram reels download kaise kare",
    "instagram reels video download with audio",
    "youtube video download online free 1080p",
    "youtube shorts download kaise kare",
    "facebook reels video download in gallery",
    "youtube to mp3 converter 320 kbps",
    "tiktok video download without watermark",
    "spotify song download mp3 free",
  ],
  alternates: {
    canonical: "/hi/",
    languages: {
      en: "/",
      hi: "/hi/",
      ta: "/ta/",
      te: "/te/",
      bn: "/bn/",
      mr: "/mr/",
      "x-default": "/",
    },
  },
  openGraph: {
    url: "/hi/",
    title: "FreeVid Hindi - YouTube Video & Instagram Reels Downloader",
    description:
      "YouTube Shorts, Instagram Reels, Facebook Reels aur MP3 audio 1080p HD mein free download karein.",
  },
};

export default function HindiHomePage() {
  return <HomeClient locale="hi" />;
}
