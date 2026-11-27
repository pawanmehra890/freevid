import { MetadataRoute } from "next";
import { TOOL_ROUTES } from "@/config/routes";

const EXCLUDED_SLUGS = new Set([
  "video-compressor",
  "video-converter",
  "video-trimmer",
  "video-to-gif",
  "extract-audio-from-video",
  "thumbnail-tools",
  "video-tools",
]);

const HIGH_PRIORITY_SLUGS = new Set([
  "youtube-downloader",
  "youtube-shorts-downloader",
  "spotify-downloader",
  "instagram-reels-downloader",
  "instagram-downloader",
  "tiktok-downloader",
  "pinterest-video-tools",
  "facebook-video-tools",
  "x-video-tools",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.freevid.in";
  const lastModified = "2026-11-27T00:00:00.000Z";

  const toolEntries: MetadataRoute.Sitemap = Object.keys(TOOL_ROUTES)
    .filter((slug) => !EXCLUDED_SLUGS.has(slug))
    .map((slug) => ({
      url: `${baseUrl}/${slug}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: HIGH_PRIORITY_SLUGS.has(slug) ? 0.9 : 0.7,
    }));

  const staticEntries: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/about/`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/privacy-policy/`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/terms/`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/copyright/`, lastModified, changeFrequency: "monthly", priority: 0.5 },
  ];

  return [...staticEntries, ...toolEntries];
}
