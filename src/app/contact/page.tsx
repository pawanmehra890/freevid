import React from "react";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import ContactForm from "@/components/contact/ContactForm";
import { Mail, Clock, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Contact Us | FreeVid",
  description:
    "Contact the FreeVid team for download support, bug reports, business inquiries, or copyright and DMCA requests.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-1 max-w-4xl mx-auto w-full py-10 sm:py-12 px-4 sm:px-6 space-y-8">
        <div className="text-center space-y-2.5">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">
            Get in Touch
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">Contact FreeVid</h1>
          <p className="text-zinc-600 max-w-xl mx-auto text-xs sm:text-sm">
            Have a question, feature request, bug report, or DMCA inquiry? Reach out to our team directly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-panel rounded-2xl p-4 border border-zinc-200 space-y-1.5">
            <Mail className="w-5 h-5 text-emerald-600" />
            <h2 className="font-bold text-zinc-900 text-sm">Direct Email</h2>
            <a
              href="mailto:mehrapawan070@gmail.com"
              className="text-xs text-emerald-700 hover:underline break-all"
            >
              mehrapawan070@gmail.com
            </a>
          </div>
          <div className="glass-panel rounded-2xl p-4 border border-zinc-200 space-y-1.5">
            <Clock className="w-5 h-5 text-emerald-600" />
            <h2 className="font-bold text-zinc-900 text-sm">Response Time</h2>
            <p className="text-xs text-zinc-600">We typically reply within 24–48 business hours.</p>
          </div>
          <div className="glass-panel rounded-2xl p-4 border border-zinc-200 space-y-1.5">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h2 className="font-bold text-zinc-900 text-sm">DMCA &amp; Legal</h2>
            <p className="text-xs text-zinc-600">
              See our{" "}
              <a href="/copyright/" className="text-emerald-700 underline">
                Copyright / DMCA
              </a>{" "}
              page for takedown details.
            </p>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-zinc-200 space-y-4">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-bold text-zinc-900">Send a Message</h2>
            <p className="text-xs text-zinc-600">
              Fill out the form below to open a pre-filled email directly to our support inbox.
            </p>
          </div>
          <ContactForm />
        </div>
      </main>
      <Footer />
    </div>
  );
}
