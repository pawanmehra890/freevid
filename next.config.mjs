/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  trailingSlash: true,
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
};

export default nextConfig;
