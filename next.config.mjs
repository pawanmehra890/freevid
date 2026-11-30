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
    return removedSlugs.flatMap((slug) => [
      { source: `/${slug}`, destination: '/', permanent: true },
      { source: `/${slug}/`, destination: '/', permanent: true },
    ]);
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
