import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import SharedNotesClient from "@/components/tools/SharedNotesClient";

export const metadata: Metadata = {
  title: "Reel Ke Notes – Kisi Ne Aapke Saath Share Kiye | FreeVid",
  description: "Kisi ne aapke saath Reel ke notes share kiye hain: recipe, workout ya tips, saaf list mein. Apni Reel ke notes bhi free banaiye.",
  alternates: { canonical: "/n/" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Reel ke notes aapke liye 📝",
    description: "Recipe, workout ya tips, saaf list mein. FreeVid Reel Notes se bane.",
    url: "/n/",
    type: "website",
    siteName: "FreeVid",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FreeVid Reel Notes" }],
  },
};

export default function SharedNotesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-1 py-6 sm:py-10 px-2 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full space-y-6">
        <SharedNotesClient />
      </main>
      <Footer />
    </div>
  );
}
