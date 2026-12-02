import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import FaqAccordion from "@/components/content/FaqAccordion";
import { BLOG_POSTS, getBlogPostBySlug } from "@/config/blogPosts";
import { ArrowRight, Calendar, Clock } from "lucide-react";

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug);
  if (!post) {
    return { title: "Article Not Found | FreeVid Blog" };
  }

  return {
    title: `${post.title} | FreeVid`,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}/`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}/`,
      type: "article",
      siteName: "FreeVid",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: post.title }],
    },
  };
}

export default function BlogArticlePage({ params }: PageProps) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) {
    notFound();
  }

  const pageUrl = `https://www.freevid.in/blog/${post.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.description,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        inLanguage: post.lang,
        mainEntityOfPage: pageUrl,
        author: { "@type": "Organization", name: "FreeVid", url: "https://www.freevid.in/" },
        publisher: {
          "@type": "Organization",
          name: "FreeVid",
          logo: { "@type": "ImageObject", url: "https://www.freevid.in/logo.jpeg" },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.freevid.in/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.freevid.in/blog/" },
          { "@type": "ListItem", position: 3, name: post.title, item: pageUrl },
        ],
      },
      ...(post.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: post.faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ]
        : []),
    ],
  };

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <main className="flex-1 py-8 sm:py-12 px-3 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full space-y-8">
        <nav className="text-xs text-zinc-600 flex items-center gap-2 flex-wrap">
          <a href="/" className="hover:text-zinc-900">Home</a>
          <span>/</span>
          <a href="/blog/" className="hover:text-zinc-900">Blog</a>
          <span>/</span>
          <span className="text-indigo-700 font-semibold truncate">{post.category}</span>
        </nav>

        <article className="space-y-6">
          <header className="space-y-3 border-b border-zinc-200 pb-6">
            <div className="flex items-center gap-3 text-xs text-zinc-500">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold">
                {post.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {post.publishedAt}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 leading-tight">
              {post.title}
            </h1>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              {post.description}
            </p>
          </header>

          <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/70 border border-indigo-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-indigo-800 uppercase tracking-wider">
                {post.lang === "hi" ? "फ्री टूल अभी आज़माएं" : "Try the Free Tool"}
              </p>
              <p className="text-sm font-bold text-zinc-900">{post.toolLabel}</p>
            </div>
            <a
              href={post.toolHref}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-500 text-white text-xs font-extrabold shadow-sm hover:opacity-95 shrink-0"
            >
              <span>{post.lang === "hi" ? "टूल खोलें" : "Launch Tool"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="space-y-6">
            {post.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-zinc-900">
                  {sec.heading}
                </h2>
                <p className="text-sm text-zinc-700 leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>
        </article>

        <FaqAccordion faqs={post.faqs} locale={post.lang} />

        <section className="pt-4 border-t border-zinc-200 space-y-3">
          <h2 className="text-base font-extrabold text-zinc-900">
            {post.lang === "hi" ? "अन्य गाइड्स" : "More FreeVid Guides"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {related.map((r) => (
              <a
                key={r.slug}
                href={`/blog/${r.slug}/`}
                className="p-4 rounded-xl border border-zinc-200 hover:border-indigo-300 bg-zinc-50 hover:bg-indigo-50/40 transition-colors space-y-1"
              >
                <p className="text-[10px] font-bold text-indigo-700 uppercase">{r.category}</p>
                <p className="text-xs font-extrabold text-zinc-900 leading-snug">{r.title}</p>
              </a>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
