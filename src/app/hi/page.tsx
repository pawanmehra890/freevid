import type { Metadata } from "next";
import HomeClient from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: "FreeVid Hindi - YouTube Video, Shorts & Instagram Reels Download Karein",
  description:
    "YouTube video, YouTube Shorts, Instagram Reels, Facebook Reels aur Spotify MP3 bina kisi app ke 1080p HD mein free download karein.",
  keywords: [
    "instagram reels download kaise kare",
    "youtube video download online free",
    "youtube shorts download hindi",
    "facebook reels video download in gallery",
    "youtube to mp3 converter 320 kbps",
    "FreeVid",
  ],
  alternates: {
    canonical: "/hi/",
    languages: {
      en: "/",
      hi: "/hi/",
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
