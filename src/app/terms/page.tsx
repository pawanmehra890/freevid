import React from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Terms & Conditions | FreeVid",
  description:
    "Terms and Conditions governing your access and use of FreeVid video downloader and web services.",
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-1 max-w-4xl mx-auto w-full py-10 sm:py-12 px-4 space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">Terms &amp; Conditions</h1>
          <p className="text-xs text-zinc-600">Last Updated: November 27, 2026</p>
        </div>

        <div className="glass-panel rounded-3xl p-5 sm:p-8 space-y-5 border border-zinc-200 text-xs sm:text-sm text-zinc-700 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">1. Acceptance of Terms</h2>
            <p>
              By accessing and using FreeVid (freevid.in), you accept and agree to be bound by these Terms &amp; Conditions and our{" "}
              <a href="/privacy-policy/" className="text-emerald-600 underline">
                Privacy Policy
              </a>
              . If you do not agree with any part of these terms, please discontinue using the website.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">2. Permitted Use &amp; User Responsibility</h2>
            <p>
              FreeVid is a technical utility for saving publicly accessible media for personal, offline, or fair-use purposes. You are solely responsible for ensuring that your use of any downloaded media complies with applicable copyright laws and the terms of the source platform. You agree not to use FreeVid for commercial redistribution of copyrighted material without permission from the rights holder.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">3. Intellectual Property &amp; DMCA</h2>
            <p>
              FreeVid does not host, store, or claim ownership over any third-party videos or audio accessed through user-submitted URLs. All trademarks, logos, and media belong to their respective owners. If you are a copyright owner and believe content is being misused, please review our{" "}
              <a href="/copyright/" className="text-emerald-600 underline">
                Copyright / DMCA Policy
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">4. Advertising &amp; Third-Party Links</h2>
            <p>
              FreeVid may display advertisements served by third-party networks such as Google AdSense and include links to external websites. We are not responsible for the content, privacy practices, or accuracy of any third-party sites or advertisements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">5. Acceptable Conduct</h2>
            <p>
              You agree not to abuse, overload, scrape, or attempt to disrupt FreeVid&apos;s servers or APIs using automated bots or malicious scripts. We reserve the right to restrict or block access to any user or IP address that violates these terms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">6. Disclaimer of Warranties &amp; Limitation of Liability</h2>
            <p>
              FreeVid is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without any warranties, express or implied. In no event shall FreeVid or its operators be liable for any indirect, incidental, or consequential damages arising from your use of the service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">7. Changes to Terms</h2>
            <p>
              We may revise these Terms &amp; Conditions at any time without prior notice. Continued use of FreeVid after updates constitutes your acceptance of the revised terms. For inquiries, contact{" "}
              <a href="mailto:mehrapawan070@gmail.com" className="text-emerald-600 underline">
                mehrapawan070@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
