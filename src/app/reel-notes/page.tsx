import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import FaqAccordion from "@/components/content/FaqAccordion";
import ReelNotesClient from "@/components/tools/ReelNotesClient";

const TITLE = "Reel Ko Notes Banaiye – Recipe, Workout, Tips Save Karein | FreeVid";
const DESCRIPTION =
  "Reel ka link daaliye aur recipe, workout ya tips saaf list mein paaiye. Recipe 2× ya 4× karein, shopping list WhatsApp par bhejein, caption copy karein. Free.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/reel-notes/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/reel-notes/",
    type: "website",
    siteName: "FreeVid",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FreeVid Reel Notes" }],
  },
};

const FAQS = [
  {
    question: "Reel Notes kaise kaam karta hai?",
    answer:
      "Aap Reel ka link daalte hain, FreeVid us Reel ka caption padhta hai aur usme se recipe ki saamagri aur steps, workout ki exercise list ya tips ke points alag karke saaf list bana deta hai.",
  },
  {
    question: "Recipe zyada logon ke liye kaise banayein?",
    answer:
      "Recipe Reel ke notes mein '½×, 2×, 3×, 4×' button dabaiye. Saaman ki quantity apne aap badal jaati hai — jaise 300g paneer 2× par 600g. Ande ya aloo jaisi ginti wali cheezein poori sankhya mein rehti hain. Namak aur masale swaad anusaar adjust kijiye.",
  },
  {
    question: "Shopping list WhatsApp par kaise bhejein?",
    answer:
      "Jo saaman ghar mein hai us par tick lagaiye, phir 'Bacha saaman WhatsApp karein' dabaiye — sirf bacha hua saaman list ban kar WhatsApp par chala jaata hai.",
  },
  {
    question: "Kya Instagram Reel ka caption copy ho sakta hai?",
    answer:
      "Haan. Notes ke neeche 'Poora caption copy karein' dabaiye — Reel ka poora caption, hashtags samet, copy ho jaata hai.",
  },
  {
    question: "Notes family ya dosto ko link se kaise bhejein?",
    answer:
      "Notes ke neeche '🔗 Notes ka link bhejiye' dabaiye. Ek chhota link banta hai jise WhatsApp group mein bhej sakte hain. Jo bhi link kholega use saaf notes dikhenge, wo saaman tick kar sakta hai aur bacha saaman apni list mein bhej sakta hai. Notes link ke andar hi rehte hain, kisi server par save nahi hote.",
  },
  {
    question: "Meri saved notes kahan rehti hain?",
    answer:
      "Aapke isi phone ke browser mein. Ye kisi server par nahi jaati, isliye browser ka data clear karne par hat sakti hain. Zaroori notes WhatsApp par khud ko bhej dijiye ya .txt download kar lijiye.",
  },
  {
    question: "Kuch Reels ke notes kyun nahi bante?",
    answer:
      "Agar Reel ke caption mein sirf hashtags hain aur jaankari sirf bol kar di gayi hai, toh \"🎙️ Reel ki awaaz se notes banaiye\" button dabaiye. FreeVid Reel ko sunkar bola gaya text notes mein likh deta hai (Hindi, English, Hinglish). Abhi 4 minute tak ki Reels aur Shorts chalti hain. Private account ki Reels nahi khulti.",
  },
  {
    question: "Kya YouTube Shorts aur videos ke notes bhi bante hain?",
    answer:
      "Haan, video ke description se. YouTube video mein bola gaya poora text chahiye toh hamara YouTube Transcript tool use kijiye.",
  },
];

const appSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FreeVid Reel Notes",
  operatingSystem: "All",
  applicationCategory: "UtilitiesApplication",
  inLanguage: "hi",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description: DESCRIPTION,
  url: "https://www.freevid.in/reel-notes/",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function ReelNotesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <main className="flex-1 py-6 sm:py-10 px-2 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full space-y-8 sm:space-y-10">
        <header className="space-y-3 text-center">
          <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            Naya • Free • Bina Login
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-900">
            Reel Ko Notes Banaiye – Recipe, Workout Aur Tips Ek Click Mein
          </h1>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-zinc-600">
            Reel save karke bhool jaate hain? Link paste kijiye — recipe ki saamagri aur steps, workout ki list ya tips
            ke points saaf-saaf mil jayenge. Recipe ko 2× ya 4× logon ke liye badaliye, tick karke shopping list
            banaiye, WhatsApp par bhejiye ya Meri Notes mein rakhiye.
          </p>
        </header>

        <ReelNotesClient />

        <section className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-sm space-y-3 text-xs sm:text-sm text-zinc-700 leading-relaxed">
          <h2 className="text-lg sm:text-2xl font-extrabold text-zinc-900">Reel Notes kis kaam aata hai?</h2>
          <p>
            <strong>Recipe Reels:</strong> saamagri ki list alag aati hai jise tick karke bazaar ki shopping list bana
            sakte hain, aur banane ki vidhi number ke saath. <strong>Workout Reels:</strong> exercise, reps aur sets ki
            saaf list, jise gym mein phone par dekh sakte hain. <strong>Tips aur gyaan wali Reels:</strong> paise
            bachane, padhai ya career tips ke points, jo baad mein dhoondhne nahi padte.
          </p>
          <p>
            Instagram ka &apos;Save&apos; button Reel ko sirf app ke andar rakhta hai, aur 50 saved Reels mein se wo ek recipe
            dhoondhna mushkil hota hai. Reel Notes aapko likhi hui, copy hone wali list deta hai. Video bhi chahiye toh{" "}
            <a href="/instagram-reels-downloader/" className="font-semibold text-indigo-700 hover:underline">
              Reel download
            </a>{" "}
            kar sakte hain, aur gaana chahiye toh{" "}
            <a href="/ringtone-maker/" className="font-semibold text-indigo-700 hover:underline">
              Ringtone Maker
            </a>{" "}
            se ringtone bana sakte hain.
          </p>
          <h3 className="pt-2 text-base font-bold text-zinc-900">Kaise use karein</h3>
          <p>
            Instagram mein Reel par Share (paper-plane) → Copy link dabaiye, upar paste kijiye aur &apos;Notes banaiye&apos;
            dabaiye. Link mein <strong>freevid.in/reel-notes/?url=</strong> ke baad Reel ka link lagakar bhi seedha
            khol sakte hain.
          </p>
        </section>

        <FaqAccordion faqs={FAQS} locale="hi" />
      </main>

      <Footer />
    </div>
  );
}
