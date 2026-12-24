import { NavigationMenu } from "@/types";

export const NAVIGATION_MENUS: NavigationMenu[] = [
  {
    title: "YouTube",
    platformId: "youtube",
    items: [
      { label: "YouTube Downloader", href: "/youtube-downloader/", badge: "HD" },
      { label: "YouTube Shorts Downloader", href: "/youtube-shorts-downloader/", badge: "Shorts" },
      { label: "YouTube to MP3", href: "/youtube-to-mp3/", badge: "Audio" },
    ],
  },
  {
    title: "Instagram",
    platformId: "instagram",
    items: [
      { label: "Instagram Downloader", href: "/instagram-downloader/" },
      { label: "Instagram Reels Downloader", href: "/instagram-reels-downloader/", badge: "Popular" },
    ],
  },
  {
    title: "TikTok",
    platformId: "tiktok",
    items: [
      { label: "TikTok Downloader", href: "/tiktok-downloader/", badge: "Trending" },
      { label: "TikTok to MP3", href: "/tiktok-to-mp3/", badge: "Audio" },
    ],
  },
  {
    title: "Pinterest",
    platformId: "pinterest",
    items: [
      { label: "Pinterest Video Downloader", href: "/pinterest-video-tools/", badge: "HD" },
    ],
  },
];

export const DIRECT_PLATFORM_LINKS = [
  { label: "Spotify", href: "/spotify-downloader/" },
  { label: "Facebook", href: "/facebook-video-tools/" },
  { label: "Twitter", href: "/x-video-tools/" },
  { label: "Threads", href: "/threads-video-tools/" },
  { label: "Dailymotion", href: "/dailymotion-video-tools/" },
  { label: "Ringtone Maker", href: "/ringtone-maker/" },
  { label: "Video Se Photo", href: "/video-se-photo/" },
  { label: "Reel Notes", href: "/reel-notes/" },
  { label: "🎄 Badhai Post", href: "/badhai-post/" },
];

export const FOOTER_LINKS = {
  tools: [
    { label: "YouTube Downloader", href: "/youtube-downloader/" },
    { label: "YouTube Shorts Downloader", href: "/youtube-shorts-downloader/" },
    { label: "Spotify MP3 Downloader", href: "/spotify-downloader/" },
    { label: "Instagram Reels Downloader", href: "/instagram-reels-downloader/" },
    { label: "TikTok Downloader", href: "/tiktok-downloader/" },
    { label: "Pinterest Downloader", href: "/pinterest-video-tools/" },
    { label: "Ringtone Maker", href: "/ringtone-maker/" },
    { label: "Video Se Photo", href: "/video-se-photo/" },
    { label: "Reel Notes (Recipe, Tips)", href: "/reel-notes/" },
    { label: "Christmas & New Year Post Maker", href: "/badhai-post/" },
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
