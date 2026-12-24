import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import FaqAccordion from "@/components/content/FaqAccordion";
import BadhaiPostClient from "@/components/tools/badhai/BadhaiPostClient";

const TITLE = "Christmas & New Year Wishes Post Apne Naam Se – Free | FreeVid";
const DESCRIPTION =
  "Christmas, New Year 2027, Lohri, Sankranti aur birthday ka post apne naam, photo aur logo ke saath banaiye. Photo, GIF, music video aur surprise card. Free, bina login.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/badhai-post/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/badhai-post/",
    type: "website",
    siteName: "FreeVid",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FreeVid Badhai Post" }],
  },
};

const FAQS = [
  {
    question: "Apne naam wala Christmas ya New Year post kaise banayein?",
    answer:
      "Upar mauka chuniye (Christmas, New Year, Lohri, Sankranti, Republic Day ya Birthday), design aur rang chuniye, 'Aapki pehchaan' mein apna ya parivar ka naam likhiye aur Photo, GIF ya Video download kijiye. Share button se seedha WhatsApp par bhi bhej sakte hain.",
  },
  {
    question: "Kya meri photo kisi server par upload hoti hai?",
    answer:
      "Nahi. Photo, logo aur chehre aapke phone ke browser mein hi rehte hain aur post wahin banta hai. Sirf 'AI se background hatayein' dabane par pehli baar ek chhota open-source AI model download hota hai; photo tab bhi aapke phone par hi rehti hai.",
  },
  {
    question: "Status ke liye kaunsa size chunein?",
    answer:
      "WhatsApp ya Instagram Status ke liye 'Story / Status' (9:16) chuniye. Feed post ke liye 'Square post' ya 'Portrait post' sahi hai.",
  },
  {
    question: "Ek saath kai logon ke naam ka post kaise banayein?",
    answer:
      "'Har kisi ke naam ka alag post' wale box mein har line mein ek naam likhiye. Har naam ka alag post download hoga, jaise har rishtedaar ke liye uske naam ki wish.",
  },
  {
    question: "Interactive card kya hai?",
    answer:
      "Ye ek link hai jise kholne par saamne wala tap karke surprise kholta hai: Christmas par gift, New Year par countdown, birthday par cake aur Lohri par aag. Phir music ke saath aapka card chalta hai. Link mein photo aur chehre nahi jaate; unke liye video bhejiye.",
  },
  {
    question: "Kya ye free hai? Watermark aata hai?",
    answer:
      "Haan, poora free hai, login bhi nahi chahiye. Post ke kone mein chhota sa freevid.in likha aata hai.",
  },
];

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FreeVid Badhai Post",
  operatingSystem: "All",
  applicationCategory: "DesignApplication",
  inLanguage: "hi",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  description: DESCRIPTION,
  url: "https://www.freevid.in/badhai-post/",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
};

export default function BadhaiPostPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <main className="flex-1 py-4 sm:py-8 px-2 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-8 sm:space-y-12">
        <BadhaiPostClient />

        <section className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-sm space-y-3 max-w-4xl mx-auto">
          <h2 className="text-lg sm:text-2xl font-extrabold text-zinc-900">Christmas aur New Year ka post apne naam se (3 step)</h2>
          <ol className="list-decimal space-y-1.5 pl-5 text-xs sm:text-sm text-zinc-700 leading-relaxed">
            <li>Mauka chuniye: Christmas, New Year, Lohri, Makar Sankranti, Republic Day ya Birthday.</li>
            <li>Design, rang aur animation (barf, patakhe, confetti) chuniye. Apna naam, phone ya logo aur photo lagaiye.</li>
            <li>Photo, GIF ya music wali Video download kijiye, ya Share dabakar WhatsApp par bhejiye.</li>
          </ol>
          <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
            Dance wale design mein dost ya parivar ke chehre lagaiye aur cartoon dancer music par naachenge. Dost ki
            photo lagane se pehle unse pooch lijiye. Business ke liye apna logo aur number daal kar customers ko wish
            bhejiye.
          </p>
        </section>

        <div className="max-w-4xl mx-auto">
          <FaqAccordion faqs={FAQS} locale="hi" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
