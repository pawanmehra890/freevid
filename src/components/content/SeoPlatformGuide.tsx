import React from "react";
import { ToolPageConfig, PlatformId } from "@/types";

interface SeoPlatformGuideProps {
  config: ToolPageConfig;
}

const PLATFORM_DETAILS: Record<
  PlatformId,
  {
    label: string;
    contentTypes: string[];
    copyTip: string;
    searchKeywords: string[];
  }
> = {
  youtube: {
    label: "YouTube",
    contentTypes: ["YouTube Shorts", "1080p Full HD Videos", "720p & 480p MP4", "320kbps MP3 / M4A Audio", "HD Cover Thumbnails"],
    copyTip: "Open any YouTube video or Short, tap Share → Copy Link (or copy the URL from your browser address bar).",
    searchKeywords: [
      "youtube video download online for free",
      "youtube video downloader online",
      "download youtube videos mp3",
      "youtube short video download",
      "youtube shorts download",
      "convert youtube video to mp3",
      "youtube to mp3 converter 320 kbps",
      "youtube video download 4k",
    ],
  },
  instagram: {
    label: "Instagram",
    contentTypes: ["Instagram Reels", "Reels Audio (MP3)", "Public Feed Videos", "Carousel Video Clips", "Cover Thumbnails"],
    copyTip: "Open the Reel or post on Instagram, tap the three dots (⋯ / ⋮) or Share icon, and choose Copy Link.",
    searchKeywords: [
      "instagram reels download",
      "instagram reel downloader",
      "instagram reels video download",
      "instagram reels download hd",
      "instagram reels audio download",
      "instagram reel audio mp3 download",
      "instagram reels audio finder",
    ],
  },
  facebook: {
    label: "Facebook",
    contentTypes: ["Facebook Reels", "fb.com/share/r/ Links", "Facebook Watch Videos", "HD MP4 with AAC Audio", "Audio Tracks"],
    copyTip: "Tap Share on any public Facebook video or Reel and select Copy Link (supports both watch and share/r/ URLs).",
    searchKeywords: [
      "facebook reels video download",
      "facebook reels video download in gallery",
      "facebook reels video downloader",
      "facebook reels download video",
      "download facebook reels video",
    ],
  },
  tiktok: {
    label: "TikTok",
    contentTypes: ["TikTok Videos (No Watermark)", "HD MP4 Clips", "TikTok Sound / MP3", "Mobile & Desktop Saves"],
    copyTip: "Tap the Share arrow on any public TikTok video and select Copy Link.",
    searchKeywords: [
      "tiktok video downloader",
      "how to download tiktok videos on iphone",
      "tiktok video download without watermark",
      "how to download tiktok videos without watermark",
      "tiktok video downloader hd",
    ],
  },
  spotify: {
    label: "Spotify",
    contentTypes: ["MP3 Audio Tracks", "Podcasts & Clips", "Cover Artwork", "Mobile & Desktop Audio"],
    copyTip: "Open the track on Spotify, tap the three dots (⋯) → Share → Copy Song Link.",
    searchKeywords: [
      "download spotify songs",
      "spotify song download",
      "how to download songs on spotify",
      "spotify song downloader 320kbps",
    ],
  },
  pinterest: {
    label: "Pinterest",
    contentTypes: ["Pinterest Video Pins", "Idea Pins", "HD MP4 Clips", "Cover Images"],
    copyTip: "Open the Pinterest video Pin, tap Share or the three dots (⋯), and tap Copy Link.",
    searchKeywords: [
      "pinterest video download",
      "download pinterest video",
      "pinterest video downloader",
      "pinterest video downloader hd",
      "best pinterest video downloader",
    ],
  },
  x: {
    label: "Twitter",
    contentTypes: ["Twitter Videos", "GIF-style Clips (MP4)", "HD Video Posts", "Audio Extraction"],
    copyTip: "Tap the Share icon below any public Twitter (X) post containing a video and choose Copy Link.",
    searchKeywords: [
      "twitter video download",
      "twitter video downloader",
      "download twitter video",
      "download twitter video online",
      "twitter video download hd",
      "twitter videos download",
    ],
  },
  threads: {
    label: "Threads",
    contentTypes: ["Threads Video Posts", "HD MP4 Clips", "Audio Tracks"],
    copyTip: "Tap the Share icon on a public Threads video post and select Copy Link.",
    searchKeywords: ["threads video downloader", "download threads video hd", "save threads reel mp4"],
  },
  dailymotion: {
    label: "Dailymotion",
    contentTypes: ["Dailymotion HD Videos", "MP4 Clips", "Audio Tracks"],
    copyTip: "Copy the Dailymotion video URL from the Share menu or browser address bar.",
    searchKeywords: ["dailymotion video downloader", "download dailymotion hd mp4", "dailymotion to mp3"],
  },
  general: {
    label: "Social Video",
    contentTypes: ["HD MP4 Videos", "Shorts & Reels", "MP3 / M4A Audio", "Cover Thumbnails"],
    copyTip: "Copy any public video or audio link using the platform Share button or browser address bar.",
    searchKeywords: ["free online video downloader", "hd mp4 video saver", "320kbps mp3 downloader"],
  },
};

export default function SeoPlatformGuide({ config }: SeoPlatformGuideProps) {
  const info = PLATFORM_DETAILS[config.platform] || PLATFORM_DETAILS.general;

  return (
    <section className="rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white p-5 sm:p-8 shadow-sm space-y-8">
      {/* 1. Editorial Overview */}
      <div className="space-y-3">
        <h2 className="text-lg sm:text-2xl font-extrabold text-zinc-900">
          {config.name} — Fast, Free &amp; No Watermark
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
          FreeVid&apos;s {config.name} lets you save public {info.label} videos, Reels, Shorts, and audio tracks directly from your browser without installing any app, browser extension, or creating an account. Every download is processed cleanly in MP4 (H.264 + AAC audio) or MP3/M4A format so it plays smoothly with sound on iPhone, Android, Mac, and Windows.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {info.contentTypes.map((type) => (
            <span
              key={type}
              className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200"
            >
              {type}
            </span>
          ))}
        </div>
      </div>

      {/* 2. Device-Specific Step-by-Step Guide (iPhone / Android / Desktop) */}
      <div className="space-y-3">
        <h2 className="text-base sm:text-xl font-extrabold text-zinc-900">
          How to Download {info.label} Videos on Any Device
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-2">
            <h3 className="text-sm font-extrabold text-zinc-900">iPhone &amp; iPad (iOS Safari)</h3>
            <ol className="list-decimal list-inside space-y-1.5 text-xs text-zinc-600 leading-relaxed">
              <li>{info.copyTip}</li>
              <li>Paste the link into the {config.name} box above and tap <strong>Download</strong>.</li>
              <li>Preview the video right on the page, then tap <strong>Save to Device</strong> → <strong>Save Video</strong> or <strong>Save to Files</strong>.</li>
            </ol>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-2">
            <h3 className="text-sm font-extrabold text-zinc-900">Android (Chrome / Browser)</h3>
            <ol className="list-decimal list-inside space-y-1.5 text-xs text-zinc-600 leading-relaxed">
              <li>{info.copyTip}</li>
              <li>Paste the URL into FreeVid and tap <strong>Download</strong>.</li>
              <li>Wait for progress to reach 100%, then tap <strong>Save to Device</strong> to store the MP4/MP3 in your Downloads or Gallery.</li>
            </ol>
          </div>

          <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-2">
            <h3 className="text-sm font-extrabold text-zinc-900">Windows &amp; Mac (Desktop)</h3>
            <ol className="list-decimal list-inside space-y-1.5 text-xs text-zinc-600 leading-relaxed">
              <li>Copy the public {info.label} URL from your browser address bar.</li>
              <li>Paste it above and choose <strong>1080p</strong>, <strong>720p</strong>, or <strong>Audio Only</strong>.</li>
              <li>Your file downloads automatically to your computer&apos;s Downloads folder.</li>
            </ol>
          </div>
        </div>
      </div>

      {/* 3. Formats & Quality Comparison Table */}
      <div className="space-y-3">
        <h2 className="text-base sm:text-xl font-extrabold text-zinc-900">
          {config.name} — Supported Formats &amp; Quality Options
        </h2>
        <div className="overflow-x-auto rounded-xl border border-zinc-200">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-zinc-50 text-zinc-800 font-bold border-b border-zinc-200">
              <tr>
                <th className="py-3 px-4">Quality / Format</th>
                <th className="py-3 px-4">Container &amp; Codec</th>
                <th className="py-3 px-4">Best For</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 text-zinc-700">
              <tr>
                <td className="py-3 px-4 font-semibold text-zinc-900">1080p Full HD</td>
                <td className="py-3 px-4">MP4 (H.264 + AAC)</td>
                <td className="py-3 px-4">Crisp desktop &amp; mobile playback with audio</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-zinc-900">720p HD</td>
                <td className="py-3 px-4">MP4 (H.264 + AAC)</td>
                <td className="py-3 px-4">Fast downloads &amp; WhatsApp/social sharing</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-zinc-900">480p SD</td>
                <td className="py-3 px-4">MP4 (H.264 + AAC)</td>
                <td className="py-3 px-4">Low data usage &amp; quick previews</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-zinc-900">Audio Only</td>
                <td className="py-3 px-4">MP3 / M4A (up to 320kbps)</td>
                <td className="py-3 px-4">Music, podcasts, Reels audio &amp; ringtones</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-zinc-900">HD Cover Thumbnail</td>
                <td className="py-3 px-4">JPG / PNG</td>
                <td className="py-3 px-4">Full-resolution video cover artwork</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Key Benefits & Privacy Note */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { title: "No App Required", desc: "Runs 100% online in Chrome, Safari, Edge, and Firefox." },
          { title: "Original Quality", desc: "Preserves original HD resolution with no added watermarks." },
          { title: "Audio Included", desc: "Merges AAC audio cleanly so videos play with sound on iOS & Android." },
          { title: "Quick URL Shortcut", desc: "Open freevid.in/?url=YOUR_LINK to pre-load any video instantly." },
        ].map((item) => (
          <div key={item.title} className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1">
            <h3 className="text-xs font-extrabold text-zinc-900">{item.title}</h3>
            <p className="text-[11px] text-zinc-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="space-y-2 border-t border-zinc-200 pt-4">
        <p className="text-[11px] font-bold text-zinc-700 uppercase tracking-wider">
          Related {info.label} Searches
        </p>
        <div className="flex flex-wrap gap-1.5">
          {info.searchKeywords.map((kw) => (
            <span
              key={kw}
              className="px-2.5 py-1 rounded-lg bg-zinc-100 text-zinc-700 text-[11px] font-medium"
            >
              {kw}
            </span>
          ))}
        </div>
      </div>

      <p className="text-[11px] text-zinc-500 border-t border-zinc-200 pt-4 leading-relaxed">
        <strong>Note:</strong> FreeVid works only with publicly accessible {info.label} links and does not store your download history on external servers. Always respect creator copyrights and platform terms when saving media for personal or authorized offline use.
      </p>
    </section>
  );
}
