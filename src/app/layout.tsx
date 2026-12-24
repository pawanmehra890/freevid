import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import CookieConsent from "@/components/layout/CookieConsent";
import InstallAppBanner from "@/components/layout/InstallAppBanner";
import { SeasonalBanner, SeasonalSnow } from "@/components/layout/SeasonalTheme";
import { seasonalActive } from "@/config/seasonal";

export const viewport: Viewport = {
  themeColor: "#4f46e5",
};

export const metadata: Metadata = {
  title: "FreeVid - Free Online Video & MP3 Downloader (1080p HD)",
  description:
    "Download HD 1080p MP4 videos and 320kbps MP3 audio free from YouTube, Shorts, Instagram Reels, TikTok, Facebook, Twitter, and Spotify—no app needed.",
  keywords: [
    "FreeVid",
    "freevid.in",
    "free online video downloader",
    "YouTube video downloader 1080p",
    "YouTube Shorts downloader 1080p",
    "YouTube to MP3 320kbps",
    "Instagram Reels downloader with audio",
    "save Instagram video online",
    "TikTok video downloader without watermark",
    "Facebook Reels downloader HD gallery",
    "Spotify MP3 downloader 320kbps",
    "Pinterest video downloader HD",
    "Twitter X video downloader",
    "Threads video downloader",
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
    title: "FreeVid - Fast HD Video & MP3 Downloader",
    description: "Save HD videos, Reels & Spotify MP3s from YouTube, Instagram, TikTok, Pinterest & X.",
    type: "website",
    siteName: "FreeVid",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FreeVid" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FreeVid - Fast HD Video & MP3 Downloader",
    description: "Save HD videos, Reels & Spotify MP3s from YouTube, Instagram, TikTok, Pinterest & X.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en">
      <head>
        {/* Monetag site verification */}
        <meta name="monetag" content="c05a5a5410056796b89bea3e03b2a4ac" />
        {/* Monetag In-Page Push (zone 12467018) — loads after the page so it never slows the downloader */}
        <Script id="monetag-inpage-push" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='12467018',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
        </Script>
        {gtmId && (
          <Script id="gtm-script" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        )}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-script" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
      </head>
      <body className="min-h-screen flex flex-col justify-between bg-white text-zinc-900 selection:bg-indigo-500 selection:text-white">
        {gtmId && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <SeasonalBanner initial={seasonalActive()} />
        {children}
        <SeasonalSnow />
        <CookieConsent />
        <InstallAppBanner />
      </body>
    </html>
  );
}
