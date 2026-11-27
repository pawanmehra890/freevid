import type { Metadata } from "next";
import "./globals.css";
import CookieConsent from "@/components/layout/CookieConsent";

export const metadata: Metadata = {
  title: "FreeVid - Fast HD Video Downloader & Media Studio",
  description:
    "Download HD videos and MP3 audio from YouTube, YouTube Shorts, Spotify, Instagram Reels, TikTok, Facebook, Pinterest, and X.",
  keywords: [
    "FreeVid",
    "video downloader",
    "YouTube Shorts downloader",
    "Spotify MP3 downloader",
    "Instagram Reels downloader",
    "TikTok video downloader",
    "Pinterest video downloader",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  metadataBase: new URL("https://www.freevid.in"),
  openGraph: {
    title: "FreeVid - Fast HD Video Downloader & Media Studio",
    description: "Save HD videos, Reels & Spotify MP3s from YouTube, Instagram, TikTok, Pinterest & X.",
    type: "website",
    siteName: "FreeVid",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FreeVid" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FreeVid - Fast HD Video Downloader & Media Studio",
    description: "Save HD videos, Reels & Spotify MP3s from YouTube, Instagram, TikTok, Pinterest & X.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2310B981'><path d='M4 5.5v13l7.5-6.5L4 5.5zm16 0l-7.5 6.5 7.5 6.5v-13z'/></svg>" />
      </head>
      <body className="min-h-screen flex flex-col justify-between bg-white text-zinc-900 selection:bg-emerald-500 selection:text-white">
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
