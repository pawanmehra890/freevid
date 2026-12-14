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
  "video-download-karne-ki-website",
  "twitter-video-kaise-download-kare",
  "reel-ka-gaana-naam-kaise-pata-kare",
  "iphone-video-files-se-photos",
  "reel-ka-link-kaise-copy-kare",
  "android-downloaded-video-kahan",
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["1080p Full HD MP4", "720p HD MP4", "320kbps MP3 ऑडियो", "HD थंबनेल"],
    instructions: [
      "YouTube ऐप या ब्राउज़र से किसी भी वीडियो का लिंक कॉपी करें।",
      "ऊपर बॉक्स में लिंक पेस्ट करें और Download बटन दबाएं।",
      "1080p Full HD MP4 या Audio Only (MP3) चुनकर सीधे फोन या PC में सेव करें।",
    ],
    guide: [
      "इस पेज से YouTube के पब्लिक वीडियो MP4 में 1080p, 720p या 480p क्वालिटी में सेव होते हैं, या सिर्फ़ MP3 ऑडियो। Shorts के लिए YouTube Shorts पेज और सिर्फ़ गाने के लिए YouTube to MP3 पेज बेहतर है, क्योंकि वहाँ फ़ाइल छोटी और सीधी मिलती है।",
      "FreeVid YouTube की पब्लिक वीडियो और ऑडियो स्ट्रीम लेकर एक MP4 बनाता है, इसलिए वीडियो फ़ोन की गैलरी या VLC में आवाज़ के साथ चलता है। क्वालिटी जितनी ज़्यादा, फ़ाइल उतनी बड़ी: 10 मिनट का वीडियो 1080p में लगभग 100–200 MB और 720p में 40–80 MB का होता है।",
      "प्राइवेट, मेंबर्स-ओनली, एज-रिस्ट्रिक्टेड वीडियो और चल रही लाइव स्ट्रीम डाउनलोड नहीं होती। YouTube कभी-कभी थोड़ी देर के लिए रिक्वेस्ट रोक देता है; डाउनलोड फ़ेल हो तो कुछ मिनट बाद दोबारा कोशिश करें। डाउनलोड के बाद Android में फ़ाइल Downloads फ़ोल्डर और गैलरी में मिलती है। iPhone पर Safari फ़ाइल को Files ऐप के Downloads में रखता है; वहाँ फ़ाइल खोलकर Share → Save Video दबाएँ, तब वह Photos में आ जाएगी।",
      "वीडियो अपने ऑफ़लाइन देखने के लिए सेव करें। किसी और का वीडियो अपने चैनल पर दोबारा अपलोड करना कॉपीराइट और YouTube के नियमों के ख़िलाफ़ है।",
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
      { question: "1080p ऑप्शन क्यों नहीं दिख रहा?", answer: "अगर क्रिएटर ने वीडियो 720p में अपलोड किया है तो 1080p नहीं मिलेगा। FreeVid वही क्वालिटी देता है जो YouTube पर है।" },
      { question: "डाउनलोड फ़ेल हो गया, क्या करें?", answer: "वीडियो पब्लिक है या नहीं, जाँचें। पब्लिक है तो 2–5 मिनट बाद दोबारा कोशिश करें, YouTube कभी-कभी थोड़ी देर रोक लगाता है।" },
      { question: "बहुत लंबा वीडियो डाउनलोड हो सकता है?", answer: "हाँ, लेकिन 1 घंटे से लंबे वीडियो को तैयार होने में समय लगता है। 720p चुनने से जल्दी होता है।" },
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["1080p HD Shorts MP4", "720p MP4", "320kbps MP3"],
    instructions: [
      "YouTube Shorts के Share बटन पर क्लिक करके लिंक कॉपी करें।",
      "ऊपर FreeVid बॉक्स में लिंक पेस्ट करें और Download दबाएं।",
      "Save to Device दबाकर Short वीडियो सीधे फोन गैलरी में सेव करें।",
    ],
    guide: [
      "YouTube Shorts 3 मिनट तक के वर्टिकल वीडियो होते हैं। FreeVid उन्हें ओरिजिनल 9:16 साइज़ में सेव करता है, इसलिए फ़ाइल फ़ोन स्क्रीन पर पूरी दिखती है और बिना क्रॉप किए WhatsApp स्टेटस या Reel में लग सकती है।",
      "Shorts का लिंक youtube.com/shorts/... जैसा होता है; YouTube ऐप में Short पर Share → Copy link से मिलता है। youtu.be वाले छोटे लिंक भी चलते हैं। ज़्यादातर Shorts 1080×1920 में होते हैं, और FreeVid सबसे अच्छी उपलब्ध क्वालिटी देता है।",
      "डाउनलोड के बाद Android में फ़ाइल Downloads फ़ोल्डर और गैलरी में मिलती है। iPhone पर Safari फ़ाइल को Files ऐप के Downloads में रखता है; वहाँ फ़ाइल खोलकर Share → Save Video दबाएँ, तब वह Photos में आ जाएगी। Shorts में लगा म्यूज़िक अक्सर कॉपीराइट वाला होता है, इसलिए डाउनलोड अपने इस्तेमाल के लिए रखें।",
    ],
    faqs: [
      {
        question: "YouTube Shorts गैलरी में कैसे सेव करें?",
        answer:
          "Short का URL ऊपर पेस्ट करके Download दबाएं और प्रीव्यू आने पर Save to Device पर टैप करें।",
      },
      { question: "Short आवाज़ के साथ डाउनलोड होगा?", answer: "हाँ, ऑडियो MP4 में जुड़ा होता है, गैलरी में चलाते ही आवाज़ आती है।" },
      { question: "Short का सिर्फ़ गाना मिल सकता है?", answer: "हाँ, Audio Only चुनें — Short की आवाज़ MP3 में सेव हो जाएगी।" },
      { question: "वीडियो क्रॉप तो नहीं होगा?", answer: "नहीं, Short अपने ओरिजिनल वर्टिकल 9:16 साइज़ में ही सेव होता है।" },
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["320kbps MP3", "M4A ऑडियो"],
    instructions: [
      "YouTube वीडियो या गाने का लिंक कॉपी करें।",
      "ऊपर पेस्ट बॉक्स में डालें और Audio Only / MP3 चुनें।",
      "कुछ सेकंड में 320kbps MP3 फाइल डाउनलोड हो जाएगी।",
    ],
    guide: [
      "लेक्चर, पॉडकास्ट, इंटरव्यू या भजन जैसे वीडियो सिर्फ़ सुनने के लिए MP3 सबसे अच्छा है: फ़ाइल वीडियो से 10–20 गुना छोटी होती है और स्क्रीन बंद करके भी चलती है। लिंक पेस्ट करें, Audio Only पहले से चुना होता है।",
      "320kbps चुनने से आवाज़ ओरिजिनल से बेहतर नहीं होती — YouTube का ऑडियो आम तौर पर 128–160kbps होता है — लेकिन कन्वर्ट करते समय क्वालिटी और ख़राब नहीं होती। रिंगटोन बनानी हो तो MP3 को 20–30 सेकंड का करके फ़ोन की रिंगटोन सेटिंग में लगाएँ।",
      "MP3 Android में Downloads फ़ोल्डर में और iPhone पर Files → Downloads में मिलता है। YouTube के ज़्यादातर गाने कॉपीराइट वाले होते हैं; MP3 अपने सुनने के लिए रखें।",
    ],
    faqs: [
      {
        question: "क्या YouTube से MP3 डाउनलोड करने के लिए कोई सॉफ्टवेयर चाहिए?",
        answer:
          "नहीं, FreeVid सीधे ब्राउज़र में काम करता है और 320kbps तक क्लियर MP3 देता है।",
      },
      { question: "क्या पूरी प्लेलिस्ट MP3 में हो सकती है?", answer: "अभी नहीं। एक बार में एक वीडियो का लिंक पेस्ट करें।" },
      { question: "320kbps से क्वालिटी बढ़ जाती है?", answer: "नहीं, बस कन्वर्ट करते समय नुकसान नहीं होता। ओरिजिनल YouTube ऑडियो से बेहतर आवाज़ नहीं बन सकती।" },
      { question: "MP3 फ़ोन में कहाँ मिलेगा?", answer: "Android में Downloads फ़ोल्डर में, iPhone पर Files → Downloads में।" },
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["1080p HD Reels MP4", "Reels MP3 ऑडियो"],
    instructions: [
      "Instagram ऐप में Reel के Share / Link बटन से URL कॉपी करें।",
      "ऊपर FreeVid बॉक्स में लिंक पेस्ट करके Download दबाएं।",
      "Save to Device पर क्लिक करें — Reel ऑडियो के साथ सेव हो जाएगी।",
    ],
    guide: [
      "इस पेज से पब्लिक Instagram Reel HD MP4 में आवाज़ के साथ सेव होती है। Instagram का 'Save' बटन सिर्फ़ ऐप के अंदर बुकमार्क करता है; असली फ़ाइल चाहिए तो Reel का लिंक कॉपी करके यहाँ पेस्ट करें।",
      "Reel पर पेपर-प्लेन (Share) → Copy link दबाएँ; लिंक instagram.com/reel/... जैसा होगा। FreeVid अपना कोई वॉटरमार्क नहीं लगाता। अगर Instagram ने किसी Reel का म्यूज़िक आपके देश में म्यूट किया है, तो डाउनलोड में भी आवाज़ नहीं होगी।",
      "डाउनलोड के बाद Android में फ़ाइल Downloads फ़ोल्डर और गैलरी में मिलती है। iPhone पर Safari फ़ाइल को Files ऐप के Downloads में रखता है; वहाँ फ़ाइल खोलकर Share → Save Video दबाएँ, तब वह Photos में आ जाएगी। प्राइवेट अकाउंट की Reels और Stories डाउनलोड नहीं होतीं। किसी की Reel दोबारा पोस्ट करनी हो तो क्रिएटर से इजाज़त लें और क्रेडिट ज़रूर दें।",
    ],
    faqs: [
      {
        question: "Instagram Reels बिना किसी ऐप के गैलरी में कैसे सेव करें?",
        answer:
          "Reel का लिंक कॉपी करके FreeVid में पेस्ट करें। FreeVid बिना लॉगिन के HD वीडियो और साउंड के साथ सेव करने देता है।",
      },
      { question: "Reel गैलरी में नहीं दिख रही?", answer: "iPhone पर Files → Downloads से Share → Save Video करें; Android पर Chrome मेन्यू → Downloads देखें।" },
      { question: "क्या Reel पर वॉटरमार्क आता है?", answer: "नहीं, FreeVid कोई लोगो नहीं लगाता। Instagram के अपने Download बटन से ही वॉटरमार्क लगता है।" },
      { question: "प्राइवेट Reel डाउनलोड होगी?", answer: "नहीं, सिर्फ़ पब्लिक अकाउंट की Reels डाउनलोड होती हैं।" },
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["HD MP4 (No Watermark)", "MP3 ऑडियो"],
    instructions: [
      "TikTok वीडियो का लिंक कॉपी करें।",
      "ऊपर बॉक्स में पेस्ट करके Download पर क्लिक करें।",
      "बिना वॉटरमार्क HD MP4 वीडियो सेव करें।",
    ],
    guide: [
      "TikTok के अपने 'Save video' से वीडियो पर चलता हुआ यूज़रनेम वॉटरमार्क लग जाता है। FreeVid TikTok का साफ़ वर्ज़न उठाता है जब TikTok उसे देता है, इसलिए वीडियो बिना ओवरले के मिलता है।",
      "लंबा लिंक (tiktok.com/@user/video/...) और छोटा vm.tiktok.com लिंक दोनों चलते हैं। फ़ोटो स्लाइडशो अभी सपोर्ट नहीं है, सिर्फ़ वीडियो। TikTok भारत में बंद है, लेकिन पब्लिक वीडियो का लिंक हो तो डाउनलोड हो जाता है।",
      "डाउनलोड के बाद Android में फ़ाइल Downloads फ़ोल्डर और गैलरी में मिलती है। iPhone पर Safari फ़ाइल को Files ऐप के Downloads में रखता है; वहाँ फ़ाइल खोलकर Share → Save Video दबाएँ, तब वह Photos में आ जाएगी। वॉटरमार्क हटाने से क्रिएटर का हक़ ख़त्म नहीं होता — शेयर करते समय उनका नाम दें।",
    ],
    faqs: [
      {
        question: "क्या TikTok वीडियो बिना वॉटरमार्क डाउनलोड होते हैं?",
        answer:
          "हाँ, FreeVid पब्लिक TikTok वीडियो को बिना वॉटरमार्क के HD MP4 में सेव करता है।",
      },
      { question: "हर वीडियो बिना वॉटरमार्क मिलेगा?", answer: "जब TikTok साफ़ वर्ज़न देता है तब हाँ। कुछ वीडियो का सिर्फ़ वॉटरमार्क वाला वर्ज़न ही होता है।" },
      { question: "vm.tiktok.com लिंक चलेगा?", answer: "हाँ, छोटे लिंक सीधे पेस्ट करें।" },
      { question: "TikTok का गाना MP3 में मिल सकता है?", answer: "हाँ, Audio Only चुनें या TikTok to MP3 पेज इस्तेमाल करें।" },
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["1080p / 720p HD MP4", "AAC ऑडियो"],
    instructions: [
      "Facebook वीडियो या Reel के Share बटन से Copy Link दबाएं।",
      "FreeVid में लिंक पेस्ट करें और Download पर क्लिक करें।",
      "Save to Device से वीडियो सीधे फोन गैलरी में सेव करें।",
    ],
    guide: [
      "Facebook के पब्लिक वीडियो, Reels और Watch वीडियो इस पेज से HD या SD MP4 में सेव होते हैं। Facebook का 'Save video' सिर्फ़ ऐप के अंदर बुकमार्क है, फ़ोन में फ़ाइल नहीं आती।",
      "facebook.com/watch, facebook.com/reel, fb.watch और ऐप से आने वाले facebook.com/share/v/ या /share/r/ — हर तरह के लिंक चलते हैं। कोई लिंक न चले तो उसे ब्राउज़र में खोलकर एड्रेस बार का पूरा लिंक कॉपी करें।",
      "डाउनलोड के बाद Android में फ़ाइल Downloads फ़ोल्डर और गैलरी में मिलती है। iPhone पर Safari फ़ाइल को Files ऐप के Downloads में रखता है; वहाँ फ़ाइल खोलकर Share → Save Video दबाएँ, तब वह Photos में आ जाएगी। प्राइवेट प्रोफ़ाइल, फ़्रेंड्स-ओनली पोस्ट, प्राइवेट ग्रुप और Messenger के वीडियो लॉगिन के बिना नहीं दिखते, इसलिए डाउनलोड नहीं होते।",
    ],
    faqs: [
      {
        question: "क्या Facebook share/r/ Reels लिंक डाउनलोड होते हैं?",
        answer:
          "हाँ, FreeVid Facebook के सामान्य वीडियो और share/r/ Reels दोनों को ऑडियो सहित HD में डाउनलोड करता है।",
      },
      { question: "Facebook Reel भी डाउनलोड होती है?", answer: "हाँ, Reel पर Share → Copy link करके यहाँ पेस्ट करें।" },
      { question: "HD और SD में क्या फ़र्क है?", answer: "HD (720p/1080p) साफ़ दिखता है; SD छोटी फ़ाइल है जो धीमे इंटरनेट पर जल्दी डाउनलोड होती है।" },
      { question: "प्राइवेट ग्रुप का वीडियो डाउनलोड होगा?", answer: "नहीं, प्राइवेट ग्रुप के वीडियो लॉगिन के बिना नहीं खुलते।" },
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["1280×720 MaxRes JPG", "640×480 SD JPG", "480×360 HQ JPG"],
    instructions: [
      "YouTube वीडियो का लिंक कॉपी करें।",
      "ऊपर पेस्ट करें और थंबनेल निकालें दबाएं।",
      "अपनी पसंद की क्वालिटी (4K/HD) पर Download दबाएं।",
    ],
    guide: [
      "YouTube वीडियो का थंबनेल (कवर इमेज) इस पेज से HD, Full HD और जहाँ उपलब्ध हो वहाँ 4K (maxresdefault) में सेव होता है। वीडियो का लिंक पेस्ट करें, सभी उपलब्ध साइज़ दिख जाते हैं।",
      "YouTubers के लिए यह अपने पुराने थंबनेल का बैकअप लेने, या किसी ट्रेंडिंग वीडियो का डिज़ाइन देखकर आइडिया लेने में काम आता है। हर वीडियो का 4K थंबनेल नहीं होता; अगर क्रिएटर ने छोटी इमेज डाली है तो बड़ी साइज़ नहीं मिलेगी।",
      "थंबनेल किसी और का क्रिएटिव काम है — आइडिया के लिए देखें, लेकिन वही इमेज अपने वीडियो पर लगाना कॉपीराइट के ख़िलाफ़ है।",
    ],
    faqs: [
      { question: "क्या Shorts का थंबनेल भी मिलता है?", answer: "हाँ, Shorts का लिंक पेस्ट करके भी थंबनेल सेव हो जाता है।" },
      { question: "4K थंबनेल क्यों नहीं मिल रहा?", answer: "हर वीडियो में maxresdefault इमेज नहीं होती। जो सबसे बड़ी उपलब्ध है वही मिलेगी।" },
      { question: "थंबनेल कहाँ सेव होता है?", answer: "इमेज Downloads फ़ोल्डर में JPG के रूप में सेव होती है; Android गैलरी में भी दिखती है।" },
    ],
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["Video Tags", "Hashtags", "Title & Description"],
    instructions: [
      "YouTube वीडियो या Shorts का लिंक कॉपी करें।",
      "ऊपर पेस्ट करें और Tags निकालें दबाएं।",
      "1 क्लिक में सभी Tags कॉपी करें।",
    ],
    guide: [
      "इस टूल से किसी भी पब्लिक YouTube वीडियो के टैग (कीवर्ड) देखे जा सकते हैं, जो क्रिएटर ने वीडियो अपलोड करते समय डाले थे। यह YouTubers के लिए अपने टॉपिक के लोकप्रिय कीवर्ड समझने में काम आता है।",
      "टैग रैंकिंग का बहुत छोटा हिस्सा हैं; YouTube टाइटल, थंबनेल और वॉच टाइम को ज़्यादा अहमियत देता है। इसलिए टैग को आइडिया की तरह इस्तेमाल करें, किसी और के सारे टैग कॉपी-पेस्ट न करें।",
      "वीडियो का लिंक पेस्ट करें, टैग की लिस्ट आ जाती है जिसे एक क्लिक में कॉपी कर सकते हैं। कुछ वीडियो में क्रिएटर ने कोई टैग नहीं डाला होता, तब लिस्ट ख़ाली आएगी।",
    ],
    faqs: [
      { question: "टैग से वीडियो रैंक होता है?", answer: "बहुत कम। टाइटल, थंबनेल और लोग वीडियो कितना देखते हैं — ये ज़्यादा ज़रूरी हैं।" },
      { question: "टैग लिस्ट ख़ाली क्यों आई?", answer: "उस वीडियो में क्रिएटर ने कोई टैग नहीं डाला।" },
      { question: "क्या Shorts के टैग भी दिखते हैं?", answer: "हाँ, Shorts का लिंक भी काम करता है।" },
    ],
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["Full Script Text", ".TXT File", ".SRT Subtitles"],
    instructions: [
      "YouTube वीडियो का लिंक कॉपी करें।",
      "ऊपर पेस्ट करें और Transcript निकालें दबाएं।",
      "1 क्लिक में कॉपी या .TXT / .SRT डाउनलोड करें।",
    ],
    guide: [
      "YouTube वीडियो का ट्रांसक्रिप्ट (लिखा हुआ टेक्स्ट) और सबटाइटल इस पेज से निकाले जा सकते हैं — लेक्चर के नोट्स बनाने, वीडियो को पढ़कर समझने या कोई बात ढूँढने में काम आता है।",
      "ट्रांसक्रिप्ट तभी मिलता है जब वीडियो में कैप्शन हों — क्रिएटर के डाले हुए या YouTube के ऑटो-जनरेटेड। जिस वीडियो में कोई कैप्शन नहीं है, उसका ट्रांसक्रिप्ट नहीं मिलेगा। ऑटो कैप्शन में नाम और तकनीकी शब्द ग़लत हो सकते हैं।",
      "टेक्स्ट को कॉपी करके नोट्स या डॉक्यूमेंट में रख सकते हैं। किसी और का पूरा ट्रांसक्रिप्ट अपने ब्लॉग पर छापना कॉपीराइट के ख़िलाफ़ हो सकता है; अपने पढ़ने के लिए इस्तेमाल करें।",
    ],
    faqs: [
      { question: "हिंदी वीडियो का ट्रांसक्रिप्ट मिलेगा?", answer: "अगर वीडियो में हिंदी कैप्शन (ऑटो या मैनुअल) हैं तो हाँ।" },
      { question: "ट्रांसक्रिप्ट में ग़लतियाँ क्यों हैं?", answer: "ऑटो-जनरेटेड कैप्शन मशीन से बनते हैं, इसलिए नाम और कठिन शब्द ग़लत हो सकते हैं।" },
      { question: "क्या समय (timestamp) के साथ टेक्स्ट मिलता है?", answer: "हाँ, ट्रांसक्रिप्ट के हर हिस्से के साथ उसका समय भी दिखता है।" },
    ],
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["MP3 ऑडियो", "M4A ऑडियो"],
    instructions: [
      "Instagram Reel के Share बटन से Copy Link दबाएं।",
      "ऊपर बॉक्स में लिंक पेस्ट करें और Audio Only (MP3) चुनें।",
      "Download दबाएं और Reel का गाना सीधे फोन में सेव करें।",
    ],
    guide: [
      "इस पेज से Reel की आवाज़ MP3 में सेव होती है — वैसी ही जैसी Reel में सुनाई देती है, वॉइस-ओवर के साथ। पूरा ओरिजिनल गाना नहीं आता; उसका नाम जानने के लिए Reel के नीचे ऑडियो नाम पर टैप करें।",
      "रिंगटोन या WhatsApp स्टेटस के लिए MP3 को 20–30 सेकंड का कर लें। Android में Settings → Sound → Ringtone से लगती है; iPhone में GarageBand या रिंगटोन ऐप चाहिए। MP3 Android के Downloads में और iPhone पर Files → Downloads में मिलता है।",
      "अगर Reel Instagram पर भी बिना आवाज़ चल रही है, तो म्यूज़िक आपके देश में म्यूट है और MP3 ख़ाली आएगा। अपनी Reel में वही गाना लगाना हो तो Instagram का 'Use audio' बटन इस्तेमाल करें।",
    ],
    faqs: [
      {
        question: "Reel का गाना रिंगटोन या एडिटिंग के लिए MP3 में कैसे निकालें?",
        answer:
          "Reel का लिंक FreeVid में पेस्ट करके Audio Only चुनें — कुछ सेकंड में साफ MP3 फाइल मिल जाएगी।",
      },
      { question: "पूरा गाना कैसे मिलेगा?", answer: "Reel के नीचे ऑडियो नाम पर टैप करके गाने और सिंगर का नाम देखें, फिर म्यूज़िक ऐप में सुनें।" },
      { question: "MP3 ख़ाली क्यों आया?", answer: "Instagram ने उस Reel का म्यूज़िक आपके देश में म्यूट किया होगा।" },
      { question: "रिंगटोन कैसे बनाएँ?", answer: "MP3 को 20–30 सेकंड का करके Android की रिंगटोन सेटिंग में लगाएँ; iPhone पर GarageBand चाहिए।" },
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["1080p HD MP4", "Reels MP3 ऑडियो"],
    instructions: [
      "Instagram पर वीडियो या Reel का लिंक कॉपी करें।",
      "ऊपर पेस्ट बटन दबाकर लिंक डालें और Download क्लिक करें।",
      "Save to Device से सीधे iPhone Photos या Android Gallery में सेव करें।",
    ],
    guide: [
      "यह पेज Instagram के सभी पब्लिक वीडियो के लिए है: Reels, सामान्य वीडियो पोस्ट, और carousel पोस्ट के अंदर के वीडियो। पोस्ट पर Share → Copy link करके लिंक (instagram.com/p/... या /reel/...) पेस्ट करें।",
      "क्या नहीं होता: प्राइवेट अकाउंट, Stories, Highlights, प्रोफ़ाइल फ़ोटो और सिर्फ़ फ़ोटो वाले पोस्ट — Instagram ये लॉगिन के बिना नहीं दिखाता, इसलिए कोई भी ईमानदार टूल इन्हें नहीं उठा सकता। जो साइट Instagram पासवर्ड माँगे, उससे बचें।",
      "डाउनलोड के बाद Android में फ़ाइल Downloads फ़ोल्डर और गैलरी में मिलती है। iPhone पर Safari फ़ाइल को Files ऐप के Downloads में रखता है; वहाँ फ़ाइल खोलकर Share → Save Video दबाएँ, तब वह Photos में आ जाएगी।",
    ],
    faqs: [
      {
        question: "Insta Reel बिना लॉगिन के कैसे डाउनलोड करें?",
        answer:
          "FreeVid पर कोई Instagram लॉगिन या पासवर्ड नहीं लगता। बस पब्लिक Reel का लिंक पेस्ट करें और सेव करें।",
      },
      { question: "Instagram फ़ोटो डाउनलोड होती है?", answer: "अभी नहीं, सिर्फ़ वीडियो वाले पोस्ट सपोर्ट हैं।" },
      { question: "Carousel पोस्ट के वीडियो?", answer: "Carousel का लिंक पेस्ट करें — उसमें जो वीडियो है वह डाउनलोड हो जाएगा।" },
      { question: "क्या क्रिएटर को पता चलता है?", answer: "नहीं, पब्लिक वीडियो सेव करने पर Instagram कोई नोटिफ़िकेशन नहीं भेजता।" },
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["1080p / 720p HD MP4", "MP3 ऑडियो"],
    instructions: [
      "Pinterest ऐप से पिन का लिंक (pin.it या pinterest.com) कॉपी करें।",
      "FreeVid बॉक्स में पेस्ट करके Download दबाएं।",
      "Save to Device पर क्लिक करें।",
    ],
    guide: [
      "Pinterest पर वीडियो Pin को फ़ोन में सेव करने का कोई बटन नहीं होता। इस पेज पर Pin का लिंक (pinterest.com/pin/... या pin.it/...) पेस्ट करें, वीडियो MP4 में सेव हो जाता है।",
      "ज़्यादातर Pinterest वीडियो 720p में होते हैं, इसलिए 1080p ऑप्शन हमेशा नहीं मिलता। Idea Pin में वीडियो हो तो वह भी डाउनलोड होता है। फ़ोटो वाले Pin के लिए Pinterest ऐप में इमेज पर लॉन्ग-प्रेस करके Save image कर सकते हैं।",
      "डाउनलोड के बाद Android में फ़ाइल Downloads फ़ोल्डर और गैलरी में मिलती है। iPhone पर Safari फ़ाइल को Files ऐप के Downloads में रखता है; वहाँ फ़ाइल खोलकर Share → Save Video दबाएँ, तब वह Photos में आ जाएगी। बहुत से Pins असल में किसी और क्रिएटर के वीडियो होते हैं; शेयर करते समय ओरिजिनल सोर्स का क्रेडिट दें।",
    ],
    faqs: [
      {
        question: "क्या Pinterest के छोटे pin.it लिंक भी चलते हैं?",
        answer: "हाँ, pinterest.com और pin.it दोनों लिंक सपोर्टेड हैं।",
      },
      { question: "pin.it लिंक चलेगा?", answer: "हाँ, छोटे pin.it लिंक सीधे पेस्ट करें।" },
      { question: "क्वालिटी कम क्यों है?", answer: "Pinterest जो क्वालिटी रखता है वही मिलती है; बहुत से Pins 720p या उससे कम होते हैं।" },
      { question: "फ़ोटो Pin डाउनलोड होगा?", answer: "यह पेज वीडियो के लिए है। फ़ोटो के लिए Pinterest ऐप में लॉन्ग-प्रेस → Save image करें।" },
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["320kbps MP3", "Cover Art"],
    instructions: [
      "Spotify पर गाने का Share → Copy Link दबाएं।",
      "FreeVid में लिंक पेस्ट करें और Download पर क्लिक करें।",
      "MP3 ऑडियो सीधे अपने डिवाइस में सेव करें।",
    ],
    guide: [
      "Spotify के गाने सुरक्षित (protected) होते हैं और सीधे डाउनलोड नहीं होते। FreeVid आपके Spotify लिंक से गाने का नाम और सिंगर पढ़ता है और वही गाना किसी पब्लिक सोर्स से ढूँढकर MP3 बनाता है। इसलिए कभी-कभी म्यूज़िक वीडियो या लाइव जैसा थोड़ा अलग वर्ज़न मिल सकता है।",
      "एक बार में एक ट्रैक का लिंक पेस्ट करें (open.spotify.com/track/... या spotify.link/...)। प्लेलिस्ट, एल्बम और पॉडकास्ट लिंक अभी सपोर्ट नहीं हैं।",
      "अगर Spotify Premium है, तो Spotify ऐप का ऑफ़लाइन डाउनलोड सबसे साफ़ और सही वर्ज़न देता है। MP3 अपने सुनने के लिए रखें; कॉपीराइट वाले गाने बिना इजाज़त शेयर करना कई देशों में मना है।",
    ],
    faqs: [
      {
        question: "क्या Spotify गाने डाउनलोड करने के लिए Premium चाहिए?",
        answer: "नहीं, यह ब्राउज़र में बिना किसी अकाउंट या Premium के काम करता है।",
      },
      { question: "क्या यह सीधे Spotify से डाउनलोड करता है?", answer: "नहीं, Spotify लिंक से गाने का नाम लेकर पब्लिक सोर्स से वही गाना ढूँढता है।" },
      { question: "प्लेलिस्ट डाउनलोड होगी?", answer: "अभी नहीं, सिर्फ़ सिंगल ट्रैक लिंक चलते हैं।" },
      { question: "गाना थोड़ा अलग क्यों है?", answer: "कभी-कभी सबसे मिलता-जुलता वर्ज़न म्यूज़िक वीडियो या लाइव वाला होता है। सेव करने से पहले टाइटल देख लें।" },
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
    badge: "HD + Sound",
    h1: "Instagram Reel Kaise Download Kare? 1 Click Mein HD Video Save Karein",
    intro: "Kisi bhi public Instagram Reel ko sound ke saath HD MP4 mein phone ya computer mein save karein — bina app, bina login. Reel ka link copy karein, upar paste karein aur Download dabayein.",
    toolType: "platform-info",
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["HD MP4", "MP3 Audio"],
    instructions: [
      "Instagram mein Reel kholiye, paper-plane (Share) icon dabaiye aur Copy link chuniye.",
      "Link (instagram.com/reel/...) upar wale box mein paste karke Download dabaiye.",
      "Preview aane par Save to Device dabaiye — Reel phone mein save ho jayegi.",
    ],
    guide: [
      "Instagram ka 'Save' button Reel ko sirf app ke andar bookmark karta hai; phone mein koi file nahi aati, aur creator Reel hata de toh wo bhi chali jaati hai. Reel ko hamesha ke liye rakhna, internet ke bina dekhna ya WhatsApp par bhejna ho, toh use MP4 file ki tarah download karna padta hai. FreeVid public Reel ka video aur audio dono lekar ek MP4 file banata hai, isliye gallery mein chalate hi awaaz aati hai.",
      "Link copy karne ke do tarike hain. App mein Reel ke neeche paper-plane icon dabaiye aur 'Copy link' chuniye. Computer par Reel browser mein kholiye aur upar address bar se link copy kijiye. Link aisa dikhega: instagram.com/reel/... — iske aage-peeche kuch bhi extra ho (jaise ?igsh=...), tab bhi chalega.",
      "Download ke baad Android mein Reel Downloads folder aur Gallery mein milti hai. iPhone par Safari use Files app ke Downloads folder mein rakhta hai; wahan Reel kholkar Share → Save Video dabaiye, tab wo Photos mein aayegi. Laptop par file Downloads folder mein jaati hai. FreeVid apna koi watermark nahi lagata — Reel waisi hi aati hai jaisi Instagram par hai.",
      "Sirf public account ki Reels download hoti hain. Private account, Stories aur sirf photo wale post login ke bina nahi khulte, isliye koi bhi imaandaar tool unhe nahi utha sakta — aur jo site Instagram password maange, usse bachiye. Doosre ki Reel apne use ke liye save kijiye; apne account par dobara post karni ho toh creator se permission lijiye, warna post copyright ki wajah se hat sakti hai.",
    ],
    faqs: [
      { question: "Kya Reel download karne ke liye app chahiye?", answer: "Nahi. FreeVid browser mein chalta hai — Chrome ya Safari kaafi hai, na app install karna hai na login." },
      { question: "Reel download hone ke baad sound kyun nahi aa raha?", answer: "FreeVid audio ko MP4 mein jod deta hai. Agar phir bhi awaaz nahi hai, toh shayad Instagram ne us Reel ka music aapke desh mein mute kar diya hai; Instagram par bhi wo Reel bina awaaz chalegi." },
      { question: "iPhone mein Reel Photos mein kyun nahi dikh rahi?", answer: "Safari download Files app mein jaata hai. Files → Downloads mein Reel kholkar Share → Save Video dabaiye." },
      { question: "Private account ki Reel download ho sakti hai?", answer: "Nahi. Private Reels sirf followers ko login ke baad dikhti hain, isliye online tool unhe download nahi kar sakta." },
      { question: "Kya Reel ka sirf gaana mil sakta hai?", answer: "Haan. Link paste karke Audio Only chuniye, Reel ki awaaz MP3 mein save ho jayegi." },
    ],
    relatedTools: ["instagram-reels-downloader", "instagram-reels-audio-downloader", "instagram-downloader"],
    metadata: {
      title: "Instagram Reel Kaise Download Kare? HD Mein Free | FreeVid",
      description: "Instagram Reel ko sound ke saath HD MP4 mein free download karein — bina app, bina login. Android aur iPhone dono ke liye step-by-step tarika.",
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["1080p HD MP4", "Audio MP3"],
    instructions: [
      "Jis creator ki Reel save karni hai uske Share button se Copy Link karein.",
      "Link ko upar FreeVid box mein paste karke Download par click karein.",
      "Video preview aane par Save to Device dabakar gallery mein save karein.",
    ],
    guide: [
      "Kisi aur ki Reel download karne ke liye uska account public hona chahiye. Public account ki Reel ka link copy karke FreeVid mein paste kijiye — Reel aapke phone mein HD MP4 mein sound ke saath save ho jayegi, aur creator ko koi notification nahi jaata.",
      "Private account ki Reel sirf followers ko dikhti hai. Agar aap us account ko follow karte hain tab bhi online tool use download nahi kar sakta, kyunki tool aapke account se login nahi karta. Aise mein sabse sahi tarika hai creator se seedha video maang lena.",
      "Download ke baad Android mein file Downloads folder aur Gallery mein milti hai. iPhone par Safari file ko Files → Downloads mein rakhta hai; wahan file kholkar Share → Save Video dabaiye, tab wo Photos mein aayegi.",
      "Download karna aur repost karna alag baatein hain. Dusre ki Reel apne dekhne ke liye save kijiye; apne account par daalni ho toh permission lijiye aur creator ko tag kijiye. Bina credit repost karne par Instagram post hata sakta hai.",
    ],
    faqs: [
      {
        question: "Kya dusre ki Reel download karne par unhe notification jata hai?",
        answer:
          "Nahi, public Instagram Reel download karne par creator ko koi notification nahi jata aur aapko login bhi nahi karna padta.",
      },
      { question: "Kya creator ko pata chalega?", answer: "Nahi, public Reel save karne par Instagram koi notification nahi bhejta." },
      { question: "Follow kiye hue private account ki Reel?", answer: "Online tool se nahi hogi, kyunki tool aapke account se login nahi karta. Creator se video maang lijiye." },
      { question: "Dusre ki Reel repost kaise karein?", answer: "Permission lekar, caption mein creator ko tag karke. Bina credit repost karne se post hat sakti hai." },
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
    intro: "Kisi bhi public Instagram Reel ka gaana ya dialogue MP3 file mein save karein — ringtone, WhatsApp status ya editing ke liye. Link paste karein aur Audio Only chunein.",
    toolType: "audio",
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["MP3 Audio", "M4A Audio"],
    instructions: [
      "Reel par paper-plane (Share) icon dabaiye aur Copy link chuniye.",
      "Link upar paste kijiye — Audio Only pehle se chuna hota hai — aur Download dabaiye.",
      "Save to Device dabaiye, MP3 file phone mein aa jayegi.",
    ],
    guide: [
      "Reel ka gaana nikalne ka matlab hai Reel ki awaaz ko alag MP3 file mein save karna. Ye file video se 10–20 guna chhoti hoti hai, isliye ringtone banane, WhatsApp status par lagane ya kisi editing app mein background music ki tarah use karne ke liye sahi rehti hai. FreeVid public Reel ka audio track lekar use MP3 mein badal deta hai, koi app ya login nahi chahiye.",
      "Ek zaroori baat: MP3 mein wahi awaaz aati hai jo us Reel mein chal rahi hai. Agar creator ne gaane ke upar apni awaaz daali hai, toh woh bhi aayegi, aur sirf utna hi hissa milega jitna Reel mein hai, poora gaana nahi. Poora gaana jaanna ho toh Reel ke neeche audio ke naam par tap kijiye — wahan gaane aur artist ka naam dikh jaata hai, jise aap kisi music app mein sun sakte hain.",
      "Ringtone banane ke liye MP3 ko 20–30 second ka kar lijiye. Android mein Settings → Sound → Ringtone mein jaakar file chun sakte hain. iPhone mein seedha MP3 ringtone nahi banti; GarageBand ya kisi ringtone app se badalna padta hai. File Android mein Downloads folder mein aur iPhone par Files → Downloads mein milegi.",
      "Agar MP3 khaali (silent) aaye, toh ho sakta hai Instagram ne us Reel ka music aapke desh mein band kar diya ho — tab save karne ke liye awaaz hi nahi hoti. Aur agar aap wahi gaana apni Reel mein lagana chahte hain, toh downloaded MP3 upload mat kijiye; Reel par 'Use audio' dabaiye, warna copyright ki wajah se aapki Reel mute ho sakti hai.",
    ],
    faqs: [
      { question: "Kya poora original gaana milega?", answer: "Nahi, sirf utna hissa jo Reel mein chal raha hai, waisa hi jaisa Reel mein sunai deta hai. Poore gaane ke liye audio ke naam par tap karke uska title dekhiye." },
      { question: "Reel ke gaane se ringtone kaise banayein?", answer: "MP3 save karke use 20–30 second ka kar lijiye. Android mein Settings → Sound → Ringtone se lagaiye; iPhone mein GarageBand ya ringtone app chahiye." },
      { question: "Downloaded MP3 mein awaaz kyun nahi hai?", answer: "Instagram kabhi-kabhi licensed music ko kuch deshon mein mute kar deta hai. Jo Reel Instagram par bhi bina awaaz ke chal rahi hai, uska MP3 bhi khaali aayega." },
      { question: "Private account ki Reel ka gaana nikal sakte hain?", answer: "Nahi. Sirf public account ki Reels kaam karti hain, kyunki private Reels login ke bina nahi dikhti." },
      { question: "Kya ye gaana apni Reel mein use kar sakte hain?", answer: "Instagram ke andar 'Use audio' button se lagaiye. Downloaded song upload karne par Reel mute ho sakti hai." },
    ],
    relatedTools: ["instagram-reels-audio-downloader", "instagram-reels-downloader", "tiktok-to-mp3"],
    metadata: {
      title: "Reel Ka Gaana Kaise Nikale? MP3 Mein Free Download | FreeVid",
      description: "Instagram Reel ka gaana ya dialogue MP3 mein free nikaalein — ringtone, status aur editing ke liye. Bina app, bina login, iPhone aur Android par.",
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["320kbps MP3", "M4A Audio"],
    instructions: [
      "Reel ke Share → Copy Link se URL copy karein.",
      "Upar paste karke Audio Only (MP3) par click karein.",
      "Audio file ko phone ya PC mein save karein.",
    ],
    guide: [
      "Reel ka audio MP3 mein save karne se file chhoti ho jaati hai aur ringtone, status ya editing mein aasani se lagti hai. Reel ka link paste kijiye, Audio Only chuniye aur MP3 download kijiye.",
      "320kbps chunne se awaaz original se behtar nahi banti; Reel ka audio jis quality mein hai wahi milta hai, bas convert karte waqt aur kharab nahi hota. MP3 mein wahi hissa aata hai jo Reel mein hai — poora gaana nahi.",
      "Android mein MP3 Downloads folder mein, aur iPhone par Files → Downloads mein milta hai. Agar Reel Instagram par bina awaaz chal rahi hai, toh music mute hai aur MP3 bhi khaali aayega.",
    ],
    faqs: [
      {
        question: "Kya iPhone aur Android dono par Reels MP3 download hota hai?",
        answer: "Haan, Safari aur Chrome dono browsers mein smoothly save hota hai.",
      },
      { question: "320kbps se awaaz behtar hogi?", answer: "Nahi, original Reel audio jaisi hi rahegi; bas convert karte waqt nuksaan nahi hoga." },
      { question: "Poora gaana milega?", answer: "Nahi, sirf Reel wala hissa. Poore gaane ke liye audio naam par tap karke title dekhiye." },
      { question: "MP3 khaali kyun aaya?", answer: "Instagram ne Reel ka music aapke desh mein mute kiya hoga." },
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["1080p HD MP4", "AAC Audio"],
    instructions: [
      "Instagram Reel ka link copy karein.",
      "FreeVid par Paste dabayein aur Download karein.",
      "Video preview ke niche Save to Device button dabakar Gallery/Photos mein save karein.",
    ],
    guide: [
      "Instagram ka 'Save' (bookmark) button Reel ko sirf app ke Saved folder mein rakhta hai, Gallery mein nahi. Gallery mein laane ke liye Reel ko file ki tarah download karna padta hai: link copy kijiye, FreeVid mein paste kijiye, Download dabaiye.",
      "Android par file Downloads folder mein jaati hai aur Gallery mein khud dikh jaati hai. Na dikhe toh Gallery app band karke kholiye, ya Google Photos mein Library → Download dekhiye.",
      "iPhone par Safari se download hui Reel Files → Downloads mein hoti hai. Use kholkar Share → Save Video dabaiye, tab wo Photos (Gallery) mein aati hai. Ek saath kai Reels ho toh Downloads mein Select dabakar sab ek saath save kijiye.",
    ],
    faqs: [
      {
        question: "iPhone par Reel Photos app mein save kyon nahi hoti kuch sites se?",
        answer:
          "Kuch sites broken blob tab kholti hain. FreeVid inline preview aur native Save to Device button deta hai jo seedha Photos/Files mein save karta hai.",
      },
      { question: "Instagram Save button se Gallery mein kyun nahi aati?", answer: "Wo sirf app ke andar bookmark hai, phone mein file nahi banti." },
      { question: "iPhone mein Reel Photos mein kaise laayein?", answer: "Files → Downloads mein Reel kholkar Share → Save Video dabaiye." },
      { question: "Android Gallery mein nahi dikh rahi?", answer: "Gallery band karke kholiye ya Chrome menu → Downloads mein file dekhiye." },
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
    badge: "Bina Logo",
    h1: "Reel Download Without Watermark – Bina Instagram Logo Ke HD Mein Save Karein",
    intro: "Instagram ke apne Download button se Reel save karne par us par Instagram logo aur username ka watermark lag jaata hai. Link se download karne par Reel saaf, bina logo ke HD MP4 mein milti hai.",
    toolType: "platform-info",
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["HD MP4 (no watermark)", "MP3 Audio"],
    instructions: [
      "Reel par paper-plane (Share) icon dabaiye aur Copy link chuniye (Download nahi).",
      "Link upar paste karke Download dabaiye.",
      "Save to Device dabaiye — Reel bina Instagram watermark ke save ho jayegi.",
    ],
    guide: [
      "Watermark kahan se aata hai? Instagram app mein kuch public Reels par Share menu mein 'Download' option hota hai. Ise dabane par Instagram Reel ke upar apna logo aur creator ka username chipka deta hai, aur aakhir mein ek Instagram end-screen bhi jod deta hai. Isi ko log 'watermark' kehte hain. Ye Instagram jaan-boojh kar lagata hai, taaki video jahan bhi jaaye, wahan Instagram ka naam dikhe.",
      "Link se download karne par ye nahi hota. Jab aap Reel ka link copy karke FreeVid mein paste karte hain, toh tool Instagram par chal rahi asli video file uthata hai — wahi jo app mein chalti hai — isliye usme alag se logo ya end-screen nahi hota. FreeVid khud bhi apna koi logo nahi lagata. Haan, agar creator ne apni video mein khud text, naam ya logo daala hai, toh wo video ka hissa hai aur waisa hi rahega.",
      "Quality ke liye: Instagram zyada tar Reels 720p ya 1080p mein rakhta hai. FreeVid sabse achhi available quality deta hai, sound ke saath. Android mein file Downloads/Gallery mein, aur iPhone par Files → Downloads mein jaati hai (wahan se Share → Save Video karke Photos mein laaiye).",
      "Ek zaroori baat: watermark hatana copyright hatana nahi hai. Kisi aur ki Reel bina logo ke download karke apne account par apni bata kar post karna galat hai, aur Instagram aisi posts ko copyright report par hata sakta hai. Reel apne dekhne ke liye rakhiye, ya repost karni ho toh creator se permission lekar unka naam zaroor dijiye.",
    ],
    faqs: [
      { question: "Instagram Reel par watermark kyun aata hai?", answer: "Instagram ke apne Download button se save karne par Instagram logo aur username jod deta hai. Link se download karne par ye nahi lagta." },
      { question: "Kya FreeVid apna watermark lagata hai?", answer: "Nahi. FreeVid Reel waisi hi deta hai jaisi Instagram par chal rahi hai, koi logo nahi jodta." },
      { question: "Video par creator ka naam likha hai, wo hatega?", answer: "Nahi. Agar creator ne khud video mein text ya naam daala hai, toh wo video ka hissa hai aur download mein bhi rahega." },
      { question: "Bina watermark wali Reel apne account par post kar sakte hain?", answer: "Sirf creator ki permission ke saath aur unka credit dekar. Warna copyright ki wajah se post hat sakti hai." },
      { question: "Private account ki Reel bina watermark download hogi?", answer: "Nahi. Private Reels login ke bina nahi khulti, isliye download hi nahi hoti." },
    ],
    relatedTools: ["instagram-reels-downloader", "tiktok-downloader", "instagram-reels-audio-downloader"],
    metadata: {
      title: "Reel Download Without Watermark – Bina Logo HD | FreeVid",
      description: "Instagram ke Download button se Reel par watermark kyun lagta hai, aur link se Reel bina logo ke HD MP4 mein kaise save karein. Free, bina app.",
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
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["1080p HD MP4", "PWA App Shortcut"],
    instructions: [
      "Chrome ya Safari mein FreeVid kholein (Add to Home Screen se app jaisa use kar sakte hain).",
      "Reel link paste karein aur Download dabayein.",
      "Save to Device se video gallery mein save karein.",
    ],
    guide: [
      "Reel download karne ke liye alag app ki zaroorat nahi hai. Play Store ki kai 'Reel downloader' apps contacts, files aur notifications ki permission maangti hain, screen par bahut ads dikhati hain, aur kuch to Instagram login maangti hain — jisse account ka khatra hota hai.",
      "Browser wala tarika zyada safe hai: Chrome ya Safari mein FreeVid kholiye, Reel ka link paste kijiye aur Download dabaiye. Na kuch install, na permission, na login. Baar-baar use karna ho toh FreeVid ko 'Add to Home screen' karke app ki tarah icon bana sakte hain.",
      "Download ke baad Android mein file Downloads folder aur Gallery mein milti hai. iPhone par Safari file ko Files → Downloads mein rakhta hai; wahan file kholkar Share → Save Video dabaiye, tab wo Photos mein aayegi. Koi bhi app ya site jo Instagram password maange, use kabhi mat dijiye.",
    ],
    faqs: [
      {
        question: "Kya FreeVid ko phone mein app ki tarah install kar sakte hain?",
        answer:
          "Haan! Chrome mein Add to Home Screen / Install App dabane par FreeVid PWA ki tarah install ho jata hai aur Instagram Share menu mein bhi dikhta hai.",
      },
      { question: "Kya Reel download app safe hain?", answer: "Kuch theek hain, lekin kai bahut permissions aur login maangti hain. Browser wala tarika bina install ke zyada safe hai." },
      { question: "FreeVid ko app jaisa kaise banayein?", answer: "Chrome mein ⋮ → Add to Home screen (iPhone Safari mein Share → Add to Home Screen) dabaiye." },
      { question: "Kya app Instagram password maangti hai?", answer: "Achhi app ya site kabhi password nahi maangti. Maange toh turant band kijiye." },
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
    badge: "Sahi Tarika",
    h1: "Instagram Story Kaise Download Kare – Kya Possible Hai, Kya Nahi",
    intro: "Instagram Story download karne ke sahi aur safe tarike: apni Story kaise save karein, doosre ki Story mein dikh rahi Reel kaise download karein, aur kin sites se bachna chahiye.",
    toolType: "platform-info",
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["HD MP4 (Reels/posts)", "MP3 Audio"],
    instructions: [
      "Apni Story: Profile → menu (☰) → Archive → Story kholiye → ⋯ → Save video.",
      "Story mein kisi Reel ya post ka card ho, toh us par tap karke Reel kholiye aur Share → Copy link kijiye.",
      "Wo Reel link upar paste karke Download dabaiye — Reel HD mein save ho jayegi.",
    ],
    guide: [
      "Seedhi baat pehle: kisi doosre ki Instagram Story ko link paste karke download karna FreeVid se possible nahi hai, aur kisi bhi imaandaar online tool se nahi. Stories sirf logged-in users ko dikhti hain, aur koi bhi achha tool aapke Instagram account se login nahi karta. Jo sites 'anonymous story viewer' ya 'story download bina login' ka daawa karti hain, unme se kai aapka Instagram password maangti hain ya bahut saare redirect ads chalati hain — wahan password kabhi mat daaliye.",
      "Apni khud ki Story save karna aasaan hai. Profile par jaakar menu (☰) → Archive kholiye; wahan aapki purani Stories hoti hain. Story kholkar ⋯ dabaiye aur Save video chuniye. Aage se apne aap save karne ke liye Settings mein Archiving and downloading → 'Save story to gallery' on kar dijiye, phir har Story post karte hi phone mein bhi aa jayegi.",
      "Doosre ki Story mein agar koi Reel ya post share ki gayi hai (Story par uska chhota card dikhta hai), toh us card par tap karke original Reel kholiye. Ab Share → Copy link karke wo link FreeVid mein paste kijiye — Reel sound ke saath HD MP4 mein download ho jayegi, kyunki public Reels bina login ke khulti hain.",
      "Highlights bhi Stories hi hoti hain, isliye unpar bhi yahi niyam lagta hai. Agar kisi dost ki Story ka video chahiye, toh sabse aasaan aur sahi tarika hai unse seedha video bhejne ko kehna. Kisi ki Story bina permission save karke share karna unki privacy ke khilaaf ho sakta hai.",
    ],
    faqs: [
      { question: "Kya FreeVid se Instagram Story download hoti hai?", answer: "Nahi. Stories ke liye login chahiye, aur FreeVid kabhi aapka Instagram login nahi maangta. Story mein dikh rahi public Reel ka link zaroor download ho sakta hai." },
      { question: "Apni purani Story phone mein kaise save karein?", answer: "Profile → menu → Archive mein Story kholkar ⋯ → Save video dabaiye. Aage ke liye 'Save story to gallery' setting on kar dijiye." },
      { question: "Story download karne wali sites safe hain?", answer: "Jo site Instagram password maange, wo bilkul safe nahi. Password dene se account hack hone ka khatra hai." },
      { question: "Highlights download ho sakti hain?", answer: "Highlights bhi Stories hi hain, isliye link se download nahi hoti. Apni Highlights aap Archive se save kar sakte hain." },
      { question: "Story mein share ki gayi Reel kaise download karein?", answer: "Story par Reel ke card par tap karke Reel kholiye, Copy link kijiye aur FreeVid mein paste kijiye." },
    ],
    relatedTools: ["instagram-reels-downloader", "instagram-downloader", "instagram-reels-audio-downloader"],
    metadata: {
      title: "Instagram Story Kaise Download Kare – Safe Tarika | FreeVid",
      description: "Instagram Story download karne ke safe tarike: apni Story Archive se save karein, Story mein share hui Reel download karein, aur password scams se bachein.",
      canonicalPath: "/hi/instagram-story-download-kaise-kare/",
    },
  },

  "reel-download-nahi-ho-raha": {
    slug: "reel-download-nahi-ho-raha",
    platform: "instagram",
    name: "Instagram Reel Download Nahi Ho Raha",
    badge: "6 Solution",
    h1: "Instagram Reel Download Nahi Ho Raha? Ye 6 Cheezein Check Karein",
    intro: "Reel download nahi ho rahi, sound nahi aa raha, ya file gallery mein nahi dikh rahi? Har problem ki wajah aur uska aasan solution yahan hai.",
    toolType: "platform-info",
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["HD MP4", "MP3 Audio"],
    instructions: [
      "Reel ka link dobara Share → Copy link se copy kijiye aur upar paste kijiye.",
      "Agar error aaye toh neeche di gayi 6 wajahon mein se apni problem dhoondhiye.",
      "Theek karke dobara Download dabaiye — zyada tar Reels pehli ya doosri baar mein save ho jaati hain.",
    ],
    guide: [
      "1) Account private hai: sabse aam wajah yahi hai. Private account ki Reels sirf followers ko login ke baad dikhti hain, isliye koi bhi online tool unhe nahi utha sakta. Check karne ka tarika: Reel ka link browser ke incognito/private window mein kholiye. Agar wahan login maange, toh Reel private hai. 2) Link galat ya adhoora hai: kabhi-kabhi copy karte waqt sirf profile ka link aa jaata hai. Link mein '/reel/' ya '/p/' hona chahiye; dobara Share → Copy link se copy kijiye.",
      "3) Reel delete ho gayi ya hide hai: agar creator ne Reel hata di, archive kar di, ya aapke desh mein band hai, toh wo download nahi hogi. Instagram app mein khud kholkar dekhiye ki Reel chal rahi hai ya nahi. 4) Instagram ne thodi der ke liye rok lagayi hai: kabhi-kabhi Instagram ek saath bahut requests aane par kuch minute ke liye block karta hai. 2–5 minute baad dobara try kijiye.",
      "5) Download hua lekin sound nahi hai: Instagram kuch deshon mein licensed gaane mute kar deta hai. Agar Instagram app mein bhi Reel bina awaaz chal rahi hai, toh download mein bhi awaaz nahi hogi — save karne ke liye audio hi nahi hai. Agar app mein awaaz hai par file mein nahi, toh file VLC jaise player mein chalaiye ya 720p option se dobara download kijiye.",
      "6) Download hua lekin gallery mein nahi dikh raha: iPhone par Safari file ko Files → Downloads mein rakhta hai; wahan se Share → Save Video karke Photos mein laaiye. Android par Files/My Files app mein Downloads folder dekhiye, ya Gallery app ko band karke dobara kholiye. Agar phir bhi na mile, toh Chrome ke menu (⋮) → Downloads mein file ka naam aur location dikh jaati hai.",
    ],
    faqs: [
      { question: "Reel download karte waqt error kyun aata hai?", answer: "Zyada tar Reel private hoti hai ya link galat copy hua hota hai. Incognito window mein link kholkar check kijiye aur Share → Copy link se dobara copy kijiye." },
      { question: "Kal tak download ho raha tha, aaj nahi ho raha?", answer: "Instagram kabhi-kabhi kuch minute ke liye requests rok deta hai. 2–5 minute baad dobara try kijiye." },
      { question: "Downloaded Reel mein awaaz kyun nahi hai?", answer: "Instagram ne us Reel ka music aapke desh mein mute kiya ho sakta hai. Agar app mein bhi awaaz nahi hai, toh file mein bhi nahi aayegi." },
      { question: "Reel download hui par gallery mein nahi mil rahi?", answer: "iPhone par Files → Downloads dekhiye; Android par Chrome menu → Downloads mein file ki location milegi." },
      { question: "Kya Story ya photo post bhi isi tarah download hogi?", answer: "Nahi. Stories aur sirf photo wale post login ke bina nahi khulte, isliye FreeVid unhe download nahi kar sakta." },
    ],
    relatedTools: ["instagram-reels-downloader", "instagram-downloader", "instagram-reels-audio-downloader"],
    metadata: {
      title: "Instagram Reel Download Nahi Ho Raha? 6 Solution | FreeVid",
      description: "Reel download nahi ho rahi, sound nahi aa raha ya gallery mein nahi dikh rahi? 6 aam wajahen aur unke aasan solution, Android aur iPhone dono ke liye.",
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

  "video-download-karne-ki-website": {
    slug: "video-download-karne-ki-website",
    platform: "general",
    name: "Video Download Karne Ki Website",
    badge: "Free • Bina App",
    h1: "Video Download Karne Ki Website – Free, Fast, Bina App",
    intro: "Ek hi website se Instagram Reels, Facebook, Pinterest, X, Threads aur Dailymotion ke public video HD MP4 ya MP3 mein save karein. Link paste karein, site khud pehchaan legi.",
    toolType: "platform-info",
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["HD MP4", "MP3 Audio"],
    instructions: [
      "Jis video ko save karna hai, uske Share button se Copy link karein.",
      "Link upar wale box mein paste karke Download dabayein — kaunsi site ka link hai, FreeVid khud samajh leta hai.",
      "Quality ya Audio Only chunein aur Save to Device dabayein.",
    ],
    guide: [
      "Video download karne ki website ka matlab hai aisa online tool jo browser mein hi chalta hai, jisme koi app install nahi karna padta. Iska sabse bada fayda ye hai ki phone ki storage aur permissions bachti hain: bahut si 'video downloader' apps contacts, files aur notifications ki permission maangti hain aur screen par ads bhar deti hain. Website mein bas link paste karna hota hai aur file seedha aapke Downloads mein aa jaati hai.",
      "FreeVid ek hi box se kai sites ke link leta hai: Instagram Reels aur video posts, Facebook video aur Reels, Pinterest video Pins, X (Twitter) ke video aur GIF, Threads ke video, Dailymotion aur YouTube Shorts. Spotify ke track link par FreeVid wahi gaana kisi public source se dhoondh kar MP3 banata hai. Har site ke liye alag page par us site ki tips bhi likhi hain.",
      "Achhi download website pehchanne ke 3 tareeke: (1) woh kabhi aapka Instagram ya Facebook password nahi maangti — koi bhi site jo login maange, usse bachiye; (2) download button ke aas-paas nakli 'Download' wale ads nahi hote; (3) woh saaf batati hai ki kya download nahi ho sakta. Private account, Stories, private groups aur live stream kisi bhi online tool se download nahi hote, kyunki woh login ke bina dikhte hi nahi.",
      "Download hone ke baad Android mein file Downloads folder aur Gallery mein milti hai. iPhone par Safari file ko Files → Downloads mein rakhta hai; video kholkar Share → Save Video dabaiye. Doosron ke video apne use ke liye save kijiye; dobara post karna ho toh creator se permission lijiye.",
    ],
    faqs: [
      { question: "Kya video download karne ke liye app zaroori hai?", answer: "Nahi. FreeVid jaisi website browser mein chalti hai, Chrome ya Safari kaafi hai. App ki tarah permissions bhi nahi maangti." },
      { question: "Ek hi website se kaun-kaun si sites ke video download ho sakte hain?", answer: "FreeVid par Instagram, Facebook, Pinterest, X (Twitter), Threads, Dailymotion aur YouTube Shorts ke public video, aur Spotify track ke link chalte hain." },
      { question: "Kya ye website free hai?", answer: "Haan, FreeVid bilkul free hai aur koi sign-up nahi chahiye. Site ads se chalti hai." },
      { question: "Private ya Story video download kyun nahi hota?", answer: "Private account, Instagram Stories aur private groups ke video login ke bina nahi dikhte, isliye koi bhi online tool unhe download nahi kar sakta." },
      { question: "Website password maange toh kya karein?", answer: "Kabhi password mat dijiye. Video download ke liye sirf link chahiye hota hai; password maangne wali site se account hack hone ka khatra hai." },
    ],
    relatedTools: ["video-tools", "instagram-reels-downloader", "facebook-video-tools"],
    metadata: {
      title: "Video Download Karne Ki Website – Free, Bina App | FreeVid",
      description: "Ek website se Instagram, Facebook, Pinterest, X aur Threads ke video HD MP4 ya MP3 mein free download karein. Na app, na login, na password.",
      canonicalPath: "/hi/video-download-karne-ki-website/",
    },
  },
  "twitter-video-kaise-download-kare": {
    slug: "twitter-video-kaise-download-kare",
    platform: "x",
    name: "Twitter (X) Video Kaise Download Kare",
    badge: "HD MP4 + GIF",
    h1: "Twitter (X) Video Kaise Download Kare – HD Mein Free",
    intro: "X (Twitter) ke public post ka video ya GIF bina app ke HD MP4 mein save karein. Post ka link copy karein, upar paste karein aur quality chunein.",
    toolType: "platform-info",
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["HD MP4", "SD MP4", "GIF as MP4", "MP3 Audio"],
    instructions: [
      "Post par Share icon dabaiye aur Copy link chuniye.",
      "Link (x.com/... ya twitter.com/...) upar paste karke Download dabaiye.",
      "Quality chuniye aur Save to Device dabaiye.",
    ],
    guide: [
      "X (pehle Twitter) par videos ko save karne ka koi seedha button nahi hai, aur 'Bookmark' sirf app ke andar post ko rakhta hai. FreeVid public post ka link padhta hai aur X ne jo alag-alag size ke video rakhe hain, unki list dikhata hai. Sabse badi quality chuniye agar achhi screen par dekhna hai, ya chhoti file chuniye agar WhatsApp par bhejna hai.",
      "Purane twitter.com aur naye x.com dono link chalte hain. Link copy karne ke liye post par Share icon (upar ki taraf teer) dabaiye aur Copy link chuniye. Agar ek post mein kai video hain, toh pehla video save hota hai.",
      "X par jo GIF dikhte hain, woh asal mein chhote MP4 video hote hain. Isliye download karne par file MP4 aati hai, jo phone mein normal video ki tarah loop hoti hai. Agar .gif file hi chahiye, toh kisi GIF converter se badal sakte hain.",
      "Protected (private) account ke post download nahi hote, kyunki woh sirf followers ko dikhte hain. Android mein file Downloads/Gallery mein jaati hai; iPhone par Files → Downloads mein, wahan se Share → Save Video karke Photos mein daaliye. News ya kisi aur ka video dobara post karne se pehle credit zaroor dijiye.",
    ],
    faqs: [
      { question: "Twitter video download karne ke liye login chahiye?", answer: "Nahi. Public post ka link kaafi hai, na X login chahiye na FreeVid par account." },
      { question: "Twitter GIF MP4 mein kyun aata hai?", answer: "X khud GIF ko MP4 video ki tarah rakhta hai. File waise hi loop hoti hai aur sab phones mein chalti hai." },
      { question: "Private account ka video download ho sakta hai?", answer: "Nahi. Protected account ke post sirf followers dekh sakte hain, isliye online tool unhe nahi utha sakta." },
      { question: "Kya X video ka sirf audio mil sakta hai?", answer: "Haan. Audio Only chuniye, video ki awaaz MP3 mein save ho jayegi." },
      { question: "x.com aur twitter.com link mein koi fark hai?", answer: "Nahi, dono same post kholte hain aur FreeVid dono leta hai." },
    ],
    relatedTools: ["x-video-tools", "threads-video-tools", "video-tools"],
    metadata: {
      title: "Twitter (X) Video Kaise Download Kare – HD Free | FreeVid",
      description: "X (Twitter) ke public video aur GIF bina app ke HD MP4 mein free download karein. x.com aur twitter.com dono link chalte hain.",
      canonicalPath: "/hi/twitter-video-kaise-download-kare/",
    },
  },

  "reel-ka-gaana-naam-kaise-pata-kare": {
    slug: "reel-ka-gaana-naam-kaise-pata-kare",
    platform: "instagram",
    name: "Reel Mein Kaunsa Gaana Hai Kaise Pata Kare",
    badge: "3 Aasan Tarike",
    h1: "Reel Mein Kaunsa Gaana Hai Kaise Pata Kare – 3 Aasan Tarike",
    intro: "Kisi Instagram Reel ka gaana pasand aaya lekin naam nahi pata? In 3 tarikon se gaane aur singer ka naam minto mein dhoondhiye — aur chahein toh Reel ka audio MP3 mein bhi save kariye.",
    toolType: "audio",
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["MP3 Audio", "M4A Audio"],
    instructions: [
      "Reel ke neeche chalte hue audio naam (music icon wala text) par tap kijiye — zyada tar gaane ka naam aur artist yahin likha hota hai.",
      "Agar 'Original audio' likha ho, toh Shazam ya Google app ke 'Search a song' se Reel chalate hue gaana pehchaaniye.",
      "Sirf Reel wala hissa chahiye toh Reel ka link upar paste karke Audio Only se MP3 save kar lijiye.",
    ],
    guide: [
      "Sabse aasan tarika Instagram ke andar hi hai. Reel ke bilkul neeche, username ke paas, ek chhota music icon ke saath text chalta rehta hai. Us par tap karne se audio ka page khulta hai, jahan gaane ka naam, singer, aur us gaane ko use karne wali baaki Reels dikhti hain. Wahin 'Save audio' dabakar aap gaana apne Instagram Saved folder mein bhi rakh sakte hain, taaki baad mein apni Reel mein use kar sakein.",
      "Kai baar wahan gaane ka naam nahi, balki 'Original audio' aur creator ka naam likha hota hai. Iska matlab creator ne gaana apne video ke saath record karke daala hai. Aise mein dusre phone par Shazam app kholiye, ya Google app mein mic icon dabakar 'Search a song' chuniye, aur Reel ka gaana chalaiye. 5–10 second mein gaane ka naam aa jaata hai. Google Assistant se 'ye kaunsa gaana hai' bolkar bhi poochh sakte hain.",
      "Agar Reel mein gaane ke upar zyada baat-cheet hai aur Shazam nahi pakad pa raha, toh Reel ke comments padhiye — bahut baar log wahan 'song name?' poochhte hain aur jawab mil jaata hai. Gaane ke beech ki koi line yaad ho, toh use quotes mein Google karne se bhi gaana mil jaata hai.",
      "Gaana pata chalne ke baad poora gaana kisi music app mein suniye. Agar sirf Reel wala chhota hissa chahiye — jaise ringtone ya status ke liye — toh Reel ka link FreeVid mein paste karke Audio Only se MP3 bana sakte hain. Dhyan rahe ki MP3 mein wahi awaaz aayegi jo Reel mein hai, aur apni Reel mein lagane ke liye 'Use audio' button hi use kijiye, warna copyright ki wajah se Reel mute ho sakti hai.",
    ],
    faqs: [
      { question: "Reel ka audio naam kahan dikhta hai?", answer: "Reel ke neeche username ke paas music icon ke saath chalta hua text hota hai. Us par tap karne se gaane ka poora page khulta hai." },
      { question: "'Original audio' likha ho toh gaana kaise pata karein?", answer: "Shazam ya Google app ke 'Search a song' feature se Reel chalate hue gaana pehchaaniye. Comments mein bhi aksar gaane ka naam mil jaata hai." },
      { question: "Kya Instagram mein gaana save kar sakte hain?", answer: "Haan, audio page par 'Save audio' dabaiye. Wo Profile → Saved → Audio mein mil jayega." },
      { question: "Reel ka gaana MP3 mein kaise milega?", answer: "Reel ka link FreeVid mein paste karke Audio Only chuniye. Isme Reel wala hissa hi aata hai, poora gaana nahi." },
      { question: "Shazam gaana kyun nahi pakad raha?", answer: "Gaane ke upar zyada awaaz ya baat ho toh mushkil hoti hai. Reel ka wo hissa chalaiye jahan sirf music ho, ya comments mein naam dhoondhiye." },
    ],
    relatedTools: ["instagram-reels-audio-downloader", "instagram-reels-downloader", "tiktok-to-mp3"],
    metadata: {
      title: "Reel Mein Kaunsa Gaana Hai Kaise Pata Kare – 3 Tarike | FreeVid",
      description: "Instagram Reel ka gaana aur singer ka naam kaise pata karein: audio page, Shazam aur Google se. Saath mein Reel audio MP3 mein save karne ka tarika.",
      canonicalPath: "/hi/reel-ka-gaana-naam-kaise-pata-kare/",
    },
  },
  "iphone-video-files-se-photos": {
    slug: "iphone-video-files-se-photos",
    platform: "general",
    name: "iPhone Mein Download Video Photos Mein Kaise Laaye",
    badge: "iPhone Guide",
    h1: "iPhone Mein Download Video Photos Mein Kaise Laaye – Step by Step",
    intro: "iPhone par Safari se download kiya video Photos (Gallery) mein nahi dikh raha? Wo Files app mein hota hai. 30 second mein use Photos mein laane ka tarika yahan hai.",
    toolType: "platform-info",
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["HD MP4", "MP3 Audio"],
    instructions: [
      "Files app kholiye aur Browse → On My iPhone → Downloads mein jaiye (ya Safari mein upar ⬇ icon → Downloads).",
      "Video par tap karke kholiye, phir neeche Share (⬆) button dabaiye.",
      "Save Video chuniye — video ab Photos app mein Recents mein dikhega.",
    ],
    guide: [
      "iPhone par Safari se koi bhi file download karne par wo seedha Photos mein nahi jaati. Apple use Files app ke Downloads folder mein rakhta hai. Isliye bahut log sochte hain ki download hua hi nahi, jabki file phone mein hoti hai. Safari mein address bar ke paas ek neela teer (⬇) dikhta hai; us par tap karke Downloads list kholi ja sakti hai, aur wahan se seedha video tak pahunch sakte hain.",
      "Video Photos mein laane ke liye Files app mein video kholiye, Share button dabaiye aur 'Save Video' chuniye. Agar 'Save Video' option nahi dikh raha, toh list ko thoda upar scroll kijiye, ya pehle video ko poora load hone dijiye. Ek saath kai video save karne hain toh Downloads folder mein 'Select' dabakar sab chuniye, Share dabaiye aur 'Save X Videos' chuniye.",
      "Agar file khulti hi nahi, toh shayad download poora nahi hua. Safari ke Downloads list mein dekhiye ki file ka size dikh raha hai ya beech mein ruk gaya. Achhe network par dobara download kariye. Bahut lambi video ho toh pehle 720p quality chunna behtar hai, kyunki 1080p file badi hoti hai aur iPhone ki storage jaldi bharti hai.",
      "Aage ke liye setting badal sakte hain: Settings → Apps → Safari → Downloads mein jaakar download location 'On My iPhone' rakhiye, iCloud Drive nahi — isse file jaldi milti hai aur internet ke bina bhi khulti hai. MP3 file Photos mein nahi jaati; wo Files app mein hi rehti hai aur wahin se chal jaati hai, ya kisi music app mein import ho sakti hai.",
    ],
    faqs: [
      { question: "iPhone mein download kiya video kahan jaata hai?", answer: "Safari downloads Files app ke Downloads folder mein jaate hain, Photos mein nahi. Safari ke ⬇ icon se bhi Downloads list khul jaati hai." },
      { question: "'Save Video' option nahi dikh raha, kya karein?", answer: "Video ko poora load hone dijiye aur Share menu ko upar scroll kijiye. Agar file MP3 hai toh Save Video nahi aayega, kyunki wo audio file hai." },
      { question: "Ek saath kai video Photos mein kaise save karein?", answer: "Files → Downloads mein Select dabaiye, sab video chuniye, phir Share → Save Videos dabaiye." },
      { question: "Download hua video khul kyun nahi raha?", answer: "Download beech mein ruk gaya hoga. Safari ki Downloads list mein file ka size check karke dobara download kijiye." },
      { question: "Kya iPhone par app ke bina video download ho sakta hai?", answer: "Haan. FreeVid jaisi website Safari mein chalti hai; download ke baad bas Files se Photos mein save karna hota hai." },
    ],
    relatedTools: ["instagram-reels-downloader", "facebook-video-tools", "video-tools"],
    metadata: {
      title: "iPhone Mein Download Video Photos Mein Kaise Laaye | FreeVid",
      description: "iPhone par Safari se download kiya video Files app mein hota hai. 3 steps mein use Photos/Gallery mein save karein, ek saath kai video bhi.",
      canonicalPath: "/hi/iphone-video-files-se-photos/",
    },
  },

  "reel-ka-link-kaise-copy-kare": {
    slug: "reel-ka-link-kaise-copy-kare",
    platform: "instagram",
    name: "Reel Ka Link Kaise Copy Kare",
    badge: "2 Second Mein",
    h1: "Reel Ka Link Kaise Copy Kare – Instagram App Aur Computer Par",
    intro: "Instagram Reel ka link copy karna 2 second ka kaam hai. Phone aur computer dono ka tarika, aur link copy karke Reel download karne ka aasan step yahan hai.",
    toolType: "platform-info",
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["HD MP4", "MP3 Audio"],
    instructions: [
      "Instagram app mein Reel kholiye aur neeche paper-plane (Share) icon dabaiye.",
      "Neeche ki line mein 'Copy link' (chain wala icon) dabaiye — 'Link copied' likha aayega.",
      "Link upar wale box mein paste karke Download dabaiye, Reel HD mein save ho jayegi.",
    ],
    guide: [
      "Instagram app mein Reel kholne par right side mein heart, comment aur paper-plane (Share) ke icon dikhte hain. Paper-plane dabane par doston ki list khulti hai; uske neeche icons ki ek line hoti hai jisme 'Copy link' (chain jaisa icon) hota hai. Use dabate hi screen par 'Link copied' aata hai aur link aapke clipboard mein aa jaata hai. Kuch phones mein ye option '⋯' (three dots) menu ke andar bhi milta hai.",
      "Computer ya laptop par instagram.com par Reel kholiye. Upar browser ke address bar mein jo link dikh raha hai — jaise instagram.com/reel/ABC123/ — wahi Reel ka link hai. Address bar par click karke Ctrl+C (Mac par Cmd+C) dabaiye. Reel ke neeche '⋯' menu mein 'Copy link' bhi hota hai.",
      "Copy kiye gaye link ke aakhir mein kabhi-kabhi ?igsh=... jaisa lamba hissa hota hai. Ye tracking code hai; ise hatane ki zaroorat nahi, FreeVid aur baaki tools aise link bhi le lete hain. Bas dhyan rahe ki link mein '/reel/' ya '/p/' ho — agar sirf instagram.com/username aa raha hai, toh aapne profile ka link copy kiya hai, Reel ka nahi.",
      "Link copy karke aap use WhatsApp par bhej sakte hain, notes mein rakh sakte hain, ya FreeVid mein paste karke Reel ko HD video ya MP3 mein download kar sakte hain. Private account ki Reel ka link copy toh ho jaata hai, lekin wo sirf followers ke liye khulta hai, isliye download nahi hoga.",
    ],
    faqs: [
      { question: "Reel mein Copy link option nahi dikh raha?", answer: "Paper-plane (Share) dabane ke baad neeche wali icon line ko left scroll kijiye, ya '⋯' menu kholiye. Kuch accounts mein sharing band hoti hai, tab option nahi aata." },
      { question: "Computer par Reel ka link kaise copy karein?", answer: "instagram.com par Reel kholkar address bar ka link copy kijiye (Ctrl+C), ya Reel ke '⋯' menu mein Copy link dabaiye." },
      { question: "Link ke aakhir ka ?igsh= hata dena chahiye?", answer: "Zaroori nahi. Ye tracking code hai; link uske saath bhi chalta hai." },
      { question: "Copy kiya link kaam kyun nahi kar raha?", answer: "Check kijiye ki link mein /reel/ ya /p/ ho. Profile ka link copy ho gaya ho toh Reel dobara kholkar Copy link dabaiye." },
      { question: "Link copy karke Reel kaise download karein?", answer: "Link FreeVid ke box mein paste karke Download dabaiye. Public Reel HD MP4 mein sound ke saath save ho jayegi." },
    ],
    relatedTools: ["instagram-reels-downloader", "instagram-reels-audio-downloader", "instagram-downloader"],
    metadata: {
      title: "Reel Ka Link Kaise Copy Kare – Phone Aur Computer | FreeVid",
      description: "Instagram Reel ka link 2 second mein copy karein — app aur computer dono par. Copy link nahi dikhe toh kya karein, aur link se Reel kaise download karein.",
      canonicalPath: "/hi/reel-ka-link-kaise-copy-kare/",
    },
  },
  "android-downloaded-video-kahan": {
    slug: "android-downloaded-video-kahan",
    platform: "general",
    name: "Android Mein Download Hua Video Kahan Milega",
    badge: "Android Guide",
    h1: "Android Mein Download Hua Video Kahan Milega – 4 Jagah Dekhein",
    intro: "Video download ho gaya lekin Gallery mein nahi dikh raha? Android mein file kahan jaati hai, use kaise dhoondhein aur Gallery mein kaise laayein — sab yahan.",
    toolType: "platform-info",
    capability: "authorized_source_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["HD MP4", "MP3 Audio"],
    instructions: [
      "Chrome mein ⋮ (three dots) → Downloads kholiye — wahan aapka video sabse upar dikhega.",
      "Ya Files / My Files app kholkar Downloads folder mein jaiye.",
      "Gallery mein na dikhe toh Gallery app band karke dobara kholiye ya phone ek baar restart kijiye.",
    ],
    guide: [
      "Android mein browser (Chrome, Samsung Internet, Firefox) se download ki gayi har file aam taur par phone ke 'Download' folder mein jaati hai. Sabse aasan tareeka hai Chrome ke upar right mein ⋮ menu → Downloads kholna; wahan aapki saari downloaded files tareekh ke hisaab se dikhti hain, aur video par tap karte hi wo chal jaata hai. Samsung Internet mein ye menu (≡) → Downloads mein hota hai.",
      "File manager se dhoondhne ke liye Files by Google, Samsung ke 'My Files' ya Xiaomi ke 'File Manager' app kholiye aur Downloads / Download folder mein jaiye. Wahan file naam ke hisaab se ya 'Recent' tab mein mil jaayegi. Agar Telegram ya WhatsApp se save kiya tha, toh wo Android/media/ ke andar us app ke folder mein hoti hai, Downloads mein nahi.",
      "Kabhi-kabhi video Downloads mein hota hai lekin Gallery mein nahi dikhta, kyunki Gallery app ne naya file abhi scan nahi kiya. Gallery band karke dobara kholiye, ya Google Photos mein Library → 'Download' folder dekhiye. Phir bhi na dikhe toh phone ek baar restart kijiye. Agar file ke naam ke aage '.nomedia' wala folder hai, toh Gallery us folder ko jaan-boojh kar chhod deti hai — file ko Movies ya DCIM folder mein move kar dijiye.",
      "Agar Downloads mein bhi file nahi hai, toh download shayad poora nahi hua. Chrome ke Downloads list mein dekhiye ki 'Failed' ya 'Paused' toh nahi likha. Phone ki storage bhar gayi ho toh bhi download ruk jaata hai — Settings → Storage mein jagah check kijiye aur kam quality (720p) chunkar dobara download kijiye.",
    ],
    faqs: [
      { question: "Android mein Chrome se download hua video kahan jaata hai?", answer: "Phone ke Download folder mein. Chrome ke ⋮ menu → Downloads se ya Files app ke Downloads folder se mil jaata hai." },
      { question: "Video Downloads mein hai par Gallery mein nahi dikh raha?", answer: "Gallery app band karke kholiye ya Google Photos mein Library → Download folder dekhiye. Phir bhi na dikhe toh phone restart kijiye." },
      { question: "Download beech mein ruk gaya, kya karein?", answer: "Chrome Downloads list mein 'Failed' dikhe toh storage check kijiye aur achhe network par dobara download kijiye, ho sake toh 720p quality chuniye." },
      { question: "Video ko Gallery ke kisi folder mein kaise daalein?", answer: "Files app mein video par long-press karke Move dabaiye aur Movies ya DCIM folder chuniye." },
      { question: "MP3 file kahan milegi?", answer: "MP3 bhi Download folder mein jaati hai. Use Files app se chalaiye ya kisi music app mein add kijiye." },
    ],
    relatedTools: ["instagram-reels-downloader", "facebook-video-tools", "video-tools"],
    metadata: {
      title: "Android Mein Download Hua Video Kahan Milega? | FreeVid",
      description: "Android mein download kiya video Gallery mein nahi dikh raha? Chrome Downloads, Files app aur Google Photos mein dhoondhein aur Gallery mein laayein.",
      canonicalPath: "/hi/android-downloaded-video-kahan/",
    },
  },
};
