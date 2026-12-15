import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import FaqAccordion from "@/components/content/FaqAccordion";
import RingtoneMakerClient from "@/components/tools/RingtoneMakerClient";

const TITLE = "Ringtone Maker – Gaane Se Ringtone Banaye Online Free | FreeVid";
const DESCRIPTION =
  "Kisi bhi gaane ya Reel audio se 30 second ki ringtone phone par hi banaiye. Hissa chuniye, sunkar dekhiye, download kijiye. Bina app, file upload nahi hoti.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/ringtone-maker/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/ringtone-maker/",
    type: "website",
    siteName: "FreeVid",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FreeVid Ringtone Maker" }],
  },
};

const FAQS = [
  {
    question: "Kya mera gaana kisi server par upload hota hai?",
    answer:
      "Nahi. Ringtone aapke phone ke browser mein hi banti hai. Gaana kahin upload nahi hota, isliye ye tez aur private hai.",
  },
  {
    question: "Ringtone kis format mein milti hai?",
    answer:
      "WAV format mein. Android ise seedha ringtone bana leta hai, aur iPhone par GarageBand ise import kar leta hai.",
  },
  {
    question: "Reel ya YouTube video ke gaane se ringtone kaise banayein?",
    answer:
      "Pehle FreeVid par us video ka link paste karke Audio Only (MP3) download kijiye, phir wahi MP3 yahan chun kar ringtone banaiye.",
  },
  {
    question: "Ringtone 30 second se lambi kyun nahi ho sakti?",
    answer:
      "iPhone 30 second se lambi ringtone export nahi karta, aur Android par bhi call aane par itna hi bajta hai. Isliye maximum 30 second rakha hai.",
  },
  {
    question: "iPhone par ringtone kaise lagayein?",
    answer:
      "GarageBand kholiye, Audio Recorder → Tracks view → Loop icon → Files se ringtone file chuniye, track mein daaliye, phir My Songs mein project par long-press → Share → Ringtone → Export.",
  },
];

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FreeVid Ringtone Maker",
  operatingSystem: "All",
  applicationCategory: "MultimediaApplication",
  inLanguage: "hi",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description: DESCRIPTION,
  url: "https://www.freevid.in/ringtone-maker/",
};

export default function RingtoneMakerPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />

      <main className="flex-1 py-6 sm:py-10 px-2 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-8 sm:space-y-12">
        <header className="space-y-3 text-center">
          <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            Free • Bina App • Phone Par Hi
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-900">
            Ringtone Maker – Kisi Bhi Gaane Se Ringtone Banaiye
          </h1>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-zinc-600">
            Gaana chuniye, pasand ka 30 second ka hissa select kijiye, sunkar check kijiye aur ringtone download
            kijiye. Sab kuch aapke phone ke browser mein hota hai.
          </p>
        </header>

        <RingtoneMakerClient />

        <section className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-lg sm:text-2xl font-extrabold text-zinc-900">Reel ya YouTube ke gaane se ringtone</h2>
          <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
            Agar gaana kisi Instagram Reel, YouTube video ya Shorts mein hai, toh pehle uska MP3 nikaaliye: link copy
            karke{" "}
            <a href="/" className="font-semibold text-indigo-700 hover:underline">
              FreeVid
            </a>{" "}
            par paste kijiye aur Audio Only chuniye. Phir wahi MP3 upar chun kar ringtone banaiye. Poora tarika{" "}
            <a href="/hi/reel-ka-gaana-kaise-nikale/" className="font-semibold text-indigo-700 hover:underline">
              Reel ka gaana kaise nikale
            </a>{" "}
            aur{" "}
            <a href="/hi/gaane-se-ringtone-kaise-banaye/" className="font-semibold text-indigo-700 hover:underline">
              gaane se ringtone kaise banaye
            </a>{" "}
            guide mein hai.
          </p>
          <h3 className="pt-2 text-base font-bold text-zinc-900">Android par ringtone lagana</h3>
          <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
            Settings → Sound &amp; vibration → Phone ringtone → “+” ya “From files” dabaiye aur Downloads folder se
            ringtone file chuniye. Kisi ek contact ki alag ringtone ke liye Contacts mein us vyakti ko kholiye → Edit
            → Ringtone.
          </p>
          <h3 className="pt-2 text-base font-bold text-zinc-900">iPhone par ringtone lagana</h3>
          <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
            Apple ka free GarageBand app kholiye → Audio Recorder → upar Tracks view → Loop icon → Files tab se
            ringtone file chun kar track mein kheenchiye. Upar-left teer se My Songs mein jaaiye, project par
            long-press → Share → Ringtone → Export, phir “Use sound as… → Standard Ringtone”.
          </p>
        </section>

        <FaqAccordion faqs={FAQS} locale="hi" />
      </main>

      <Footer />
    </div>
  );
}
