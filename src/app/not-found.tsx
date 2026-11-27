import React from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900">
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl bg-white border border-emerald-200 p-6 text-center space-y-4">
          <h1 className="text-2xl font-extrabold text-zinc-900">Page Not Found</h1>
          <p className="text-xs text-zinc-600">
            The page you are looking for does not exist.
          </p>
          <a
            href="/"
            className="inline-block px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold transition-colors"
          >
            Back to FreeVid
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
