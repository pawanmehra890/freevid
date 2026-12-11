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
  "instagram-reel-kaise-download-kare",
  "dusre-ki-reel-kaise-download-kare",
  "reel-ka-gaana-kaise-nikale",
  "instagram-reel-audio-mp3-download",
  "reel-gallery-me-save-kare",
  "reel-download-without-watermark",
  "reel-download-karne-wala-app",
  "instagram-story-download-kaise-kare",
  "reel-download-nahi-ho-raha",
  "facebook-video-kaise-download-kare",
  "pinterest-video-kaise-download-kare",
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

  "instagram-reel-kaise-download-kare": {
    slug: "instagram-reel-kaise-download-kare",
    platform: "instagram",
    name: "Instagram Reel Kaise Download Kare",
    badge: "1 Click HD Reels",
    h1: "Instagram Reel Kaise Download Kare? 1 Click Mein HD Video Save Karein",
    intro:
      "Bina kisi app ya login ke Instagram Reel ko 1080p HD quality aur full audio ke saath 1 click mein phone gallery mein save karein.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["1080p HD MP4", "Reels MP3 Audio"],
    instructions: [
      "Instagram app mein Reel kholein aur Share → Copy Link dabayein.",
      "Upar FreeVid box mein Paste dabayein aur Download par click karein.",
      "Save to Device dabate hi Reel seedha aapki phone gallery mein save ho jayegi.",
    ],
    faqs: [
      {
        question: "Instagram Reel kaise download kare bina app ke?",
        answer:
          "Bas Reel ka link copy karke FreeVid par paste karein aur Download dabayein — bina kisi app ya Instagram login ke HD video save ho jata hai.",
      },
      {
        question: "Kya downloaded Instagram Reel mein audio aayega?",
        answer:
          "Haan, FreeVid video ko full AAC audio ke saath save karta hai taaki iPhone aur Android dono par sound play ho.",
      },
    ],
    relatedTools: ["instagram-reels-downloader", "instagram-reels-audio-downloader", "facebook-video-tools"],
    metadata: {
      title: "Instagram Reel Kaise Download Kare? 1 Click Mein HD Video Save Karein | FreeVid",
      description:
        "Instagram Reel kaise download kare? Bina app aur bina login ke 1 click mein 1080p HD Reels full audio ke saath phone gallery mein save karein.",
      canonicalPath: "/hi/instagram-reel-kaise-download-kare/",
    },
  },

  "dusre-ki-reel-kaise-download-kare": {
    slug: "dusre-ki-reel-kaise-download-kare",
    platform: "instagram",
    name: "Dusre Ki Reel Kaise Download Kare",
    badge: "Bina App Easy Tarika",
    h1: "Dusre Ki Reel Kaise Download Kare – Bina App Ka Aasan Tarika",
    intro:
      "Kisi bhi public Instagram creator ki Reel ko bina unhe pata chale aur bina kisi app ke HD MP4 mein download karein.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["1080p HD MP4", "Audio MP3"],
    instructions: [
      "Jis creator ki Reel save karni hai uske Share button se Copy Link karein.",
      "Link ko upar FreeVid box mein paste karke Download par click karein.",
      "Video preview aane par Save to Device dabakar gallery mein save karein.",
    ],
    faqs: [
      {
        question: "Kya dusre ki Reel download karne par unhe notification jata hai?",
        answer:
          "Nahi, public Instagram Reel download karne par creator ko koi notification nahi jata aur aapko login bhi nahi karna padta.",
      },
    ],
    relatedTools: ["instagram-reels-downloader", "instagram-downloader", "tiktok-without-watermark"],
    metadata: {
      title: "Dusre Ki Reel Kaise Download Kare – Bina App Ka Aasan Tarika | FreeVid",
      description:
        "Dusre ki Instagram Reel bina kisi app aur bina login ke HD quality aur audio ke saath phone gallery mein kaise download karein.",
      canonicalPath: "/hi/dusre-ki-reel-kaise-download-kare/",
    },
  },

  "reel-ka-gaana-kaise-nikale": {
    slug: "reel-ka-gaana-kaise-nikale",
    platform: "instagram",
    name: "Reel Ka Gaana Kaise Nikale",
    badge: "Reels Audio MP3",
    h1: "Reel Ka Gaana Kaise Nikale? Reels Audio MP3 Mein Download Karein",
    intro:
      "Kisi bhi trending Instagram Reel ka background song ya dialogue 1 click mein saaf MP3 format mein download karein.",
    toolType: "audio",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["MP3 Audio", "M4A Audio"],
    instructions: [
      "Instagram Reel ka link copy karein.",
      "FreeVid par link paste karein aur Audio Only (MP3) select karein.",
      "Download dabayein — Reel ka gaana ringtone ya editing ke liye save ho jayega.",
    ],
    faqs: [
      {
        question: "Reel ka gaana ringtone ke liye MP3 mein kaise nikale?",
        answer:
          "Reel URL paste karke Audio Only option chunein; FreeVid turant clean audio file download karne deta hai.",
      },
    ],
    relatedTools: ["instagram-reels-audio-downloader", "spotify-downloader", "youtube-to-mp3"],
    metadata: {
      title: "Reel Ka Gaana Kaise Nikale? Reels Audio MP3 Mein Download Karein | FreeVid",
      description:
        "Instagram Reel ka gaana MP3 mein kaise nikale? Bina app ke trending Reels audio aur song 1 click mein free download karein.",
      canonicalPath: "/hi/reel-ka-gaana-kaise-nikale/",
    },
  },

  "instagram-reel-audio-mp3-download": {
    slug: "instagram-reel-audio-mp3-download",
    platform: "instagram",
    name: "Instagram Reel Audio MP3 Download",
    badge: "320kbps Reels MP3",
    h1: "Instagram Reel Audio MP3 Download – 320kbps Free Online",
    intro:
      "Instagram Reels ke trending songs, dialogues aur audio tracks ko high-quality 320kbps MP3 mein free online download karein.",
    toolType: "audio",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["320kbps MP3", "M4A Audio"],
    instructions: [
      "Reel ke Share → Copy Link se URL copy karein.",
      "Upar paste karke Audio Only (MP3) par click karein.",
      "Audio file ko phone ya PC mein save karein.",
    ],
    faqs: [
      {
        question: "Kya iPhone aur Android dono par Reels MP3 download hota hai?",
        answer: "Haan, Safari aur Chrome dono browsers mein smoothly save hota hai.",
      },
    ],
    relatedTools: ["instagram-reels-audio-downloader", "youtube-to-mp3", "spotify-downloader"],
    metadata: {
      title: "Instagram Reel Audio MP3 Download – 320kbps Free Online | FreeVid",
      description:
        "Instagram Reel audio MP3 download karein 320kbps quality mein bilkul free—no app install, works on iPhone, Android, and PC.",
      canonicalPath: "/hi/instagram-reel-audio-mp3-download/",
    },
  },

  "reel-gallery-me-save-kare": {
    slug: "reel-gallery-me-save-kare",
    platform: "instagram",
    name: "Reel Ko Gallery Mein Kaise Save Kare",
    badge: "Android & iPhone",
    h1: "Reel Ko Gallery Mein Kaise Save Kare (Android & iPhone)",
    intro:
      "Instagram Reel ko seedha Android Gallery ya iPhone Photos app mein full HD aur sound ke saath save karne ka sabse fast tarika.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["1080p HD MP4", "AAC Audio"],
    instructions: [
      "Instagram Reel ka link copy karein.",
      "FreeVid par Paste dabayein aur Download karein.",
      "Video preview ke niche Save to Device button dabakar Gallery/Photos mein save karein.",
    ],
    faqs: [
      {
        question: "iPhone par Reel Photos app mein save kyon nahi hoti kuch sites se?",
        answer:
          "Kuch sites broken blob tab kholti hain. FreeVid inline preview aur native Save to Device button deta hai jo seedha Photos/Files mein save karta hai.",
      },
    ],
    relatedTools: ["instagram-reels-downloader", "facebook-video-tools", "youtube-shorts-downloader"],
    metadata: {
      title: "Reel Ko Gallery Mein Kaise Save Kare (Android & iPhone) | FreeVid",
      description:
        "Instagram Reel ko Android Gallery aur iPhone Photos mein full audio ke saath kaise save karein—100% free online tool.",
      canonicalPath: "/hi/reel-gallery-me-save-kare/",
    },
  },

  "reel-download-without-watermark": {
    slug: "reel-download-without-watermark",
    platform: "instagram",
    name: "Reel Download Without Watermark",
    badge: "No Watermark HD",
    h1: "Reel Download Without Watermark – Bina Logo Ke HD Mein Save Karein",
    intro:
      "Instagram Reels ko bina kisi username logo ya watermark ke clean 1080p HD MP4 format mein free download karein.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["Clean HD MP4", "Audio MP3"],
    instructions: [
      "Instagram Reel ka URL copy karein.",
      "Upar FreeVid box mein paste karke Download click karein.",
      "Clean, watermark-free HD MP4 video apne device mein save karein.",
    ],
    faqs: [
      {
        question: "Kya FreeVid video par apna koi watermark lagata hai?",
        answer: "Nahi, FreeVid bilkul clean original quality video deta hai bina kisi watermark ke.",
      },
    ],
    relatedTools: ["tiktok-without-watermark", "instagram-reels-downloader", "youtube-shorts-downloader"],
    metadata: {
      title: "Reel Download Without Watermark – Bina Logo Ke HD Mein Save Karein | FreeVid",
      description:
        "Instagram Reel download without watermark in 1080p HD MP4 with sound—bina kisi logo ke free online save karein.",
      canonicalPath: "/hi/reel-download-without-watermark/",
    },
  },

  "reel-download-karne-wala-app": {
    slug: "reel-download-karne-wala-app",
    platform: "instagram",
    name: "Insta Reel Download Karne Wala App",
    badge: "No App Needed",
    h1: "Insta Reel Download Karne Wala App? Bina App Ke Online Download Karein",
    intro:
      "Fake apps install karke phone storage aur privacy kharab mat karein—FreeVid ke saath bina kisi app ke seedha browser se Reels HD mein download karein.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["1080p HD MP4", "PWA App Shortcut"],
    instructions: [
      "Chrome ya Safari mein FreeVid kholein (Add to Home Screen se app jaisa use kar sakte hain).",
      "Reel link paste karein aur Download dabayein.",
      "Save to Device se video gallery mein save karein.",
    ],
    faqs: [
      {
        question: "Kya FreeVid ko phone mein app ki tarah install kar sakte hain?",
        answer:
          "Haan! Chrome mein Add to Home Screen / Install App dabane par FreeVid PWA ki tarah install ho jata hai aur Instagram Share menu mein bhi dikhta hai.",
      },
    ],
    relatedTools: ["instagram-reels-downloader", "instagram-downloader", "facebook-video-tools"],
    metadata: {
      title: "Insta Reel Download Karne Wala App? Bina App Ke Online Download Karein | FreeVid",
      description:
        "Insta reel download karne wala app dhundh rahe hain? Bina kisi app ko install kiye 100% safe online HD Reels download karein.",
      canonicalPath: "/hi/reel-download-karne-wala-app/",
    },
  },

  "instagram-story-download-kaise-kare": {
    slug: "instagram-story-download-kaise-kare",
    platform: "instagram",
    name: "Instagram Story Download Kaise Kare",
    badge: "Bina Login Free",
    h1: "Instagram Story Kaise Download Kare – Bina Login Ke, Free",
    intro:
      "Public Instagram Stories aur Reels highlights ko bina login ya third-party app ke apne mobile browser mein fast save karein.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["HD MP4", "Audio MP3"],
    instructions: [
      "Public Instagram Story ya Reel ka Share → Copy Link dabayein.",
      "FreeVid par link paste karein aur Download par click karein.",
      "Preview aane par Save to Device dabayein.",
    ],
    faqs: [
      {
        question: "Kya private account ki Instagram Story download ho sakti hai?",
        answer:
          "Nahi, FreeVid sirf publicly accessible content support karta hai aur kabhi aapka Instagram login nahi maangta.",
      },
    ],
    relatedTools: ["instagram-reels-downloader", "instagram-downloader", "facebook-video-tools"],
    metadata: {
      title: "Instagram Story Kaise Download Kare – Bina Login Ke, Free | FreeVid",
      description:
        "Instagram story download kaise kare? Bina Instagram login aur bina app ke public stories aur reels free download karein.",
      canonicalPath: "/hi/instagram-story-download-kaise-kare/",
    },
  },

  "reel-download-nahi-ho-raha": {
    slug: "reel-download-nahi-ho-raha",
    platform: "instagram",
    name: "Instagram Reel Download Nahi Ho Raha",
    badge: "5 Easy Fixes",
    h1: "Instagram Reel Download Nahi Ho Raha? 5 Aasan Solution",
    intro:
      "Agar aapki Instagram Reel download nahi ho rahi ya bina sound ke save ho rahi hai, toh yeh 5 aasan steps follow karke turant fix karein.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["1080p HD MP4", "AAC Audio Fix"],
    instructions: [
      "Check karein ki Instagram account Public ho (Private Reels bina login download nahi hoti).",
      "Link mein se '?igsh=...' ke baad ka extra text hata kar clean Reel URL paste karein ya freevid.in/ prefix trick try karein.",
      "Download complete hone ke baad iPhone/Android par Save to Device button dabana na bhoolein.",
    ],
    faqs: [
      {
        question: "Instagram Reel download nahi ho raha toh kya karein?",
        answer:
          "1) Account public hona chahiye, 2) Instagram app se fresh Copy Link karein, 3) Ad-blocker/VPN off karke retry karein, 4) FreeVid par Save to Device button use karein.",
      },
      {
        question: "Downloaded Reel mein aawaz kyon nahi aa rahi thi purani sites par?",
        answer:
          "Purani sites audio stream merge nahi karti. FreeVid HD video aur AAC audio merge karke deta hai.",
      },
    ],
    relatedTools: ["instagram-reels-downloader", "instagram-reels-audio-downloader", "facebook-video-tools"],
    metadata: {
      title: "Instagram Reel Download Nahi Ho Raha? 5 Aasan Solution | FreeVid",
      description:
        "Instagram reel download nahi ho raha ya sound missing hai? Janiye 5 aasan solutions aur FreeVid se 1 click mein HD Reel save karein.",
      canonicalPath: "/hi/reel-download-nahi-ho-raha/",
    },
  },

  "facebook-video-kaise-download-kare": {
    slug: "facebook-video-kaise-download-kare",
    platform: "facebook",
    name: "Facebook Video Kaise Download Kare",
    badge: "HD MP4 + MP3",
    h1: "Facebook Video Kaise Download Kare? HD Mein Free Online",
    intro: "Facebook ka koi bhi public video, Reel ya Watch video bina app ke HD MP4 mein save karein. Bas link copy karein, upar paste karein aur Download dabayein.",
    toolType: "platform-info",
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["HD MP4", "SD MP4", "MP3 Audio"],
    instructions: [
      "Facebook app mein video ke neeche Share dabayein aur Copy link chunein.",
      "Link ko upar wale box mein paste karein aur Download dabayein.",
      "HD ya SD quality chunein (sirf gaana chahiye toh Audio Only) aur Save to Device dabayein.",
    ],
    guide: [
      "Facebook khud videos download karne ka button nahi deta. 'Save video' option sirf Facebook ke andar video ko bookmark karta hai, phone mein file nahi aati. FreeVid public video ka link padh ke wahi video MP4 file ki tarah aapke phone ya computer mein save kar deta hai, sound ke saath. Isliye internet na hone par bhi aap video dekh sakte hain ya WhatsApp pe bhej sakte hain.",
      "Facebook alag-alag tarah ke link deta hai: facebook.com/watch, facebook.com/reel, fb.watch/... aur app se copy karne par aane wale naye facebook.com/share/v/... ya /share/r/... links. FreeVid ye sab link leta hai. Agar koi link kaam na kare, toh use browser mein kholiye, upar address bar se poora link copy kijiye aur wahi paste kijiye.",
      "Android mein download hua video Downloads folder mein jaata hai aur aam taur par Gallery mein bhi dikh jaata hai. iPhone par Safari file ko Files app → Downloads mein rakhta hai; wahan video kholiye, Share dabaiye aur Save Video chuniye, tab woh Photos mein aa jayega. Computer par file seedha Downloads folder mein aati hai.",
      "Kya download nahi hoga: private profile ke video, sirf friends ke liye share kiye gaye posts, private groups ke video, Messenger ke video aur jo live stream abhi chal rahi hai. Facebook ye cheezein login ke bina kisi ko nahi dikhata, isliye koi bhi online tool unhe nahi utha sakta. Agar video kisi aur ka hai, toh use apne use ke liye rakhiye aur bina permission dobara upload mat kijiye.",
    ],
    faqs: [
      { question: "Facebook video HD mein kaise download karein?", answer: "Link paste karne ke baad HD option chuniye. Agar uploader ne video HD mein daala hai toh 720p ya 1080p milega, warna sirf SD milega." },
      { question: "Facebook Reel bhi isi tarah download hoti hai?", answer: "Haan. Reel pe Share → Copy link karke wahi link yahan paste kijiye. Reel bhi sound ke saath MP4 mein save hoti hai." },
      { question: "Download hua video gallery mein kyun nahi dikh raha?", answer: "iPhone par video pehle Files → Downloads mein jaata hai; wahan se Share → Save Video kijiye. Android par Downloads folder dekhiye ya Gallery app ko ek baar band karke kholiye." },
      { question: "Private group ka video kaise download karein?", answer: "Ye possible nahi hai. Private group, friends-only posts aur Messenger ke video login ke bina nahi khulte, isliye FreeVid unhe download nahi kar sakta." },
      { question: "Kya Facebook video se sirf gaana MP3 mein nikal sakte hain?", answer: "Haan. Link paste karke Audio Only chuniye, video ki awaaz MP3 file mein save ho jayegi." },
    ],
    relatedTools: ["facebook-video-tools", "instagram-reels-downloader", "video-tools"],
    metadata: {
      title: "Facebook Video Kaise Download Kare? HD Mein Free | FreeVid",
      description: "Facebook video, Reel aur Watch video bina app ke HD MP4 ya MP3 mein free download karein. fb.watch aur share links bhi chalte hain.",
      canonicalPath: "/hi/facebook-video-kaise-download-kare/",
    },
  },

  "pinterest-video-kaise-download-kare": {
    slug: "pinterest-video-kaise-download-kare",
    platform: "pinterest",
    name: "Pinterest Video Kaise Download Kare",
    badge: "HD Video Pins",
    h1: "Pinterest Video Kaise Download Kare? HD Mein 1 Click",
    intro: "Pinterest ke video Pin aur Idea Pin video bina app ke HD MP4 mein save karein. Pin ka link copy karein, upar paste karein aur Download dabayein.",
    toolType: "platform-info",
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["HD MP4", "MP3 Audio"],
    instructions: [
      "Pinterest app mein video Pin kholiye, Share (ya ⋯) dabaiye aur Copy link chuniye.",
      "Link (pinterest.com/pin/... ya pin.it/...) upar wale box mein paste karke Download dabaiye.",
      "Video ka preview dekhiye aur Save to Device dabaiye.",
    ],
    guide: [
      "Pinterest par photo save karne ka option toh hota hai, lekin video Pin ko phone mein download karne ka koi button nahi milta. FreeVid public Pin ka link padhta hai aur Pinterest jo sabse achhi quality rakhta hai, wahi video MP4 file mein save kar deta hai. Zyada tar Pinterest videos 720p mein hote hain, isliye kabhi-kabhi 1080p option nahi dikhega; ye Pinterest ki taraf se hai, tool ki galti nahi.",
      "App se copy karne par aksar chhota link milta hai jo pin.it/ se shuru hota hai. Ise seedha paste kar sakte hain, FreeVid khud use asli Pin tak le jaata hai. in.pinterest.com, pinterest.com ya kisi bhi desh ka Pinterest link chalega. Agar link kaam na kare, toh Pin ko browser mein kholiye aur address bar ka poora link copy kijiye.",
      "Android mein video Downloads folder mein save hota hai aur Gallery mein dikh jaata hai. iPhone par Safari video ko Files → Downloads mein rakhta hai; wahan video kholiye, Share dabaiye aur Save Video chuniye taaki woh Photos mein aa jaaye. Laptop par file Downloads folder mein milegi.",
      "Ye page sirf video ke liye hai. Photo wale Pin ke liye Pinterest app mein hi image par long-press karke Save image kar sakte hain. Bahut se Pins asal mein kisi aur creator ke video hote hain jo Pinterest par dobara share kiye gaye hain; video apne use ke liye rakhiye aur kahin post karna ho toh original creator ka naam dijiye ya permission lijiye.",
    ],
    faqs: [
      { question: "Pinterest video download karne ke liye app chahiye?", answer: "Nahi. FreeVid browser mein chalta hai, Chrome ya Safari kaafi hai. Koi app install ya login nahi karna padta." },
      { question: "pin.it wala chhota link chalega?", answer: "Haan, pin.it link seedha paste kijiye. FreeVid khud use poore Pin link mein badal leta hai." },
      { question: "Idea Pin ka video download hota hai?", answer: "Haan, agar Idea Pin mein video hai toh uska link paste karke video save ho jaata hai. Sirf photos wale Idea Pin video ki tarah download nahi honge." },
      { question: "Video ki quality kam kyun hai?", answer: "FreeVid wahi quality deta hai jo Pinterest ke paas hai. Bahut se Pins 720p ya usse kam mein upload hote hain." },
      { question: "Kya Pinterest video ka sirf gaana MP3 mein mil sakta hai?", answer: "Haan. Link paste karke Audio Only chuniye, video ki awaaz MP3 mein save ho jayegi." },
    ],
    relatedTools: ["pinterest-video-tools", "instagram-reels-downloader", "video-tools"],
    metadata: {
      title: "Pinterest Video Kaise Download Kare? HD Mein Free | FreeVid",
      description: "Pinterest video Pin aur Idea Pin bina app ke HD MP4 mein free download karein. pin.it links bhi chalte hain, iPhone aur Android dono par.",
      canonicalPath: "/hi/pinterest-video-kaise-download-kare/",
    },
  },
};
