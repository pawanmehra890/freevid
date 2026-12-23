import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import FaqAccordion from "@/components/content/FaqAccordion";
import VideoFrameClient from "@/components/tools/VideoFrameClient";

const TITLE = "Video Se Photo Nikale – HD Photo Free, Bina App | FreeVid";
const DESCRIPTION =
  "Shaadi, birthday ya family video se poori HD quality ki photo nikaaliye. Frame-by-frame chuniye ya 9 sabse saaf photos apne aap. Video upload nahi hoti.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/video-se-photo/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/video-se-photo/",
    type: "website",
    siteName: "FreeVid",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FreeVid Video Se Photo" }],
  },
};

const FAQS = [
  {
    question: "Screenshot aur is tool ki photo mein kya farak hai?",
    answer:
      "Screenshot mein phone ki screen jitni hi quality aati hai, aur upar-neeche time-bar ya buttons bhi aa jaate hain. Yahan photo video ki asli resolution mein banti hai, jaise 1080p video se 1920×1080 ki photo, bina kisi patti ke.",
  },
  {
    question: "Kya meri video kisi server par upload hoti hai?",
    answer:
      "Nahi. Video aapke phone ke browser mein hi chalti hai aur photo wahin banti hai. Isliye family ya shaadi ki private video bhi safe rehti hai, aur internet data bhi kam lagta hai.",
  },
  {
    question: "'Sabse saaf 9 photos' kaise chuni jaati hain?",
    answer:
      "Tool poori video ko 9 hisson mein baant kar har hisse ke aas-paas 3 frame dekhta hai aur jo frame sabse kam dhundhla (blur) ho, wahi chunta hai. Andhere ya kaale frame chhod diye jaate hain.",
  },
  {
    question: "Kaun si video chalegi?",
    answer:
      "Phone se record ki hui MP4 aur MOV video, WhatsApp ki video, aur FreeVid se download ki hui video. Kuch iPhone HEVC videos Android Chrome mein nahi chalti; tab iPhone ke Safari mein hi kholiye.",
  },
  {
    question: "Photo kis format mein milti hai?",
    answer: "JPG mein, high quality par. Gallery mein save kijiye ya seedha WhatsApp par share kijiye.",
  },
];

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FreeVid Video Se Photo",
  operatingSystem: "All",
  applicationCategory: "MultimediaApplication",
  inLanguage: "hi",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description: DESCRIPTION,
  url: "https://www.freevid.in/video-se-photo/",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
};

export default function VideoSePhotoPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <main className="flex-1 py-6 sm:py-10 px-2 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-8 sm:space-y-12">
        <header className="space-y-3 text-center">
          <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
            Naya • Free • Video Upload Nahi Hoti
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-900">Video Se Photo Nikale – Poori HD Quality Mein</h1>
          <p className="mx-auto max-w-2xl text-sm sm:text-base text-zinc-600">
            Shaadi, birthday, bachchon ya safar ki video se wo ek pal photo bana kar rakhiye. Frame-by-frame sahi pal
            chuniye, ya ek button se sabse saaf 9 photos paaiye.
          </p>
        </header>

        <VideoFrameClient />

        <section className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-sm space-y-3">
          <h2 className="text-lg sm:text-2xl font-extrabold text-zinc-900">Video se photo kaise nikale (3 step)</h2>
          <ol className="list-decimal space-y-1.5 pl-5 text-xs sm:text-sm text-zinc-700 leading-relaxed">
            <li>Upar &quot;Video chuniye&quot; dabaiye aur Gallery ya Files se video chuniye.</li>
            <li>Video chala kar ya slider se sahi pal par rukiye. ◀ 1 frame aur 1 frame ▶ se bilkul sahi frame chuniye.</li>
            <li>&quot;📸 Ye photo lijiye&quot; dabaiye, phir photo ko Save ya Share kijiye.</li>
          </ol>
          <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
            Jaldi hai? &quot;✨ Sabse saaf 9 photos apne aap&quot; dabaiye. Tool poori video se 9 alag pal chun kar har jagah
            ka sabse saaf frame nikaal deta hai. Shaadi ya function ki lambi video mein ye sabse kaam aata hai.
          </p>
          <h3 className="pt-2 text-base font-bold text-zinc-900">Photo dhundhli kyun aati hai?</h3>
          <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
            Chalti hui video mein har frame thoda hilta hai. Jab log ya camera ruke hue hon, us pal ka frame sabse saaf
            aata hai. Isliye 1-1 frame aage-peeche karke dekhiye, ya auto wala button use kijiye jo blur naap kar sabse
            saaf frame chunta hai. Video ki resolution jitni zyada (1080p ya 4K), photo utni behtar.
          </p>
          <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
            Kisi YouTube ya Instagram video se photo chahiye? Pehle{" "}
            <a href="/" className="font-semibold text-indigo-700 hover:underline">
              FreeVid
            </a>{" "}
            se video HD mein download kijiye (sirf jis video ka aapko haq ho), phir yahan chun kar photo nikaaliye.
          </p>
        </section>

        <FaqAccordion faqs={FAQS} locale="hi" />
      </main>
      <Footer />
    </div>
  );
}
