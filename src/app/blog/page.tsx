import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import { BLOG_POSTS } from "@/config/blogPosts";
import { ArrowRight, BookOpen, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "FreeVid Blog - Video & Audio Downloader Guides (English & Hindi)",
  description:
    "Step-by-step guides on downloading 1080p HD videos, Instagram Reels with audio, 4K YouTube thumbnails, and 320kbps MP3s safely in your browser.",
  alternates: {
    canonical: "/blog/",
  },
  openGraph: {
    title: "FreeVid Blog - Video & Audio Downloader Guides",
    description:
      "Learn how to save Instagram Reels with sound, 4K YouTube thumbnails, and 320kbps MP3s without installing any app.",
    url: "/blog/",
    type: "website",
    siteName: "FreeVid",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FreeVid Blog" }],
  },
};

export default function BlogIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "FreeVid Blog",
    url: "https://www.freevid.in/blog/",
    description:
      "Tutorials and how-to guides for downloading HD videos, Reels, thumbnails, and MP3 audio.",
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <main className="flex-1 py-8 sm:py-12 px-3 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8">
        <div className="text-center space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
            <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
            <span>FreeVid Guides &amp; Tutorials</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
            Video, Reels &amp; MP3 Download Guides
          </h1>
          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-zinc-600">
            Practical, step-by-step tutorials for iPhone, Android, Windows, and Mac—in both English and Hindi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {BLOG_POSTS.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}/`}
              className="group rounded-2xl border border-zinc-200 hover:border-indigo-300 bg-white p-5 sm:p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {post.category}
                  </span>
                  <span className="text-zinc-500 flex items-center gap-1 font-medium">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-extrabold text-zinc-900 group-hover:text-indigo-700 transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {post.description}
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 pt-1">
                <span>{post.lang === "hi" ? "पूरी गाइड पढ़ें" : "Read Guide"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
