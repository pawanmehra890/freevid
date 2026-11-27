import React from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import { ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | FreeVid",
  description:
    "FreeVid Privacy Policy including Google AdSense, DoubleClick DART cookies, analytics, GDPR, and CCPA user privacy disclosures.",
  alternates: {
    canonical: "/privacy-policy/",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-1 max-w-4xl mx-auto w-full py-10 sm:py-12 px-4 space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">Privacy Policy</h1>
          <p className="text-xs text-zinc-600">Effective Date: November 27, 2026</p>
        </div>

        <div className="glass-panel rounded-3xl p-5 sm:p-8 space-y-5 border border-zinc-200 text-xs sm:text-sm text-zinc-700 leading-relaxed">
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-zinc-900 text-sm">Your Privacy Matters</h2>
              <p className="text-xs text-zinc-700 mt-1">
                At FreeVid (freevid.in), accessible from our website, protecting the privacy of our visitors is one of our top priorities. This Privacy Policy explains what information is collected, how it is used, and your rights under GDPR and CCPA.
              </p>
            </div>
          </div>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">1. Information We Collect</h2>
            <p>
              FreeVid does not require user registration, login credentials, or personal profiles to use our video downloader. When you paste a video URL, it is processed only to fetch metadata and deliver the requested download stream. We do not permanently store downloaded videos or user search histories on our servers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">2. Log Files</h2>
            <p>
              Like most standard websites, FreeVid follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. This data is not linked to any personally identifiable information and is used strictly for analyzing trends, administering the site, and preventing abuse.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">3. Cookies &amp; Web Beacons</h2>
            <p>
              FreeVid may use cookies to store visitor preferences and optimize user experience by customizing web page content based on visitors&apos; browser type or other information. You can choose to disable cookies through your individual browser options.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">4. Google AdSense &amp; DoubleClick DART Cookie</h2>
            <p>
              Google is a third-party vendor on our site. It uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to FreeVid and other sites on the internet.
            </p>
            <p>
              Visitors may decline the use of DART cookies by visiting the Google Ad and Content Network Privacy Policy at{" "}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 underline hover:text-emerald-700"
              >
                https://policies.google.com/technologies/ads
              </a>
              . You can also manage or opt out of personalized advertising at{" "}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-600 underline hover:text-emerald-700"
              >
                https://adssettings.google.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">5. Advertising Partners Privacy Policies</h2>
            <p>
              Third-party ad servers or ad networks use technologies like cookies, JavaScript, or Web Beacons in their respective advertisements and links that appear on FreeVid, which are sent directly to users&apos; browsers. They automatically receive your IP address when this occurs. These technologies are used to measure the effectiveness of their advertising campaigns and/or to personalize the advertising content you see. FreeVid has no access to or control over these cookies used by third-party advertisers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">6. GDPR &amp; CCPA Privacy Rights</h2>
            <p>
              Depending on your region (including the EEA under GDPR and California under CCPA), you have the right to request access to, correction of, or deletion of any personal data we may hold, as well as the right to opt out of personalized advertising. To exercise these rights, please contact us at{" "}
              <a href="mailto:mehrapawan070@gmail.com" className="text-emerald-600 underline">
                mehrapawan070@gmail.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">7. Children&apos;s Information (COPPA)</h2>
            <p>
              FreeVid does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you believe your child provided this kind of information on our website, please contact us immediately and we will promptly remove such information.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base sm:text-lg font-bold text-zinc-900">8. Consent &amp; Contact</h2>
            <p>
              By using our website, you hereby consent to our Privacy Policy and agree to its{" "}
              <a href="/terms/" className="text-emerald-600 underline">
                Terms &amp; Conditions
              </a>
              . For any questions, contact{" "}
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
