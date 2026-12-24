import { MetadataRoute } from "next";
import { TOOL_ROUTES } from "@/config/routes";
import { HINDI_TOOL_SLUGS } from "@/config/hindiRoutes";
import { BLOG_POSTS } from "@/config/blogPosts";

const HIGH_PRIORITY_SLUGS = new Set([
  "youtube-downloader",
  "youtube-shorts-downloader",
  "youtube-1080p-downloader",
  "spotify-downloader",
  "spotify-song-downloader-320kbps",
  "instagram-reels-downloader",
  "instagram-reels-audio-downloader",
  "instagram-downloader",
  "tiktok-downloader",
  "tiktok-without-watermark",
  "pinterest-video-tools",
  "facebook-video-tools",
  "x-video-tools",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.freevid.in";
  const lastModified = "2026-12-16T00:00:00.000Z";

  const toolEntries: MetadataRoute.Sitemap = Object.keys(TOOL_ROUTES).map((slug) => ({
    url: `${baseUrl}/${slug}/`,
    lastModified,
    changeFrequency: "weekly",
    priority: HIGH_PRIORITY_SLUGS.has(slug) ? 0.9 : 0.7,
  }));

  const hindiToolEntries: MetadataRoute.Sitemap = HINDI_TOOL_SLUGS.map((slug) => ({
    url: `${baseUrl}/hi/${slug}/`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const blogEntries: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/blog/`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    ...BLOG_POSTS.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}/`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];

  const staticEntries: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/hi/`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/ta/`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/te/`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/bn/`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/mr/`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/youtube-thumbnail-downloader/`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/youtube-tag-extractor/`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/youtube-transcript/`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/ringtone-maker/`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/video-se-photo/`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/reel-notes/`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/badhai-post/`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/about/`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/contact/`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/privacy-policy/`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/terms/`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/copyright/`, lastModified, changeFrequency: "monthly", priority: 0.5 },
  ];

  return [...staticEntries, ...hindiToolEntries, ...blogEntries, ...toolEntries];
}
