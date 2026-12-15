import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FreeVid - Fast HD Video & MP3 Downloader",
    short_name: "FreeVid",
    description:
      "Download HD 1080p MP4 videos and 320kbps MP3 audio free from YouTube, Shorts, Instagram Reels, TikTok, Facebook, Twitter, and Spotify.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#4f46e5",
    icons: [
      {
        src: "/icon",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/app-icon-512/",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/app-icon-512/",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    share_target: {
      action: "/share/",
      method: "get",
      params: {
        title: "title",
        text: "text",
        url: "url",
      } as unknown as NonNullable<MetadataRoute.Manifest["share_target"]>["params"],
    },
  };
}
