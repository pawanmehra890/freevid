import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import FaqAccordion from "@/components/content/FaqAccordion";
import BadhaiPostClient from "@/components/tools/badhai/BadhaiPostClient";

const URL_PATH = "/badhai-post/";
const TITLE = "New Year 2027 & Christmas Wishes With Name and Photo – Free";
const DESCRIPTION =
  "Christmas aur Happy New Year 2027 wishes apne naam aur photo ke saath banaiye. Photo, GIF, music video aur WhatsApp status. Lohri, birthday bhi. Free, no login.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "christmas wishes with name and photo",
    "merry christmas images with name editor online free",
    "new year wishes with name and photo",
    "happy new year 2027 wishes with name",
    "new year wishes with name edit online free",
    "happy new year 2027 wishes in hindi",
    "new year greeting card maker online free",
    "new year post maker online free",
    "christmas greeting card maker online",
    "new year status video with name",
    "happy new year 2027 gif",
    "lohri wishes with name and photo",
    "happy birthday images with name edit and song",
    "new year wishes for business clients",
    "festival poster maker online free",
    "naye saal ki shubhkamnaye",
  ],
  alternates: { canonical: URL_PATH },
  openGraph: {
    title: "Apne Naam Ka Christmas & New Year 2027 Wish Banaiye – Free",
    description: "Naam, photo aur logo ke saath wish post, GIF, music video aur surprise card. WhatsApp par seedha bhejiye.",
    url: URL_PATH,
    type: "website",
    siteName: "FreeVid",
    locale: "en_IN",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FreeVid Badhai Post – wishes with name" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Christmas & New Year 2027 Wishes With Name – Free",
    description: "Naam aur photo ke saath wish post, GIF aur music video. Bina login.",
  },
};

const FAQS = [
  {
    question: "Christmas wishes apne naam aur photo ke saath kaise banayein?",
    answer:
      "Upar 'Christmas' chuniye, design aur rang chuniye. 'Aapki pehchaan' mein apna ya parivar ka naam likhiye aur 'Photo lagayein' se apni photo daaliye. Phir Photo, GIF ya Video download kijiye, ya Share dabakar WhatsApp par bhejiye.",
  },
  {
    question: "Happy New Year 2027 ki wish naam ke saath kaise banayein?",
    answer:
      "'New Year' chuniye. Heading aur message pehle se likhe aate hain (Hinglish, हिन्दी ya English). 'Doosra message dikhayein' se naya message chuniye ya apna likhiye, phir naam daal kar download kijiye.",
  },
  {
    question: "WhatsApp status ke liye music wali video kaise banayein?",
    answer:
      "Size mein 'Story / Status' chuniye aur 'Video download' dabaiye. Video mein animation (barf, patakhe, confetti) aur music dono aate hain. GIF mein awaaz nahi hoti.",
  },
  {
    question: "Kya meri photo kisi server par upload hoti hai?",
    answer:
      "Nahi. Photo, logo aur chehre aapke phone ke browser mein hi rehte hain aur post wahin banta hai. Sirf 'AI se background hatayein' dabane par pehli baar ek chhota open-source AI model download hota hai; photo tab bhi aapke phone par hi rehti hai.",
  },
  {
    question: "Ek saath kai logon ke naam ki wish kaise banayein?",
    answer:
      "'Har kisi ke naam ka alag post' wale box mein har line mein ek naam likhiye. Har naam ka alag post download hoga, jaise har rishtedaar ya customer ke liye uske naam ki wish.",
  },
  {
    question: "Business ya dukaan ke customers ko New Year wish kaise bhejein?",
    answer:
      "'Aapki pehchaan' mein dukaan ka naam, phone number ya website likhiye aur 'Logo lagayein' se logo daaliye. Ye post ke neeche patti mein aate hain. Customers ke naam alag-alag likh kar har ek ke liye alag post bana sakte hain.",
  },
  {
    question: "Interactive card kya hai?",
    answer:
      "Ye ek link hai jise kholne par saamne wala tap karke surprise kholta hai: Christmas par gift, New Year par countdown, birthday par cake aur Lohri par aag. Phir music ke saath aapka card chalta hai. Link mein photo aur chehre nahi jaate; unke liye video bhejiye.",
  },
  {
    question: "Kya ye free hai? Watermark aata hai?",
    answer:
      "Haan, poora free hai, login ya app install nahi karna padta. Post ke kone mein chhota sa freevid.in likha aata hai.",
  },
];

// Copy karke kahin bhi bhejne layak chhote messages (hamare apne likhe hue)
const WISHES: { group: string; items: string[] }[] = [
  {
    group: "Happy New Year 2027 wishes (Hinglish)",
    items: [
      "Naya saal 2027 aapke ghar khushiyan, sehat aur nayi umeedein laaye. Happy New Year!",
      "Purani baatein peeche chhodiye, naye sapne saath lijiye. Aapko aur parivar ko naye saal ki shubhkamnayein!",
      "2027 mein har din thodi hansi, thoda sukoon aur dher saari kamyabi mile. Happy New Year!",
    ],
  },
  {
    group: "नए साल की शुभकामनाएं (हिन्दी)",
    items: [
      "नया साल 2027 आपके जीवन में सुख, शांति और समृद्धि लेकर आए। नववर्ष की हार्दिक शुभकामनाएं!",
      "हर दिन नई खुशी, हर रात सुकून भरी हो। आपको और आपके परिवार को नए साल की बधाई!",
    ],
  },
  {
    group: "Merry Christmas wishes",
    items: [
      "Merry Christmas! Aapke ghar mein khushiyan, pyaar aur roshni bani rahe.",
      "Wishing you a warm and joyful Christmas with the people you love.",
    ],
  },
  {
    group: "Business / customers ke liye",
    items: [
      "Saal bhar ke saath aur bharose ke liye dil se dhanyavaad. Aapko naye saal 2027 ki shubhkamnayein!",
      "Thank you for being with us this year. Wishing you and your family a happy and prosperous 2027.",
    ],
  },
];

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "FreeVid Badhai Post – Wishes With Name and Photo",
  operatingSystem: "All",
  applicationCategory: "DesignApplication",
  browserRequirements: "Requires JavaScript",
  inLanguage: ["hi", "en-IN"],
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  description: DESCRIPTION,
  url: `https://www.freevid.in${URL_PATH}`,
  featureList: [
    "Christmas, New Year, Lohri, Makar Sankranti, Republic Day aur Birthday designs",
    "Naam, logo, phone number aur photo",
    "Photo, GIF aur music video download",
    "WhatsApp status size (9:16)",
    "Har naam ka alag post",
    "Interactive surprise card link",
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Apne naam aur photo ke saath New Year ya Christmas wish kaise banayein",
  totalTime: "PT2M",
  step: [
    { "@type": "HowToStep", name: "Mauka chuniye", text: "Christmas, New Year, Lohri, Makar Sankranti, Republic Day ya Birthday chuniye." },
    { "@type": "HowToStep", name: "Design aur naam", text: "Design, rang aur animation chuniye. Apna naam, phone ya logo aur photo lagaiye." },
    { "@type": "HowToStep", name: "Download ya share", text: "Photo, GIF ya music wali Video download kijiye, ya Share dabakar WhatsApp par bhejiye." },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "FreeVid", item: "https://www.freevid.in/" },
    { "@type": "ListItem", position: 2, name: "Badhai Post", item: `https://www.freevid.in${URL_PATH}` },
  ],
};

const card = "rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-sm space-y-3 max-w-4xl mx-auto";
const h2 = "text-lg sm:text-2xl font-extrabold text-zinc-900";
const para = "text-xs sm:text-sm text-zinc-700 leading-relaxed";

export default function BadhaiPostPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      {[appSchema, howToSchema, faqSchema, breadcrumbSchema].map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <main className="flex-1 py-4 sm:py-8 px-2 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full space-y-8 sm:space-y-12">
        <BadhaiPostClient />

        <section className={card}>
          <h2 className={h2}>Christmas aur New Year 2027 wishes apne naam aur photo ke saath (3 step)</h2>
          <ol className={`list-decimal space-y-1.5 pl-5 ${para}`}>
            <li>Mauka chuniye: Christmas, New Year, Lohri, Makar Sankranti, Republic Day ya Birthday.</li>
            <li>Design, rang aur animation (barf, patakhe, confetti) chuniye. Apna naam, phone ya logo aur photo lagaiye.</li>
            <li>Photo, GIF ya music wali Video download kijiye, ya Share dabakar seedha WhatsApp par bhejiye.</li>
          </ol>
          <p className={para}>
            Koi app install nahi, login nahi, aur photo kahin upload nahi hoti. Phone ke browser mein hi wish post,
            greeting card, GIF aur status video ban jaata hai.
          </p>
        </section>

        <section className={card}>
          <h2 className={h2}>Merry Christmas wishes with name and photo</h2>
          <p className={para}>
            Christmas ke designs mein naachte Santa aur elf, barf wali raat, bada Christmas tree aur rang-birange baubles hain. Apna naam likhiye, photo
            lagaiye aur chahein to &quot;AI se background hatayein&quot; dabakar photo ko design ke andar sticker jaisa bana
            dijiye. Dance wale design mein parivar ya doston ke chehre lagaiye; cartoon Santa aur elf music par naachenge.
            Dost ki photo lagane se pehle unse pooch lijiye.
          </p>
        </section>

        <section className={card}>
          <h2 className={h2}>Happy New Year 2027 wishes, GIF aur status video</h2>
          <p className={para}>
            New Year mein patakhe, aadhi raat ki ghadi, bada &quot;2027&quot; aur party dance ke designs hain. Message
            Hinglish, हिन्दी ya English mein pehle se likha aata hai; pasand na aaye to &quot;Doosra message
            dikhayein&quot; dabaiye ya apna likhiye. WhatsApp ya Instagram status ke liye size mein &quot;Story /
            Status&quot; chuniye aur music wali video download kijiye. Interactive card mein samne wale ko 2027 ka
            countdown dikhta hai, phir aapki wish khulti hai.
          </p>
        </section>

        <section className={card}>
          <h2 className={h2}>Dukaan ya business ke customers ke liye New Year wish</h2>
          <p className={para}>
            Dukaan ka naam, phone number ya website likhiye aur logo lagaiye; ye post ke neeche saaf patti mein aate
            hain. &quot;Har kisi ke naam ka alag post&quot; mein customers ke naam ek-ek line mein likhiye aur har customer
            ke naam ki alag wish ek saath download kijiye.
          </p>
        </section>

        <section className={card}>
          <h2 className={h2}>Lohri, Makar Sankranti, Republic Day aur Birthday</h2>
          <p className={para}>
            Yahi tool January ke tyohaaron ke liye bhi hai: Lohri ki aag aur dance, Makar Sankranti ki patang,
            Republic Day ka tiranga aur Birthday ke balloons. Har mauke ke saath ye bhi dikhta hai ki wo kitne din baad hai.
            Birthday wish naam ke saath photo, music wali video ya surprise cake card ke roop mein bhejiye.
          </p>
        </section>

        <section className={card}>
          <h2 className={h2}>Copy karne layak New Year aur Christmas wishes</h2>
          {WISHES.map((g) => (
            <div key={g.group} className="space-y-1.5">
              <h3 className="pt-1 text-sm sm:text-base font-bold text-zinc-900">{g.group}</h3>
              <ul className={`list-disc space-y-1 pl-5 ${para}`}>
                {g.items.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          ))}
          <p className={para}>Inme se koi bhi message upar post ke &quot;Message&quot; box mein paste karke apne naam ke saath bhej sakte hain.</p>
        </section>

        <section className={card}>
          <h2 className={h2}>FreeVid ke aur free tools</h2>
          <p className={para}>
            Gaane ka pasand ka hissa ringtone banana ho to{" "}
            <a href="/ringtone-maker/" className="font-semibold text-indigo-700 hover:underline">Ringtone Maker</a>, aur
            party ya shaadi ki video se HD photo nikaalni ho to{" "}
            <a href="/video-se-photo/" className="font-semibold text-indigo-700 hover:underline">Video Se Photo</a>{" "}
            dekhiye.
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
