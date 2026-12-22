// Old duplicate / thin tool pages, merged into one strong page each (keep in sync with
// TOOL_REDIRECTS in src/config/routes.ts — tests/site.test.mjs checks this).
const mergedToolRedirects = {
  'youtube': 'youtube-downloader',
  'youtube-video-downloader': 'youtube-downloader',
  'youtube-to-mp4': 'youtube-downloader',
  'youtube-1080p-downloader': 'youtube-downloader',
  'youtube-movies-downloader': 'youtube-downloader',
  'youtube-audio-downloader': 'youtube-to-mp3',
  'youtube-song-downloader': 'youtube-to-mp3',
  'youtube-music-downloader': 'youtube-to-mp3',
  'youtube-to-wav': 'youtube-to-mp3',
  'youtube-shorts-to-mp3': 'youtube-to-mp3',
  'instagram': 'instagram-downloader',
  'instagram-video-downloader': 'instagram-downloader',
  'instagram-photo-downloader': 'instagram-downloader',
  'instagram-story-downloader': 'instagram-downloader',
  'instagram-carousel-downloader': 'instagram-downloader',
  'instagram-profile-downloader': 'instagram-downloader',
  'tiktok': 'tiktok-downloader',
  'tiktok-without-watermark': 'tiktok-downloader',
  'tiktok-story-downloader': 'tiktok-downloader',
  'how-to-download-tiktok-sounds': 'tiktok-to-mp3',
  'facebook-reels-downloader': 'facebook-video-tools',
  'pinterest': 'pinterest-video-tools',
  'pinterest-gif-tools': 'pinterest-video-tools',
  'why-pinterest-download-is-unavailable': 'pinterest-video-tools',
  'pinterest-idea-pin-downloader': 'pinterest-video-tools',
  'threads-video-download-iphone': 'threads-video-tools',
  'x-gif-downloader': 'x-video-tools',
  'spotify-song-downloader-320kbps': 'spotify-downloader',
  'dailymotion-to-mp3': 'dailymotion-video-tools',
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    domains: ['images.unsplash.com', 'assets.aceternity.com'],
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
    serverComponentsExternalPackages: ['ffmpeg-static'],
  },
  async redirects() {
    const removedSlugs = [
      'video-compressor',
      'video-converter',
      'video-trimmer',
      'video-to-gif',
      'extract-audio-from-video',
      'thumbnail-tools',
    ];
    const removed = removedSlugs.flatMap((slug) => [
      { source: `/${slug}`, destination: '/', permanent: true },
      { source: `/${slug}/`, destination: '/', permanent: true },
    ]);
    const merged = Object.entries(mergedToolRedirects).flatMap(([from, to]) => [
      { source: `/${from}`, destination: `/${to}/`, permanent: true },
      { source: `/${from}/`, destination: `/${to}/`, permanent: true },
    ]);
    // Hindi Spotify page removed (protected music); send visitors to Hindi YouTube to MP3.
    const hindiRemoved = [
      { source: '/hi/spotify-downloader', destination: '/hi/youtube-to-mp3/', permanent: true },
      { source: '/hi/spotify-downloader/', destination: '/hi/youtube-to-mp3/', permanent: true },
    ];
    return [...removed, ...merged, ...hindiRemoved];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
