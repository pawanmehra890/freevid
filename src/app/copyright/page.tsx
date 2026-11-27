import React from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import { ShieldAlert } from "lucide-react";

export const metadata = {
  title: "Copyright & DMCA Policy | FreeVid",
  description: "FreeVid copyright notice, intellectual property policies, and DMCA takedown procedures.",
  alternates: { canonical: "/copyright/" },
};

export default function CopyrightPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-1 max-w-4xl mx-auto w-full py-10 sm:py-12 px-4 space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">Copyright &amp; DMCA Policy</h1>
          <p className="text-xs text-zinc-600">Updated: November 28, 2026</p>
        </div>

        <div className="glass-panel rounded-3xl p-5 sm:p-8 space-y-5 text-xs sm:text-sm text-zinc-700 leading-relaxed">
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-zinc-900 text-sm">Respect for Creator Rights</h2>
              <p className="text-xs text-zinc-700 mt-1">
                FreeVid respects intellectual property rights. We do not host, store, archive, or index copyrighted third-party videos on our servers.
              </p>
            </div>
          </div>

          <h2 className="text-base sm:text-lg font-bold text-zinc-900">DMCA Inquiries</h2>
          <p>
            If you are a copyright owner or authorized representative and believe any link or material on FreeVid infringes your copyright, please send a DMCA notice with complete details to:
          </p>
          <div className="p-3 rounded-xl bg-zinc-100 border border-zinc-200 text-xs font-mono text-emerald-700">
            Email: mehrapawan070@gmail.com
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
