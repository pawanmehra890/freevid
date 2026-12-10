import type { Metadata } from "next";
import HomeClient from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: "FreeVid తెలుగు - Instagram Reels, YouTube Shorts & Video Downloader",
  description:
    "Instagram Reels, YouTube Shorts, Facebook, Pinterest మరియు Spotify ఆడియోను 1080p HD MP4 & 320kbps MP3లో ఉచితంగా డౌన్‌లోడ్ చేయండి.",
  alternates: {
    canonical: "/te/",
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
    url: "/te/",
    title: "FreeVid తెలుగు - Free HD Video & Reels Downloader",
    description: "Download Instagram Reels, YouTube Shorts & MP3 audio free in Telugu.",
  },
};

export default function TeluguHomePage() {
  return <HomeClient locale="te" />;
}
