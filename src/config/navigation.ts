import { NavigationMenu } from "@/types";

export const NAVIGATION_MENUS: NavigationMenu[] = [
  {
    title: "YouTube",
    platformId: "youtube",
    items: [
      { label: "YouTube Downloader", href: "/youtube-downloader/", badge: "HD" },
      { label: "YouTube Shorts Downloader", href: "/youtube-shorts-downloader/", badge: "Shorts" },
      { label: "YouTube Video Downloader", href: "/youtube-video-downloader/" },
      { label: "YouTube to MP4", href: "/youtube-to-mp4/" },
      { label: "YouTube to MP3", href: "/youtube-to-mp3/", badge: "Audio" },
      { label: "YouTube Audio Downloader", href: "/youtube-audio-downloader/" },
    ],
  },
  {
    title: "Instagram",
    platformId: "instagram",
    items: [
      { label: "Instagram Downloader", href: "/instagram-downloader/" },
      { label: "Instagram Reels Downloader", href: "/instagram-reels-downloader/", badge: "Popular" },
      { label: "Instagram Video Downloader", href: "/instagram-video-downloader/" },
      { label: "Instagram Story Downloader", href: "/instagram-story-downloader/" },
    ],
  },
  {
    title: "TikTok",
    platformId: "tiktok",
    items: [
      { label: "TikTok Downloader", href: "/tiktok-downloader/", badge: "Trending" },
      { label: "TikTok to MP3", href: "/tiktok-to-mp3/", badge: "Audio" },
      { label: "TikTok Story Downloader", href: "/tiktok-story-downloader/" },
    ],
  },
  {
    title: "Pinterest",
    platformId: "pinterest",
    items: [
      { label: "Pinterest Video Downloader", href: "/pinterest-video-tools/", badge: "HD" },
      { label: "Pinterest GIF Downloader", href: "/pinterest-gif-tools/" },
    ],
  },
];

export const DIRECT_PLATFORM_LINKS = [
  { label: "Spotify", href: "/spotify-downloader/" },
  { label: "Facebook", href: "/facebook-video-tools/" },
  { label: "Twitter", href: "/x-video-tools/" },
  { label: "Threads", href: "/threads-video-tools/" },
  { label: "Dailymotion", href: "/dailymotion-video-tools/" },
];

export const FOOTER_LINKS = {
  tools: [
    { label: "YouTube Downloader", href: "/youtube-downloader/" },
    { label: "YouTube Shorts Downloader", href: "/youtube-shorts-downloader/" },
    { label: "Spotify MP3 Downloader", href: "/spotify-downloader/" },
    { label: "Instagram Reels Downloader", href: "/instagram-reels-downloader/" },
    { label: "TikTok Downloader", href: "/tiktok-downloader/" },
    { label: "Pinterest Downloader", href: "/pinterest-video-tools/" },
  ],
  platforms: [
    { label: "Spotify MP3 Downloader", href: "/spotify-downloader/" },
    { label: "Facebook Downloader", href: "/facebook-video-tools/" },
    { label: "Twitter Video Downloader", href: "/x-video-tools/" },
    { label: "Threads Downloader", href: "/threads-video-tools/" },
    { label: "Dailymotion Downloader", href: "/dailymotion-video-tools/" },
    { label: "YouTube to MP3", href: "/youtube-to-mp3/" },
  ],
  trust: [
    { label: "About Us", href: "/about/" },
    { label: "Contact Us", href: "/contact/" },
    { label: "Privacy Policy", href: "/privacy-policy/" },
    { label: "Terms & Conditions", href: "/terms/" },
    { label: "Copyright / DMCA", href: "/copyright/" },
  ],
};
