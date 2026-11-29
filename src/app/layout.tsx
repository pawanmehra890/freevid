import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import CookieConsent from "@/components/layout/CookieConsent";

export const metadata: Metadata = {
  title: "FreeVid - Free Online Video & Audio Downloader (1080p MP4 & MP3)",
  description:
    "Download HD 1080p MP4 videos and 320kbps MP3 audio online for free from YouTube, YouTube Shorts, Instagram Reels, TikTok (no watermark), Facebook Reels, Spotify, Pinterest, and X.",
  keywords: [
    "FreeVid",
    "free online video downloader",
    "YouTube Shorts downloader 1080p",
    "YouTube to MP3 320kbps",
    "Instagram Reels downloader with audio",
    "TikTok video downloader without watermark",
    "Facebook Reels downloader HD",
    "Spotify MP3 downloader 320kbps",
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
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en">
      <head>
        <meta name="google-adsense-account" content="ca-pub-4772456800814466" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2310B981'><path d='M4 5.5v13l7.5-6.5L4 5.5zm16 0l-7.5 6.5 7.5 6.5v-13z'/></svg>" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4772456800814466"
          crossOrigin="anonymous"
        />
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
      <body className="min-h-screen flex flex-col justify-between bg-white text-zinc-900 selection:bg-emerald-500 selection:text-white">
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
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
