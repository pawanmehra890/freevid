import type { Metadata } from "next";
import HomeClient from "@/components/home/HomeClient";

export const metadata: Metadata = {
  title: "FreeVid বাংলা - Instagram Reels, YouTube Shorts ও ভিডিও ডাউনলোডার",
  description:
    "Instagram Reels, YouTube Shorts, Facebook, Pinterest ও Spotify অডিও 1080p HD MP4 ও 320kbps MP3 ফরম্যাটে ফ্রিতে ডাউনলোড করুন।",
  alternates: {
    canonical: "/bn/",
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
    url: "/bn/",
    title: "FreeVid বাংলা - Free HD Video & Reels Downloader",
    description: "Download Instagram Reels, YouTube Shorts & MP3 audio free in Bengali.",
  },
};

export default function BengaliHomePage() {
  return <HomeClient locale="bn" />;
}
