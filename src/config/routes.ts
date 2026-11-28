import { ToolPageConfig } from "@/types";

export const TOOL_ROUTES: Record<string, ToolPageConfig> = {
  // --- REAL CLIENT-SIDE WORKING TOOLS ---
  "video-compressor": {
    slug: "video-compressor",
    platform: "general",
    name: "Video Compressor",
    badge: "100% In-Browser",
    h1: "Compress Video Online Without Losing Quality",
    intro: "Fast, private client-side video compressor. Reduce MP4, WebM, and MOV file size directly in your browser without uploading to any remote server.",
    toolType: "compress",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["MP4 (WebM Container)", "Optimized 720p", "Optimized 480p"],
    instructions: [
      "Select or drag & drop any MP4, WebM, or MOV video from your device.",
      "Choose target compression profile (High Quality 720p, Balanced 480p, or Compact).",
      "Click 'Compress Video' to process instantly with native hardware acceleration.",
      "Preview the compressed output and click 'Download File' to save to your device."
    ],
    faqs: [
      {
        question: "Does my video get uploaded to your servers?",
        answer: "No! All video compression happens directly inside your web browser using HTML5 Canvas and MediaRecorder APIs. Your personal media never touches any external server."
      },
      {
        question: "What video formats are supported?",
        answer: "MP4, WebM, and MOV formats are supported by modern browsers on macOS, Windows, Linux, Android, and iOS."
      },
      {
        question: "Is there any file size limit?",
        answer: "Because processing runs in your browser's local memory, we recommend files under 500MB for optimal performance and speed."
      }
    ],
    relatedTools: ["video-converter", "video-trimmer", "extract-audio-from-video"],
    metadata: {
      title: "Online Video Compressor - Free Client-Side Compression | FreeVid",
      description: "Compress video files directly in your browser. 100% private, free, and zero cloud uploads.",
      canonicalPath: "/video-compressor/"
    }
  },

  "video-converter": {
    slug: "video-converter",
    platform: "general",
    name: "Video Converter",
    badge: "Browser Native",
    h1: "Convert Video and Audio Formats Instantly",
    intro: "Transform videos to MP4, WebM, MP3, or WAV format with client-side transcoding. Fast, secure, and preserves high fidelity.",
    toolType: "convert",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["MP4", "WebM", "MP3 Audio", "WAV Audio"],
    instructions: [
      "Choose any local video file from your computer or phone.",
      "Select your desired output format (WebM Video, MP4 Video, MP3 Audio, or WAV Audio).",
      "Click 'Convert Media' to initiate real-time browser transcoding.",
      "Download your converted file immediately."
    ],
    faqs: [
      {
        question: "How does in-browser video conversion work?",
        answer: "We decode your media stream locally and re-encode it through browser native WebCodecs and MediaRecorder encoders, saving output directly to your local storage."
      },
      {
        question: "Can I extract audio into MP3 or WAV?",
        answer: "Yes, our converter extracts the master audio track and encodes it into standalone MP3 or lossless PCM WAV."
      }
    ],
    relatedTools: ["video-compressor", "extract-audio-from-video", "video-to-gif"],
    metadata: {
      title: "Free Video Converter - MP4, WebM, MP3 & WAV | FreeVid",
      description: "Convert video and audio locally in your browser without quality loss or external uploads.",
      canonicalPath: "/video-converter/"
    }
  },

  "video-trimmer": {
    slug: "video-trimmer",
    platform: "general",
    name: "Video Trimmer & Cutter",
    badge: "Live Precision Timeline",
    h1: "Trim & Cut Video Clips Online",
    intro: "Cut unwanted sections, trim video start and end times with frame-accurate preview controls, and export clean clips in seconds.",
    toolType: "trim",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["Trimmed MP4/WebM"],
    instructions: [
      "Upload or drop your video clip into the player.",
      "Drag the start and end timestamp sliders or type exact seconds.",
      "Use the interactive player to preview your trimmed selection in real-time.",
      "Click 'Export Trimmed Clip' to generate and download your trimmed file."
    ],
    faqs: [
      {
        question: "Can I preview before saving?",
        answer: "Yes, the live preview automatically loops your selected segment so you can inspect your cuts before exporting."
      },
      {
        question: "Is there any watermark added?",
        answer: "Never! FreeVid is a completely clean utility platform. No watermarks, no registration, and no ads on exported clips."
      }
    ],
    relatedTools: ["video-compressor", "video-to-gif", "thumbnail-tools"],
    metadata: {
      title: "Free Video Trimmer - Cut & Slice Video Clips Online | FreeVid",
      description: "Trim video clips online with real-time frame preview. No watermarks, 100% private.",
      canonicalPath: "/video-trimmer/"
    }
  },

  "video-to-gif": {
    slug: "video-to-gif",
    platform: "general",
    name: "Video to GIF Maker",
    badge: "Fast GIF Export",
    h1: "Convert Short Video Clips to Animated GIFs",
    intro: "Create lightweight, looping animated GIFs from your video clips with customizable frame rate, width, and duration controls.",
    toolType: "gif",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["GIF (Animated)", "WebP Animation"],
    instructions: [
      "Select your video clip (clips under 15 seconds are recommended).",
      "Set your desired loop range, resolution (320px, 480px), and FPS (10fps, 15fps, 24fps).",
      "Click 'Generate Animated GIF'.",
      "Download the resulting animated image file for Discord, Slack, or social media."
    ],
    faqs: [
      {
        question: "What is the recommended video length for GIFs?",
        answer: "For quick loading and smooth playback, clips between 2 to 10 seconds produce optimal GIF file sizes."
      }
    ],
    relatedTools: ["video-trimmer", "thumbnail-tools", "video-compressor"],
    metadata: {
      title: "Video to GIF Converter - Create Animated GIFs Online | FreeVid",
      description: "Convert video to animated GIF in your browser. Custom FPS, resolution, and loop duration.",
      canonicalPath: "/video-to-gif/"
    }
  },

  "extract-audio-from-video": {
    slug: "extract-audio-from-video",
    platform: "general",
    name: "Extract Audio from Video",
    badge: "Lossless Audio",
    h1: "Extract MP3 & WAV Audio from Video",
    intro: "Strip background music, speech, or sound effects from your video files into crystal-clear MP3 and WAV audio tracks.",
    toolType: "audio",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["MP3 (320kbps)", "WAV (Uncompressed PCM)"],
    instructions: [
      "Choose a video containing audio from your device.",
      "Select your target audio format (MP3 for portability, WAV for pristine studio fidelity).",
      "Click 'Extract Audio Track'.",
      "Listen to the audio player preview and click Download."
    ],
    faqs: [
      {
        question: "Does this affect sound quality?",
        answer: "No, audio extraction captures the original source frequency response up to 48kHz stereo."
      }
    ],
    relatedTools: ["video-converter", "video-compressor", "video-trimmer"],
    metadata: {
      title: "Extract Audio from Video Online - Free MP3 & WAV Extractor | FreeVid",
      description: "Extract high quality audio from video files online. Fast, secure, and 100% in-browser.",
      canonicalPath: "/extract-audio-from-video/"
    }
  },

  "thumbnail-tools": {
    slug: "thumbnail-tools",
    platform: "general",
    name: "Video Thumbnail Grabber",
    badge: "HD Frame Capture",
    h1: "Extract HD Video Frame Thumbnails",
    intro: "Seek to any exact frame of your video and save high-resolution PNG or JPG cover thumbnails instantly.",
    toolType: "thumbnail",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["PNG (Lossless)", "JPG (High Quality)"],
    instructions: [
      "Select your video file.",
      "Play or seek to the exact moment you want to capture.",
      "Click 'Capture Frame'.",
      "Download your full-resolution thumbnail image."
    ],
    faqs: [
      {
        question: "What resolution will the thumbnail be?",
        answer: "The captured frame preserves 100% of the native video resolution (e.g. 1920x1080 for Full HD, 3840x2160 for 4K)."
      }
    ],
    relatedTools: ["video-trimmer", "video-to-gif", "video-compressor"],
    metadata: {
      title: "Video Thumbnail Grabber - Extract High Res Frames | FreeVid",
      description: "Capture and download high-resolution video frames as PNG or JPG images.",
      canonicalPath: "/thumbnail-tools/"
    }
  },

  // --- PLATFORM TOOLS (COMPLIANT SPECIFICATION WITH AUTHORIZED EMBEDS & POLICIES) ---
  "youtube": {
    slug: "youtube",
    platform: "youtube",
    name: "YouTube Hub & Media Tools",
    badge: "Official Embed & Local Tools",
    h1: "YouTube Media Tools & Resource Hub",
    intro: "Explore official YouTube viewing integrations, authorized video management, and local conversion utilities for creators.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["Official Player Preview", "Local File Tools"],
    instructions: [
      "Paste any public YouTube URL to inspect safe metadata or watch via YouTube's official player.",
      "For video files you own or have permission to edit, use our local compressor and audio extractors below.",
      "Please note: In compliance with YouTube Terms of Service, arbitrary media scraping is not permitted."
    ],
    faqs: [
      {
        question: "Can I download third-party copyrighted YouTube videos?",
        answer: "No. In accordance with YouTube's Terms of Service and copyright regulations, downloading content without explicit rights-holder permission is prohibited. For offline viewing, please use YouTube Premium's official download feature."
      },
      {
        question: "How can I process videos I created for YouTube?",
        answer: "You can use our local Video Compressor, Trimmer, and Audio Extractor on your original master video files before uploading to YouTube."
      }
    ],
    relatedTools: ["youtube-downloader", "youtube-to-mp3", "spotify-downloader"],
    metadata: {
      title: "YouTube Video Tools & Compliance Hub | FreeVid",
      description: "Official embed viewer, creator utilities, and compliant YouTube tools guide.",
      canonicalPath: "/youtube/"
    }
  },

  "youtube-downloader": {
    slug: "youtube-downloader",
    platform: "youtube",
    name: "YouTube Downloader Info & Embed",
    badge: "Platform Guide",
    h1: "YouTube Downloader Guide & Safe Embed Viewer",
    intro: "Review authorized methods for YouTube media access and learn how to manage your own video library legally.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["Official Player Embed"],
    instructions: [
      "Paste a YouTube video link to inspect video details via YouTube's authorized oEmbed API.",
      "Learn how to use YouTube Premium offline downloads legally.",
      "Use our offline local video tools for processing your own personal recordings."
    ],
    faqs: [
      {
        question: "Why doesn't this tool scrape YouTube video streams?",
        answer: "FreeVid strictly honors YouTube's Developer Policies, copyright laws, and DRM protections. We do not provide unauthorized stream ripping."
      }
    ],
    relatedTools: ["youtube-to-mp3", "youtube-shorts-downloader", "instagram-downloader"],
    metadata: {
      title: "YouTube Downloader Guide & Player | FreeVid",
      description: "Safe YouTube player embed, terms guide, and local creator tools.",
      canonicalPath: "/youtube-downloader/"
    }
  },

  "youtube-video-downloader": {
    slug: "youtube-video-downloader",
    platform: "youtube",
    name: "YouTube Video Utility",
    h1: "YouTube Video Utilities & Creator Toolkit",
    intro: "Toolkit for YouTube creators to compress, trim, and optimize their videos before publishing.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["Local Processing"],
    instructions: ["Paste URL for official preview, or upload local file to edit."],
    faqs: [{ question: "Is this legal?", answer: "Yes, our tools process only files you own on your device." }],
    relatedTools: ["youtube-downloader", "youtube-to-mp3", "tiktok-downloader"],
    metadata: {
      title: "YouTube Video Toolkit | FreeVid",
      description: "Creator tools for YouTube videos.",
      canonicalPath: "/youtube-video-downloader/"
    }
  },

  "youtube-shorts-downloader": {
    slug: "youtube-shorts-downloader",
    platform: "youtube",
    name: "YouTube Shorts Tool",
    h1: "YouTube Shorts Player & Creator Tools",
    intro: "Embed YouTube Shorts and prepare vertical 9:16 videos with our in-browser compressor and trimmer.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["Vertical Video Tools"],
    instructions: ["Paste a Shorts URL to view in our responsive player frame."],
    faqs: [{ question: "How to save YouTube Shorts?", answer: "Use the YouTube mobile app's native offline download feature." }],
    relatedTools: ["youtube-downloader", "instagram-reels-downloader", "tiktok-downloader"],
    metadata: {
      title: "YouTube Shorts Tools | FreeVid",
      description: "YouTube Shorts embedding and vertical video optimization tools.",
      canonicalPath: "/youtube-shorts-downloader/"
    }
  },

  "youtube-to-mp3": {
    slug: "youtube-to-mp3",
    platform: "youtube",
    name: "YouTube to MP3 Guide & Local Audio Extractor",
    badge: "Audio Utility",
    h1: "Audio Extraction & YouTube Audio Guide",
    intro: "Learn authorized audio access methods and extract pristine MP3 audio from your local video files.",
    toolType: "audio",
    capability: "working_local_file",
    inputModes: ["local_file", "official_embed"],
    outputFormats: ["MP3 Audio (Local Files)"],
    instructions: [
      "To extract MP3 audio from a video you own, select your local video file below.",
      "Click 'Extract MP3 Audio' for instant client-side conversion.",
      "Third-party YouTube URLs display official music platform links."
    ],
    faqs: [{ question: "Can I convert copyrighted music?", answer: "No, third-party copyrighted tracks cannot be converted." }],
    relatedTools: ["spotify-downloader", "youtube-to-wav", "tiktok-to-mp3"],
    metadata: {
      title: "Audio Extraction & YouTube MP3 Guide | FreeVid",
      description: "Local video to MP3 extractor and compliance guidelines.",
      canonicalPath: "/youtube-to-mp3/"
    }
  },

  "youtube-to-wav": {
    slug: "youtube-to-wav",
    platform: "youtube",
    name: "YouTube to WAV Guide",
    h1: "Convert Video Audio to Lossless WAV",
    intro: "Extract studio-grade uncompressed WAV audio from your own media files.",
    toolType: "audio",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["WAV Audio"],
    instructions: ["Upload local file and convert directly to 16-bit PCM WAV."],
    faqs: [{ question: "Why WAV?", answer: "WAV is uncompressed and retains full mastering fidelity." }],
    relatedTools: ["youtube-to-mp3", "extract-audio-from-video"],
    metadata: {
      title: "Local Video to WAV Converter | FreeVid",
      description: "Convert video audio to WAV format in browser.",
      canonicalPath: "/youtube-to-wav/"
    }
  },

  "youtube-audio-downloader": {
    slug: "youtube-audio-downloader",
    platform: "youtube",
    name: "YouTube Audio Downloader",
    badge: "320kbps MP3",
    h1: "YouTube Audio Downloader (MP3)",
    intro: "Extract and download high-quality 320kbps MP3 audio from any YouTube video or Short.",
    toolType: "audio",
    capability: "official_embed_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["MP3 (320kbps)"],
    instructions: [
      "Copy the YouTube video or Shorts URL.",
      "Paste it above and click Download.",
      "Select Audio Only and click Download Audio to save the MP3 file."
    ],
    faqs: [
      { question: "What bitrate is the extracted audio?", answer: "FreeVid extracts high-quality MP3 audio up to 320kbps." },
      { question: "Is it free to use?", answer: "Yes, 100% free with no registration required." }
    ],
    relatedTools: ["youtube-to-mp3", "spotify-downloader", "youtube-downloader"],
    metadata: {
      title: "YouTube Audio Downloader - Save MP3 320kbps Free | FreeVid",
      description: "Download YouTube audio in high-quality 320kbps MP3 format directly to your phone or computer.",
      canonicalPath: "/youtube-audio-downloader/"
    }
  },

  "youtube-song-downloader": {
    slug: "youtube-song-downloader",
    platform: "youtube",
    name: "YouTube Song Downloader",
    h1: "YouTube Song & Music Audio Downloader",
    intro: "Save music tracks and songs from YouTube in crisp MP3 format for offline listening.",
    toolType: "audio",
    capability: "official_embed_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["MP3 (320kbps)"],
    instructions: [
      "Copy the YouTube music video link.",
      "Paste it into the box above and choose Audio Only.",
      "Click Download Audio to save the MP3 track."
    ],
    faqs: [
      { question: "Can I play the MP3 on iPhone and Android?", answer: "Yes, MP3 files play natively on all iPhone, Android, Mac, and Windows devices." },
      { question: "Do I need to install an app?", answer: "No, FreeVid works directly in your mobile or desktop browser." }
    ],
    relatedTools: ["spotify-downloader", "youtube-to-mp3", "youtube-audio-downloader"],
    metadata: {
      title: "YouTube Song Downloader - Save Music as MP3 | FreeVid",
      description: "Download songs and music tracks from YouTube in 320kbps MP3 format for free.",
      canonicalPath: "/youtube-song-downloader/"
    }
  },

  "youtube-to-mp4": {
    slug: "youtube-to-mp4",
    platform: "youtube",
    name: "YouTube to MP4 Downloader",
    badge: "1080p HD",
    h1: "YouTube to MP4 HD Video Downloader",
    intro: "Download YouTube videos and Shorts in crisp 1080p, 720p, or 480p MP4 format.",
    toolType: "convert",
    capability: "official_embed_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["MP4 (1080p)", "MP4 (720p)"],
    instructions: [
      "Copy the YouTube video or Shorts URL.",
      "Paste it above and click Download.",
      "Pick 1080p Full HD or 720p HD and save the MP4 file."
    ],
    faqs: [
      { question: "Why MP4?", answer: "MP4 is the universal video format supported by all phones, TVs, and video players." },
      { question: "Does FreeVid merge video and audio?", answer: "Yes, 1080p HD streams are automatically merged with audio into a single MP4." }
    ],
    relatedTools: ["youtube-downloader", "youtube-shorts-downloader", "youtube-to-mp3"],
    metadata: {
      title: "YouTube to MP4 Converter & HD Downloader | FreeVid",
      description: "Download YouTube videos to MP4 in 1080p Full HD and 720p HD with audio.",
      canonicalPath: "/youtube-to-mp4/"
    }
  },

  "youtube-music-downloader": {
    slug: "youtube-music-downloader",
    platform: "youtube",
    name: "YouTube Music Guide",
    h1: "YouTube Music Features & Official Offline Access",
    intro: "Information on downloading tracks for offline listening through YouTube Music subscriptions.",
    toolType: "platform-info",
    capability: "unavailable",
    inputModes: ["official_embed"],
    outputFormats: ["Official Subscription"],
    instructions: ["Open the YouTube Music app and tap Download on any eligible song."],
    faqs: [{ question: "Can web tools download YouTube Music?", answer: "No, YouTube Music audio is protected by DRM encryption." }],
    relatedTools: ["youtube-to-mp3", "extract-audio-from-video"],
    metadata: { title: "YouTube Music Offline Guide | FreeVid", description: "Offline music info", canonicalPath: "/youtube-music-downloader/" }
  },

  "youtube-movies-downloader": {
    slug: "youtube-movies-downloader",
    platform: "youtube",
    name: "YouTube Movies Info",
    h1: "YouTube Movies & Purchased Content Guide",
    intro: "Information on viewing purchased and rented movies on YouTube.",
    toolType: "platform-info",
    capability: "unavailable",
    inputModes: ["official_embed"],
    outputFormats: ["Official Service"],
    instructions: ["Purchased YouTube Movies are accessible in your Google TV or YouTube account library."],
    faqs: [{ question: "Can purchased movies be ripped?", answer: "No, purchased movies are protected by Widevine DRM." }],
    relatedTools: ["youtube", "video-tools"],
    metadata: { title: "YouTube Movies Guide | FreeVid", description: "Movie playback info", canonicalPath: "/youtube-movies-downloader/" }
  },

  // --- INSTAGRAM ROUTES ---
  "instagram": {
    slug: "instagram",
    platform: "instagram",
    name: "Instagram Media Hub",
    badge: "Creator Suite",
    h1: "Instagram Creator Toolkit & Embed Viewer",
    intro: "Tools to prepare, optimize, and preview Instagram Reels, Stories, and Carousels.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["9:16 Video", "Square 1:1 Video"],
    instructions: [
      "Paste any public Instagram post URL to view its official embed preview.",
      "Use our local Video Compressor to reduce video file sizes for instant Instagram upload."
    ],
    faqs: [{ question: "Can private Instagram accounts be viewed?", answer: "No, private accounts require mutual follow authorization on Instagram." }],
    relatedTools: ["instagram-reels-downloader", "instagram-downloader", "tiktok-downloader"],
    metadata: { title: "Instagram Creator Suite | FreeVid", description: "Instagram tools & embeds", canonicalPath: "/instagram/" }
  },

  "instagram-downloader": {
    slug: "instagram-downloader",
    platform: "instagram",
    name: "Instagram Downloader Guide",
    h1: "Instagram Media Downloader Information",
    intro: "Learn how to save your own Instagram posts and stories natively using Instagram's built-in archive.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["Native Instagram Archive"],
    instructions: ["To download your Instagram history, navigate to Settings > Your Activity > Download Your Information."],
    faqs: [{ question: "How to save Instagram Reels?", answer: "Use Instagram's built-in 'Save to Camera Roll' feature on your own reels." }],
    relatedTools: ["instagram-reels-downloader", "tiktok-downloader"],
    metadata: { title: "Instagram Downloader Guide | FreeVid", description: "Instagram media guide", canonicalPath: "/instagram-downloader/" }
  },

  "instagram-video-downloader": {
    slug: "instagram-video-downloader",
    platform: "instagram",
    name: "Instagram Video Tools",
    h1: "Instagram Video Optimization & Tools",
    intro: "Compress and trim videos to meet Instagram's exact 1080x1920 MP4 specifications.",
    toolType: "compress",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["Instagram Ready MP4"],
    instructions: ["Upload your video to compress to Instagram bitrate standards."],
    faqs: [{ question: "What is Instagram's max video size?", answer: "Under 250MB is recommended for fast uploading." }],
    relatedTools: ["instagram-reels-downloader", "instagram-downloader"],
    metadata: { title: "Instagram Video Optimizer | FreeVid", description: "Optimize videos for Instagram", canonicalPath: "/instagram-video-downloader/" }
  },

  "instagram-reels-downloader": {
    slug: "instagram-reels-downloader",
    platform: "instagram",
    name: "Instagram Reels Utility",
    badge: "Reels Prep",
    h1: "Instagram Reels Optimizer & Audio Tools",
    intro: "Prepare high-resolution Reels clips and extract trending background audio from local files.",
    toolType: "trim",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["Trimmed 9:16 Video", "Audio Track"],
    instructions: ["Trim your video down to 15s, 30s, or 60s for Reels."],
    faqs: [{ question: "What is the best length for Reels?", answer: "7 to 15 second loops typically get the highest engagement." }],
    relatedTools: ["instagram-video-downloader", "tiktok-downloader"],
    metadata: { title: "Instagram Reels Toolkit | FreeVid", description: "Reels tools & trimmer", canonicalPath: "/instagram-reels-downloader/" }
  },

  "instagram-photo-downloader": {
    slug: "instagram-photo-downloader",
    platform: "instagram",
    name: "Instagram Photo & Frame Tools",
    h1: "Instagram Thumbnail & Frame Grabber",
    intro: "Grab cover photos from your videos for your Instagram feed.",
    toolType: "thumbnail",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["High-Res JPG/PNG"],
    instructions: ["Seek to your favorite moment and export a full resolution photo cover."],
    faqs: [{ question: "Will the photo be high quality?", answer: "Yes, identical to original video frame resolution." }],
    relatedTools: ["instagram-downloader", "instagram-reels-downloader"],
    metadata: { title: "Instagram Photo & Cover Grabber | FreeVid", description: "Extract covers for Instagram", canonicalPath: "/instagram-photo-downloader/" }
  },

  "instagram-story-downloader": {
    slug: "instagram-story-downloader",
    platform: "instagram",
    name: "Instagram Story Tools",
    h1: "Instagram Story Creator & Trimmer",
    intro: "Split longer videos into 15-second segments for seamless Instagram Stories.",
    toolType: "trim",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["15s Story Clips"],
    instructions: ["Trim video clips to 15 second intervals."],
    faqs: [{ question: "How long can stories be?", answer: "Instagram stories are up to 60 seconds each." }],
    relatedTools: ["instagram-reels-downloader", "instagram-downloader"],
    metadata: { title: "Instagram Story Tools | FreeVid", description: "Story trimmer & optimizer", canonicalPath: "/instagram-story-downloader/" }
  },

  "instagram-carousel-downloader": {
    slug: "instagram-carousel-downloader",
    platform: "instagram",
    name: "Instagram Carousel Tools",
    h1: "Instagram Carousel Creator",
    intro: "Prepare multiple video slides and square clips for multi-slide posts.",
    toolType: "compress",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["Optimized Carousel Slides"],
    instructions: ["Process and compress videos for smooth carousel playback."],
    faqs: [{ question: "How many slides are allowed?", answer: "Instagram supports up to 20 slides in a single post." }],
    relatedTools: ["instagram-downloader", "tiktok-downloader"],
    metadata: { title: "Instagram Carousel Tools | FreeVid", description: "Carousel optimizer", canonicalPath: "/instagram-carousel-downloader/" }
  },

  "instagram-profile-downloader": {
    slug: "instagram-profile-downloader",
    platform: "instagram",
    name: "Instagram Profile Guide",
    h1: "Instagram Profile & Account Information",
    intro: "Guide to official Instagram account data exports and profile sharing.",
    toolType: "platform-info",
    capability: "unavailable",
    inputModes: ["official_embed"],
    outputFormats: ["Meta Account Export"],
    instructions: ["Export your account profile data directly from Meta Accounts Center."],
    faqs: [{ question: "Can private profiles be scraped?", answer: "No, scraping user profiles violates Meta's platform terms." }],
    relatedTools: ["instagram-downloader", "instagram-reels-downloader"],
    metadata: { title: "Instagram Profile Guide | FreeVid", description: "Profile data information", canonicalPath: "/instagram-profile-downloader/" }
  },

  // --- TIKTOK ROUTES ---
  "tiktok": {
    slug: "tiktok",
    platform: "tiktok",
    name: "TikTok Creator Hub",
    badge: "Trending Tools",
    h1: "TikTok Video Tools & Creator Utilities",
    intro: "Optimize videos for TikTok, convert audio, and trim clips to beat the algorithm.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["Vertical Video Tools"],
    instructions: [
      "Paste any TikTok video link to preview through TikTok's official player embed.",
      "Use our local tools to trim, compress, and extract sound from your video drafts."
    ],
    faqs: [{ question: "Can I save TikTok videos directly?", answer: "You can save videos directly within the TikTok app when the creator has enabled downloads." }],
    relatedTools: ["tiktok-downloader", "tiktok-to-mp3", "instagram-reels-downloader"],
    metadata: { title: "TikTok Creator Hub | FreeVid", description: "TikTok tools and player embed", canonicalPath: "/tiktok/" }
  },

  "tiktok-downloader": {
    slug: "tiktok-downloader",
    platform: "tiktok",
    name: "TikTok Downloader Guide",
    h1: "TikTok Downloader & Official Save Guide",
    intro: "Everything you need to know about saving TikTok videos legally and managing your own content.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["Official TikTok Save"],
    instructions: ["Open TikTok, tap the Share icon, and select 'Save video'."],
    faqs: [{ question: "Why is the Save button missing on some videos?", answer: "The creator has chosen to turn off downloads in their privacy settings." }],
    relatedTools: ["tiktok-to-mp3", "instagram-reels-downloader"],
    metadata: { title: "TikTok Downloader Guide | FreeVid", description: "How to save TikTok videos", canonicalPath: "/tiktok-downloader/" }
  },

  "tiktok-to-mp3": {
    slug: "tiktok-to-mp3",
    platform: "tiktok",
    name: "TikTok Sound & MP3 Tool",
    h1: "Extract Sound & MP3 from TikTok Clips",
    intro: "Extract pristine audio from your saved video drafts into standard MP3 tracks.",
    toolType: "audio",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["MP3 Audio"],
    instructions: ["Select your video file and click 'Extract MP3 Audio'."],
    faqs: [{ question: "Can I use extracted audio in my own videos?", answer: "Ensure you have commercial rights or use royalty-free audio for monetized clips." }],
    relatedTools: ["extract-audio-from-video", "tiktok"],
    metadata: { title: "TikTok Audio & MP3 Tool | FreeVid", description: "Extract audio from clips", canonicalPath: "/tiktok-to-mp3/" }
  },

  "tiktok-story-downloader": {
    slug: "tiktok-story-downloader",
    platform: "tiktok",
    name: "TikTok Story Tools",
    h1: "TikTok Story Utilities & Trimmer",
    intro: "Optimize and format short-form 24h stories for TikTok.",
    toolType: "trim",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["Story Clips"],
    instructions: ["Trim and size your video clips."],
    faqs: [{ question: "How long do TikTok stories last?", answer: "TikTok stories expire after 24 hours." }],
    relatedTools: ["tiktok-downloader", "tiktok-to-mp3"],
    metadata: { title: "TikTok Story Tools | FreeVid", description: "TikTok story tools", canonicalPath: "/tiktok-story-downloader/" }
  },

  "how-to-download-tiktok-sounds": {
    slug: "how-to-download-tiktok-sounds",
    platform: "tiktok",
    name: "How to Download TikTok Sounds",
    h1: "How to Save & Use TikTok Sounds Safely",
    intro: "A complete step-by-step guide to saving, bookmarking, and extracting trending sounds on TikTok.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["Audio Guide"],
    instructions: ["Tap the sound disc in the bottom right corner of the TikTok screen, then tap 'Add to Favorites'."],
    faqs: [{ question: "Can I use trending sounds on YouTube Shorts?", answer: "Check licensing, as some TikTok sounds are restricted to TikTok's in-app music library." }],
    relatedTools: ["tiktok-to-mp3", "extract-audio-from-video"],
    metadata: { title: "How to Download TikTok Sounds Guide | FreeVid", description: "Guide to TikTok sounds", canonicalPath: "/how-to-download-tiktok-sounds/" }
  },

  // --- OTHER PLATFORMS ---
  "facebook-video-tools": {
    slug: "facebook-video-tools",
    platform: "facebook",
    name: "Facebook Video Tools",
    h1: "Facebook Video Optimizer & Tools",
    intro: "Compress and trim videos for Facebook feed, Watch, and Reels.",
    toolType: "compress",
    capability: "working_local_file",
    inputModes: ["local_file"],
    outputFormats: ["Facebook Compatible MP4"],
    instructions: ["Compress large files to speed up Facebook upload times."],
    faqs: [{ question: "What is Facebook's recommended video bitrate?", answer: "Continuous bitrates around 4 Mbps for 1080p." }],
    relatedTools: ["tiktok-downloader", "youtube-downloader"],
    metadata: { title: "Facebook Video Tools | FreeVid", description: "Facebook video utilities", canonicalPath: "/facebook-video-tools/" }
  },

  "pinterest": {
    slug: "pinterest",
    platform: "pinterest",
    name: "Pinterest Video Hub",
    h1: "Pinterest Video & Idea Pin Tools",
    intro: "Prepare vertical video pins and convert animations for Pinterest.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["official_embed", "local_file"],
    outputFormats: ["Pin Ready Clips"],
    instructions: ["Compress videos to Pinterest recommended 2:3 or 9:16 aspect ratio."],
    faqs: [{ question: "What is the max video length on Pinterest?", answer: "Pinterest supports videos between 4 seconds and 15 minutes." }],
    relatedTools: ["pinterest-video-tools", "pinterest-gif-tools"],
    metadata: { title: "Pinterest Video Tools | FreeVid", description: "Tools for Pinterest creators", canonicalPath: "/pinterest/" }
  },

  "pinterest-video-tools": {
    slug: "pinterest-video-tools",
    platform: "pinterest",
    name: "Pinterest Video Downloader",
    badge: "HD Pins",
    h1: "Pinterest Video Downloader",
    intro: "Download Pinterest videos and Idea Pins in HD MP4 format directly to your device.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["MP4 (HD)", "Thumbnail"],
    instructions: [
      "Copy the Pinterest video or Idea Pin link from the Pinterest app or website.",
      "Paste the link into the input box above and click Download.",
      "Select your preferred quality and save the MP4 video to your device."
    ],
    faqs: [{ question: "Can I download Pinterest videos in HD?", answer: "Yes, FreeVid fetches the highest available MP4 quality from Pinterest links." }],
    relatedTools: ["instagram-downloader", "tiktok-downloader", "youtube-shorts-downloader"],
    metadata: { title: "Pinterest Video Downloader - Save HD Video Pins | FreeVid", description: "Download Pinterest videos and Idea Pins in HD MP4 for free.", canonicalPath: "/pinterest-video-tools/" }
  },

  "pinterest-gif-tools": {
    slug: "pinterest-gif-tools",
    platform: "pinterest",
    name: "Pinterest GIF & Video Downloader",
    h1: "Download Pinterest GIFs & Videos",
    intro: "Save animated GIFs and short video pins from Pinterest in seconds.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["MP4", "GIF"],
    instructions: [
      "Copy the Pinterest pin URL.",
      "Paste it above and click Download to save to your device."
    ],
    faqs: [{ question: "Do I need an account to download Pinterest pins?", answer: "No registration or login is required." }],
    relatedTools: ["pinterest-video-tools", "instagram-downloader"],
    metadata: { title: "Pinterest GIF Downloader | FreeVid", description: "Download GIFs and videos from Pinterest.", canonicalPath: "/pinterest-gif-tools/" }
  },

  "why-pinterest-download-is-unavailable": {
    slug: "why-pinterest-download-is-unavailable",
    platform: "pinterest",
    name: "How to Save Pinterest Idea Pins",
    h1: "How to Save Pinterest Videos & Idea Pins",
    intro: "Step-by-step guide to saving public Pinterest video pins and Idea Pins as MP4 files on mobile and desktop.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["MP4 (HD)"],
    instructions: [
      "Open the Pinterest pin you want to save and tap Share → Copy Link.",
      "Paste the copied link into the input box above and click Download.",
      "Select Best Available (MP4) to save the pin to your device."
    ],
    faqs: [
      { question: "Can I save Pinterest Idea Pins as MP4?", answer: "Yes, copy the Idea Pin link and paste it into FreeVid to save it as an MP4 video." },
      { question: "Does it work on iOS and Android?", answer: "Yes, FreeVid works in Safari, Chrome, and all modern mobile browsers." }
    ],
    relatedTools: ["pinterest-video-tools", "pinterest-gif-tools", "youtube-downloader"],
    metadata: {
      title: "How to Save Pinterest Videos & Idea Pins | FreeVid",
      description: "Learn how to save public Pinterest video pins and Idea Pins in HD MP4 format.",
      canonicalPath: "/why-pinterest-download-is-unavailable/"
    }
  },

  "threads-video-tools": {
    slug: "threads-video-tools",
    platform: "threads",
    name: "Threads Video Downloader",
    badge: "HD MP4",
    h1: "Threads Video Downloader",
    intro: "Download public videos and clips from Meta Threads in HD MP4 format directly to your phone or computer with no watermark and no login.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["MP4 (HD)", "Audio"],
    instructions: [
      "Open the Threads app or website and copy the link of the public post containing the video.",
      "Paste the Threads URL into the input box above and click Download.",
      "Choose your preferred quality (Best Available, 1080p, or 720p) and save the MP4 file."
    ],
    faqs: [
      { question: "Can I download Threads videos on mobile?", answer: "Yes, FreeVid works on iPhone (Safari), Android (Chrome), Mac, and Windows browsers without installing an app." },
      { question: "Are Threads videos saved with sound?", answer: "Yes, all Threads MP4 downloads include original audio in sync." },
      { question: "Is FreeVid Threads Downloader free?", answer: "Yes, it is 100% free with unlimited downloads and no signup required." }
    ],
    relatedTools: ["instagram-downloader", "x-video-tools", "tiktok-downloader"],
    metadata: { title: "Threads Video Downloader - Save HD MP4 | FreeVid", description: "Download Meta Threads videos in HD MP4 with audio for free.", canonicalPath: "/threads-video-tools/" }
  },

  "dailymotion-video-tools": {
    slug: "dailymotion-video-tools",
    platform: "dailymotion",
    name: "Dailymotion Video Downloader",
    badge: "HD MP4",
    h1: "Dailymotion Video Downloader",
    intro: "Save Dailymotion videos in HD 1080p, 720p, or 480p MP4 format, or extract audio tracks directly in your browser.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["MP4 (HD)", "Audio"],
    instructions: [
      "Copy the Dailymotion video URL from your browser address bar or share menu.",
      "Paste the link into the FreeVid box above and select your desired quality.",
      "Click Download to save the MP4 or audio file directly to your device."
    ],
    faqs: [
      { question: "What qualities are supported for Dailymotion?", answer: "FreeVid supports Best Available, 1080p, 720p, 480p MP4, and Audio Only." },
      { question: "Do I need an account or browser extension?", answer: "No, FreeVid works online with zero registration or software installation." },
      { question: "Does it work on Android and iPhone?", answer: "Yes, you can download Dailymotion videos on both mobile and desktop browsers." }
    ],
    relatedTools: ["youtube-downloader", "facebook-video-tools", "x-video-tools"],
    metadata: { title: "Dailymotion Video Downloader - Save HD MP4 | FreeVid", description: "Download Dailymotion videos in HD MP4 or audio for free.", canonicalPath: "/dailymotion-video-tools/" }
  },

  "x-video-tools": {
    slug: "x-video-tools",
    platform: "x",
    name: "X (Twitter) Video Downloader",
    badge: "HD MP4",
    h1: "X (Twitter) Video Downloader",
    intro: "Download videos and animated GIFs from X (Twitter) posts in crisp HD MP4 format with full audio and zero watermarks.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["MP4 (HD)", "Audio"],
    instructions: [
      "Open the X (Twitter) post and tap Share → Copy link to post.",
      "Paste the post URL into the box above and choose your preferred resolution.",
      "Click Download to save the HD MP4 video directly to your device."
    ],
    faqs: [
      { question: "Can I download X (Twitter) videos in HD?", answer: "Yes, FreeVid downloads the highest resolution MP4 available on the post, up to 1080p." },
      { question: "Can I save Twitter GIFs too?", answer: "Yes, X/Twitter GIF posts are saved as lightweight MP4 files ready to share." },
      { question: "Does it work on iPhone and Android?", answer: "Yes, it works in Safari, Chrome, and all modern mobile browsers." }
    ],
    relatedTools: ["spotify-downloader", "instagram-downloader", "tiktok-downloader"],
    metadata: { title: "X (Twitter) Video Downloader - Save HD MP4 | FreeVid", description: "Download X and Twitter videos and GIFs in HD MP4 for free.", canonicalPath: "/x-video-tools/" }
  },

  "spotify-downloader": {
    slug: "spotify-downloader",
    platform: "spotify",
    name: "Spotify MP3 Downloader",
    badge: "320kbps MP3",
    h1: "Spotify Song & Audio Downloader",
    intro: "Download Spotify tracks as high-quality 320kbps MP3 audio files with album cover art.",
    toolType: "audio",
    capability: "official_embed_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["MP3 (320kbps)", "Cover Art"],
    instructions: [
      "Copy any Spotify song or track link from the Spotify app or web player.",
      "Paste the link into the box above and click Download.",
      "Click Download Audio to save the MP3 file to your device."
    ],
    faqs: [
      { question: "Can I download Spotify songs as MP3?", answer: "Yes! Paste any public Spotify track URL and FreeVid downloads it in high-quality MP3 format." },
      { question: "Does it work on mobile?", answer: "Yes, FreeVid works on iPhone, Android, Mac, and Windows browsers without installing an app." }
    ],
    relatedTools: ["youtube-to-mp3", "tiktok-to-mp3", "youtube-downloader"],
    metadata: { title: "Spotify MP3 Downloader - Download Songs in 320kbps | FreeVid", description: "Download Spotify tracks and audio in high-quality MP3 format for free.", canonicalPath: "/spotify-downloader/" }
  },

  "video-tools": {
    slug: "video-tools",
    platform: "general",
    name: "All Video Downloaders",
    h1: "All Free Video & Audio Downloaders",
    intro: "Download HD MP4 videos, Reels, Shorts, and 320kbps MP3 audio from YouTube, Instagram, TikTok, Spotify, Facebook, and more — completely free with no watermarks.",
    toolType: "platform-info",
    capability: "official_embed_only",
    inputModes: ["authorized_direct_url"],
    outputFormats: ["MP4 (HD / 1080p)", "MP3 (320kbps)"],
    instructions: ["Select any platform downloader below, paste your link, and save your video or audio in seconds."],
    faqs: [
      { question: "Are all downloaders free?", answer: "Yes, every video and audio downloader on FreeVid is 100% free with no signup, no daily limits, and no watermarks." },
      { question: "Which platforms can I download from?", answer: "You can download from YouTube, YouTube Shorts, Instagram Reels, TikTok, Spotify, Facebook, Pinterest, X (Twitter), Threads, and Dailymotion." }
    ],
    relatedTools: ["youtube-downloader", "instagram-downloader", "tiktok-downloader", "spotify-downloader", "facebook-video-tools", "x-video-tools"],
    metadata: { title: "All Video & Audio Downloaders | FreeVid", description: "Free online video and MP3 downloaders for YouTube, Instagram, TikTok, Spotify, Facebook, and X.", canonicalPath: "/video-tools/" }
  }
};
