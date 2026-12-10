import type { Metadata } from "next";
import HomeClient from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: "FreeVid मराठी - Instagram Reels, YouTube Shorts आणि व्हिडिओ डाउनलोडर",
  description:
    "Instagram Reels, YouTube Shorts, Facebook, Pinterest आणि Spotify ऑडिओ 1080p HD MP4 व 320kbps MP3 मध्ये मोफत डाउनलोड करा.",
  alternates: {
    canonical: "/mr/",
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
    url: "/mr/",
    title: "FreeVid मराठी - Free HD Video & Reels Downloader",
    description: "Download Instagram Reels, YouTube Shorts & MP3 audio free in Marathi.",
  },
};

export default function MarathiHomePage() {
  return <HomeClient locale="mr" />;
}
