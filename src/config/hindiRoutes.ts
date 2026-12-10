import { ToolPageConfig } from "@/types";

export const HINDI_TOOL_SLUGS = [
  "youtube-downloader",
  "youtube-shorts-downloader",
  "youtube-to-mp3",
  "instagram-reels-downloader",
  "tiktok-without-watermark",
  "facebook-video-tools",
  "youtube-thumbnail-downloader",
  "youtube-tag-extractor",
  "youtube-transcript",
  "instagram-reels-audio-downloader",
  "instagram-downloader",
  "pinterest-video-tools",
  "spotify-downloader",
] as const;

export const HINDI_TOOL_ROUTES: Record<string, ToolPageConfig> = {
  "youtube-downloader": {
    slug: "youtube-downloader",
    platform: "youtube",
    name: "YouTube वीडियो डाउनलोडर हिंदी",
    badge: "1080p HD & MP3",
    h1: "YouTube वीडियो डाउनलोड कैसे करें – फ्री HD MP4 & MP3",
    intro:
      "YouTube वीडियो को 1080p Full HD, 720p HD, 480p MP4 या 320kbps MP3 ऑडियो में बिना किसी ऐप के फ्री डाउनलोड करें।",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["1080p Full HD MP4", "720p HD MP4", "320kbps MP3 ऑडियो", "HD थंबनेल"],
    instructions: [
      "YouTube ऐप या ब्राउज़र से किसी भी वीडियो का लिंक कॉपी करें।",
      "ऊपर बॉक्स में लिंक पेस्ट करें और Download बटन दबाएं।",
      "1080p Full HD MP4 या Audio Only (MP3) चुनकर सीधे फोन या PC में सेव करें।",
    ],
    faqs: [
      {
        question: "YouTube वीडियो 1080p HD में फ्री डाउनलोड कैसे करें?",
        answer:
          "YouTube वीडियो का लिंक कॉपी करके ऊपर बॉक्स में पेस्ट करें, 1080p Full HD चुनें और Download दबाएं। आपका वीडियो साफ ऑडियो के साथ सीधे गैलरी में सेव हो जाएगा।",
      },
      {
        question: "क्या यह iPhone और Android दोनों पर बिना ऐप के चलता है?",
        answer:
          "हाँ, FreeVid Safari, Chrome और हर मोबाइल/डेस्कटॉप ब्राउज़र पर बिना किसी ऐप के चलता है।",
      },
    ],
    relatedTools: ["youtube-shorts-downloader", "youtube-to-mp3", "instagram-reels-downloader"],
    metadata: {
      title: "YouTube वीडियो डाउनलोड कैसे करें (1080p HD & MP3) | FreeVid हिंदी",
      description:
        "YouTube वीडियो को 1080p Full HD MP4 और 320kbps MP3 में बिना ऐप के फ्री डाउनलोड करें। iPhone, Android और PC पर तेज़ और सुरक्षित।",
      canonicalPath: "/hi/youtube-downloader/",
    },
  },

  "youtube-shorts-downloader": {
    slug: "youtube-shorts-downloader",
    platform: "youtube",
    name: "YouTube Shorts डाउनलोडर हिंदी",
    badge: "Shorts 1080p HD",
    h1: "YouTube Shorts वीडियो डाउनलोड कैसे करें (HD & बिना वॉटरमार्क)",
    intro:
      "YouTube Shorts को 1080p HD MP4 फॉर्मेट में बिना वॉटरमार्क के सीधे अपने मोबाइल गैलरी में फ्री सेव करें।",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["1080p HD Shorts MP4", "720p MP4", "320kbps MP3"],
    instructions: [
      "YouTube Shorts के Share बटन पर क्लिक करके लिंक कॉपी करें।",
      "ऊपर FreeVid बॉक्स में लिंक पेस्ट करें और Download दबाएं।",
      "Save to Device दबाकर Short वीडियो सीधे फोन गैलरी में सेव करें।",
    ],
    faqs: [
      {
        question: "YouTube Shorts गैलरी में कैसे सेव करें?",
        answer:
          "Short का URL ऊपर पेस्ट करके Download दबाएं और प्रीव्यू आने पर Save to Device पर टैप करें।",
      },
    ],
    relatedTools: ["youtube-downloader", "youtube-to-mp3", "instagram-reels-downloader"],
    metadata: {
      title: "YouTube Shorts डाउनलोड कैसे करें HD में फ्री | FreeVid हिंदी",
      description:
        "YouTube Shorts को 1080p HD MP4 में बिना वॉटरमार्क के मोबाइल गैलरी में फ्री डाउनलोड करें।",
      canonicalPath: "/hi/youtube-shorts-downloader/",
    },
  },

  "youtube-to-mp3": {
    slug: "youtube-to-mp3",
    platform: "youtube",
    name: "YouTube से MP3 कन्वर्टर हिंदी",
    badge: "320kbps MP3",
    h1: "YouTube वीडियो को 320kbps MP3 ऑडियो में कैसे बदलें",
    intro:
      "किसी भी YouTube वीडियो, गाने या पॉडकास्ट को साफ 320kbps MP3 ऑडियो में 1 क्लिक में फ्री डाउनलोड करें।",
    toolType: "audio",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["320kbps MP3", "M4A ऑडियो"],
    instructions: [
      "YouTube वीडियो या गाने का लिंक कॉपी करें।",
      "ऊपर पेस्ट बॉक्स में डालें और Audio Only / MP3 चुनें।",
      "कुछ सेकंड में 320kbps MP3 फाइल डाउनलोड हो जाएगी।",
    ],
    faqs: [
      {
        question: "क्या YouTube से MP3 डाउनलोड करने के लिए कोई सॉफ्टवेयर चाहिए?",
        answer:
          "नहीं, FreeVid सीधे ब्राउज़र में काम करता है और 320kbps तक क्लियर MP3 देता है।",
      },
    ],
    relatedTools: ["youtube-downloader", "spotify-downloader", "instagram-reels-audio-downloader"],
    metadata: {
      title: "YouTube से MP3 डाउनलोड (320kbps ऑडियो कन्वर्टर) | FreeVid हिंदी",
      description:
        "YouTube वीडियो और गानों को 320kbps MP3 ऑडियो में फ्री और तेज़ी से कन्वर्ट व डाउनलोड करें।",
      canonicalPath: "/hi/youtube-to-mp3/",
    },
  },

  "instagram-reels-downloader": {
    slug: "instagram-reels-downloader",
    platform: "instagram",
    name: "Instagram Reels डाउनलोडर हिंदी",
    badge: "Reels HD + ऑडियो",
    h1: "Instagram Reels ऑडियो के साथ डाउनलोड कैसे करें",
    intro:
      "Instagram Reels वीडियो को फुल HD 1080p और ओरिजिनल साउंड (AAC ऑडियो) के साथ सीधे फोन गैलरी में सेव करें।",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["1080p HD Reels MP4", "Reels MP3 ऑडियो"],
    instructions: [
      "Instagram ऐप में Reel के Share / Link बटन से URL कॉपी करें।",
      "ऊपर FreeVid बॉक्स में लिंक पेस्ट करके Download दबाएं।",
      "Save to Device पर क्लिक करें — Reel ऑडियो के साथ सेव हो जाएगी।",
    ],
    faqs: [
      {
        question: "Instagram Reels बिना किसी ऐप के गैलरी में कैसे सेव करें?",
        answer:
          "Reel का लिंक कॉपी करके FreeVid में पेस्ट करें। FreeVid बिना लॉगिन के HD वीडियो और साउंड के साथ सेव करने देता है।",
      },
    ],
    relatedTools: ["instagram-reels-audio-downloader", "facebook-video-tools", "tiktok-without-watermark"],
    metadata: {
      title: "Instagram Reels डाउनलोड कैसे करें (HD + ऑडियो) | FreeVid हिंदी",
      description:
        "Instagram Reels को ओरिजिनल HD क्वालिटी और पूरे ऑडियो के साथ सीधे फोन गैलरी में फ्री डाउनलोड करें।",
      canonicalPath: "/hi/instagram-reels-downloader/",
    },
  },

  "tiktok-without-watermark": {
    slug: "tiktok-without-watermark",
    platform: "tiktok",
    name: "TikTok बिना वॉटरमार्क डाउनलोडर हिंदी",
    badge: "No Watermark HD",
    h1: "TikTok वीडियो बिना वॉटरमार्क डाउनलोड कैसे करें",
    intro:
      "TikTok वीडियो को बिना लोगो/वॉटरमार्क के साफ 1080p HD MP4 और MP3 में डाउनलोड करें।",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["HD MP4 (No Watermark)", "MP3 ऑडियो"],
    instructions: [
      "TikTok वीडियो का लिंक कॉपी करें।",
      "ऊपर बॉक्स में पेस्ट करके Download पर क्लिक करें।",
      "बिना वॉटरमार्क HD MP4 वीडियो सेव करें।",
    ],
    faqs: [
      {
        question: "क्या TikTok वीडियो बिना वॉटरमार्क डाउनलोड होते हैं?",
        answer:
          "हाँ, FreeVid पब्लिक TikTok वीडियो को बिना वॉटरमार्क के HD MP4 में सेव करता है।",
      },
    ],
    relatedTools: ["instagram-reels-downloader", "youtube-shorts-downloader", "facebook-video-tools"],
    metadata: {
      title: "TikTok वीडियो बिना वॉटरमार्क डाउनलोड करें (HD) | FreeVid हिंदी",
      description:
        "TikTok वीडियो को बिना वॉटरमार्क के HD MP4 और MP3 फॉर्मेट में फ्री डाउनलोड करें।",
      canonicalPath: "/hi/tiktok-without-watermark/",
    },
  },

  "facebook-video-tools": {
    slug: "facebook-video-tools",
    platform: "facebook",
    name: "Facebook Reels & वीडियो डाउनलोडर हिंदी",
    badge: "FB Reels & HD MP4",
    h1: "Facebook Reels और वीडियो फोन गैलरी में कैसे डाउनलोड करें",
    intro:
      "Facebook Reels (`share/r/` लिंक सहित) और पब्लिक वीडियो को साफ AAC ऑडियो के साथ HD MP4 में डाउनलोड करें।",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["1080p / 720p HD MP4", "AAC ऑडियो"],
    instructions: [
      "Facebook वीडियो या Reel के Share बटन से Copy Link दबाएं।",
      "FreeVid में लिंक पेस्ट करें और Download पर क्लिक करें।",
      "Save to Device से वीडियो सीधे फोन गैलरी में सेव करें।",
    ],
    faqs: [
      {
        question: "क्या Facebook share/r/ Reels लिंक डाउनलोड होते हैं?",
        answer:
          "हाँ, FreeVid Facebook के सामान्य वीडियो और share/r/ Reels दोनों को ऑडियो सहित HD में डाउनलोड करता है।",
      },
    ],
    relatedTools: ["instagram-reels-downloader", "youtube-downloader", "x-video-tools"],
    metadata: {
      title: "Facebook Reels और वीडियो डाउनलोडर (HD गैलरी सेव) | FreeVid हिंदी",
      description:
        "Facebook Reels और HD वीडियो को सही ऑडियो के साथ सीधे अपने मोबाइल गैलरी में फ्री डाउनलोड करें।",
      canonicalPath: "/hi/facebook-video-tools/",
    },
  },

  "youtube-thumbnail-downloader": {
    slug: "youtube-thumbnail-downloader",
    platform: "youtube",
    name: "YouTube थंबनेल डाउनलोडर हिंदी",
    badge: "4K & 1080p HD",
    h1: "YouTube थंबनेल डाउनलोडर (4K & HD)",
    intro: "किसी भी YouTube वीडियो का 1280×720 HD थंबनेल तुरंत फ्री डाउनलोड करें।",
    toolType: "thumbnail",
    capability: "official_embed_only",
    inputModes: ["official_embed"],
    outputFormats: ["1280×720 MaxRes JPG", "640×480 SD JPG", "480×360 HQ JPG"],
    instructions: [
      "YouTube वीडियो का लिंक कॉपी करें।",
      "ऊपर पेस्ट करें और थंबनेल निकालें दबाएं।",
      "अपनी पसंद की क्वालिटी (4K/HD) पर Download दबाएं।",
    ],
    faqs: [],
    relatedTools: ["youtube-downloader", "youtube-shorts-downloader"],
    metadata: {
      title: "YouTube थंबनेल डाउनलोडर (4K & 1080p HD फ्री) | FreeVid हिंदी",
      description:
        "किसी भी YouTube वीडियो या Shorts का 1280×720 HD थंबनेल 1 क्लिक में फ्री डाउनलोड करें।",
      canonicalPath: "/hi/youtube-thumbnail-downloader/",
    },
  },

  "youtube-tag-extractor": {
    slug: "youtube-tag-extractor",
    platform: "youtube",
    name: "YouTube टैग एक्सट्रैक्टर हिंदी",
    badge: "SEO Tags & Hashtags",
    h1: "YouTube टैग, टाइटल और हैशटैग एक्सट्रैक्टर",
    intro: "किसी भी YouTube वीडियो या Shorts के SEO Tags और #Hashtags 1 क्लिक में निकालें और कॉपी करें।",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed"],
    outputFormats: ["Video Tags", "Hashtags", "Title & Description"],
    instructions: [
      "YouTube वीडियो या Shorts का लिंक कॉपी करें।",
      "ऊपर पेस्ट करें और Tags निकालें दबाएं।",
      "1 क्लिक में सभी Tags कॉपी करें।",
    ],
    faqs: [],
    relatedTools: ["youtube-thumbnail-downloader", "youtube-downloader"],
    metadata: {
      title: "YouTube टैग एक्सट्रैक्टर - वीडियो Tags और Hashtags निकालें | FreeVid हिंदी",
      description:
        "किसी भी YouTube वीडियो या Shorts के SEO Tags, Title, Description और #Hashtags 1 क्लिक में फ्री निकालें और कॉपी करें।",
      canonicalPath: "/hi/youtube-tag-extractor/",
    },
  },

  "youtube-transcript": {
    slug: "youtube-transcript",
    platform: "youtube",
    name: "YouTube ट्रांसक्रिप्ट डाउनलोडर हिंदी",
    badge: "Video to Text & SRT",
    h1: "YouTube ट्रांसक्रिप्ट, स्क्रिप्ट और सबटाइटल डाउनलोडर",
    intro: "किसी भी YouTube वीडियो का पूरा Transcript 1 क्लिक में निकालें और .TXT या .SRT में डाउनलोड करें।",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed"],
    outputFormats: ["Full Script Text", ".TXT File", ".SRT Subtitles"],
    instructions: [
      "YouTube वीडियो का लिंक कॉपी करें।",
      "ऊपर पेस्ट करें और Transcript निकालें दबाएं।",
      "1 क्लिक में कॉपी या .TXT / .SRT डाउनलोड करें।",
    ],
    faqs: [],
    relatedTools: ["youtube-tag-extractor", "youtube-thumbnail-downloader"],
    metadata: {
      title: "YouTube ट्रांसक्रिप्ट डाउनलोडर - Video to Text & SRT फ्री | FreeVid हिंदी",
      description:
        "किसी भी YouTube वीडियो का पूरा Transcript और Subtitles 1 क्लिक में निकालें — कॉपी करें या .TXT और .SRT में डाउनलोड करें।",
      canonicalPath: "/hi/youtube-transcript/",
    },
  },

  "instagram-reels-audio-downloader": {
    slug: "instagram-reels-audio-downloader",
    platform: "instagram",
    name: "Instagram Reels ऑडियो MP3 डाउनलोडर हिंदी",
    badge: "Reels Audio MP3",
    h1: "Reel का गाना MP3 में कैसे निकालें (Reels Audio Download Hindi)",
    intro:
      "किसी भी Instagram Reel का ट्रेंडिंग गाना या बैकग्राउंड ऑडियो 1 क्लिक में MP3 फॉर्मेट में फ्री डाउनलोड करें।",
    toolType: "audio",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["MP3 ऑडियो", "M4A ऑडियो"],
    instructions: [
      "Instagram Reel के Share बटन से Copy Link दबाएं।",
      "ऊपर बॉक्स में लिंक पेस्ट करें और Audio Only (MP3) चुनें।",
      "Download दबाएं और Reel का गाना सीधे फोन में सेव करें।",
    ],
    faqs: [
      {
        question: "Reel का गाना रिंगटोन या एडिटिंग के लिए MP3 में कैसे निकालें?",
        answer:
          "Reel का लिंक FreeVid में पेस्ट करके Audio Only चुनें — कुछ सेकंड में साफ MP3 फाइल मिल जाएगी।",
      },
    ],
    relatedTools: ["instagram-reels-downloader", "spotify-downloader", "youtube-to-mp3"],
    metadata: {
      title: "Reel का गाना कैसे निकालें (Instagram Reels Audio MP3 Download) | FreeVid हिंदी",
      description:
        "Instagram Reels का ट्रेंडिंग गाना और साउंड MP3 फॉर्मेट में बिना किसी ऐप के फ्री डाउनलोड करें।",
      canonicalPath: "/hi/instagram-reels-audio-downloader/",
    },
  },

  "instagram-downloader": {
    slug: "instagram-downloader",
    platform: "instagram",
    name: "Instagram वीडियो और Reels डाउनलोडर हिंदी",
    badge: "IG Video & Reels",
    h1: "Insta Reel Kaise Download Kare – Instagram Video Downloader हिंदी",
    intro:
      "Instagram Reels, IGTV और वीडियो पोस्ट को ओरिजिनल 1080p HD क्वालिटी और साउंड के साथ सीधे गैलरी में सेव करें।",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["1080p HD MP4", "Reels MP3 ऑडियो"],
    instructions: [
      "Instagram पर वीडियो या Reel का लिंक कॉपी करें।",
      "ऊपर पेस्ट बटन दबाकर लिंक डालें और Download क्लिक करें।",
      "Save to Device से सीधे iPhone Photos या Android Gallery में सेव करें।",
    ],
    faqs: [
      {
        question: "Insta Reel बिना लॉगिन के कैसे डाउनलोड करें?",
        answer:
          "FreeVid पर कोई Instagram लॉगिन या पासवर्ड नहीं लगता। बस पब्लिक Reel का लिंक पेस्ट करें और सेव करें।",
      },
    ],
    relatedTools: ["instagram-reels-downloader", "instagram-reels-audio-downloader", "facebook-video-tools"],
    metadata: {
      title: "Insta Reel Kaise Download Kare (Instagram Video Downloader HD) | FreeVid हिंदी",
      description:
        "Instagram Reels और वीडियो को फुल साउंड और HD क्वालिटी में सीधे मोबाइल गैलरी में फ्री डाउनलोड करें।",
      canonicalPath: "/hi/instagram-downloader/",
    },
  },

  "pinterest-video-tools": {
    slug: "pinterest-video-tools",
    platform: "pinterest",
    name: "Pinterest वीडियो डाउनलोडर हिंदी",
    badge: "Pinterest HD MP4",
    h1: "Pinterest वीडियो और Idea Pins HD में डाउनलोड कैसे करें",
    intro:
      "Pinterest के पब्लिक वीडियो पिन, DIY ट्यूटोरियल और Idea Pins को साफ HD MP4 में सीधे फोन में सेव करें।",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["1080p / 720p HD MP4", "MP3 ऑडियो"],
    instructions: [
      "Pinterest ऐप से पिन का लिंक (pin.it या pinterest.com) कॉपी करें।",
      "FreeVid बॉक्स में पेस्ट करके Download दबाएं।",
      "Save to Device पर क्लिक करें।",
    ],
    faqs: [
      {
        question: "क्या Pinterest के छोटे pin.it लिंक भी चलते हैं?",
        answer: "हाँ, pinterest.com और pin.it दोनों लिंक सपोर्टेड हैं।",
      },
    ],
    relatedTools: ["instagram-reels-downloader", "facebook-video-tools", "x-video-tools"],
    metadata: {
      title: "Pinterest Video Download HD (Pinterest वीडियो डाउनलोडर हिंदी) | FreeVid",
      description:
        "Pinterest वीडियो और Idea Pins को फुल HD MP4 में बिना ऐप के सीधे मोबाइल गैलरी में फ्री डाउनलोड करें।",
      canonicalPath: "/hi/pinterest-video-tools/",
    },
  },

  "spotify-downloader": {
    slug: "spotify-downloader",
    platform: "spotify",
    name: "Spotify गाना MP3 डाउनलोडर हिंदी",
    badge: "320kbps MP3",
    h1: "Spotify गाने 320kbps MP3 में डाउनलोड कैसे करें",
    intro:
      "Spotify ट्रैक लिंक से कवर आर्ट और 320kbps MP3 ऑडियो सीधे अपने फोन या कंप्यूटर में फ्री डाउनलोड करें।",
    toolType: "audio",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["320kbps MP3", "Cover Art"],
    instructions: [
      "Spotify पर गाने का Share → Copy Link दबाएं।",
      "FreeVid में लिंक पेस्ट करें और Download पर क्लिक करें।",
      "MP3 ऑडियो सीधे अपने डिवाइस में सेव करें।",
    ],
    faqs: [
      {
        question: "क्या Spotify गाने डाउनलोड करने के लिए Premium चाहिए?",
        answer: "नहीं, यह ब्राउज़र में बिना किसी अकाउंट या Premium के काम करता है।",
      },
    ],
    relatedTools: ["youtube-to-mp3", "instagram-reels-audio-downloader", "youtube-downloader"],
    metadata: {
      title: "Spotify गाना MP3 डाउनलोडर (320kbps फ्री) | FreeVid हिंदी",
      description:
        "Spotify के पब्लिक गाने 320kbps MP3 ऑडियो में सीधे अपने मोबाइल और कंप्यूटर पर फ्री डाउनलोड करें।",
      canonicalPath: "/hi/spotify-downloader/",
    },
  },
};
