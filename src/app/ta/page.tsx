import type { Metadata } from "next";
import HomeClient from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: "FreeVid தமிழ் - Instagram Reels, YouTube Shorts & Video Downloader",
  description:
    "Instagram Reels, YouTube Shorts, Facebook, Pinterest மற்றும் Spotify பாடல்களை 1080p HD MP4 & 320kbps MP3 ஆக இலவசமாக பதிவிறக்கவும்.",
  alternates: {
    canonical: "/ta/",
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
    url: "/ta/",
    title: "FreeVid தமிழ் - Free HD Video & Reels Downloader",
    description: "Download Instagram Reels, YouTube Shorts & MP3 audio free in Tamil.",
  },
};

export default function TamilHomePage() {
  return <HomeClient locale="ta" />;
}
