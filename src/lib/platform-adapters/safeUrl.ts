// Safe URL Parser and Platform Inspector
import { PlatformId } from "@/types";

export interface ParsedPlatformUrl {
  isValid: boolean;
  platform: PlatformId | "unknown";
  cleanUrl: string;
  videoId?: string;
  embedUrl?: string;
  thumbnailUrl?: string;
  title?: string;
  author?: string;
  isSupportedDirectDownload: boolean;
  reason: string;
}

export function isSocialVideoPlatform(platform: PlatformId | "unknown"): boolean {
  return (
    platform === "youtube" ||
    platform === "instagram" ||
    platform === "tiktok" ||
    platform === "facebook" ||
    platform === "pinterest" ||
    platform === "x" ||
    platform === "threads" ||
    platform === "dailymotion" ||
    platform === "spotify"
  );
}

export function parseAndValidateUrl(inputUrl: string): ParsedPlatformUrl {
  try {
    const trimmed = inputUrl.trim();
    if (!trimmed) {
      return {
        isValid: false,
        platform: "unknown",
        cleanUrl: "",
        isSupportedDirectDownload: false,
        reason: "Please enter a valid link.",
      };
    }

    const parsed = new URL(trimmed.startsWith("http") ? trimmed : `https://${trimmed}`);
    const protocol = parsed.protocol.toLowerCase();
    if (protocol !== "http:" && protocol !== "https:") {
      return {
        isValid: false,
        platform: "unknown",
        cleanUrl: trimmed,
        isSupportedDirectDownload: false,
        reason: "Invalid protocol. Only HTTPS links are allowed.",
      };
    }

    const hostname = parsed.hostname.toLowerCase();

    // YouTube / YouTube Shorts Detection
    if (
      hostname.includes("youtube.com") ||
      hostname.includes("youtu.be") ||
      hostname.includes("youtube-nocookie.com")
    ) {
      let videoId = "";
      let isShorts = false;

      if (hostname.includes("youtu.be")) {
        videoId = parsed.pathname.slice(1).split("?")[0].split("/")[0];
      } else if (parsed.pathname.includes("/shorts/")) {
        isShorts = true;
        videoId = parsed.pathname.split("/shorts/")[1]?.split("/")[0]?.split("?")[0] || "";
      } else {
        videoId = parsed.searchParams.get("v") || "";
      }

      const cleanVideoId = videoId.replace(/[^a-zA-Z0-9_-]/g, "");

      if (cleanVideoId) {
        return {
          isValid: true,
          platform: "youtube",
          cleanUrl: parsed.href,
          videoId: cleanVideoId,
          embedUrl: `https://www.youtube-nocookie.com/embed/${cleanVideoId}?autoplay=1&rel=0`,
          thumbnailUrl: `https://img.youtube.com/vi/${cleanVideoId}/maxresdefault.jpg`,
          title: isShorts ? `YouTube Short (#${cleanVideoId})` : `YouTube Video (#${cleanVideoId})`,
          isSupportedDirectDownload: true,
          reason: "YouTube link detected.",
        };
      }
    }

    // TikTok Detection
    if (hostname.includes("tiktok.com")) {
      return {
        isValid: true,
        platform: "tiktok",
        cleanUrl: parsed.href,
        title: "TikTok Video",
        isSupportedDirectDownload: true,
        reason: "TikTok link detected.",
      };
    }

    // Instagram Detection
    if (hostname.includes("instagram.com") || hostname.includes("instagr.am")) {
      return {
        isValid: true,
        platform: "instagram",
        cleanUrl: parsed.href,
        title: "Instagram Reel / Video",
        isSupportedDirectDownload: true,
        reason: "Instagram link detected.",
      };
    }

    // Facebook Detection
    if (hostname.includes("facebook.com") || hostname.includes("fb.watch") || hostname.includes("fb.com")) {
      return {
        isValid: true,
        platform: "facebook",
        cleanUrl: parsed.href,
        title: "Facebook Video",
        isSupportedDirectDownload: true,
        reason: "Facebook link detected.",
      };
    }

    // Pinterest Detection
    if (hostname.includes("pinterest.") || hostname.includes("pin.it")) {
      return {
        isValid: true,
        platform: "pinterest",
        cleanUrl: parsed.href,
        title: "Pinterest Video / Pin",
        isSupportedDirectDownload: true,
        reason: "Pinterest link detected.",
      };
    }

    // X / Twitter Detection
    if (hostname === "x.com" || hostname.endsWith(".x.com") || hostname.includes("twitter.com") || hostname === "t.co") {
      return {
        isValid: true,
        platform: "x",
        cleanUrl: parsed.href,
        title: "X (Twitter) Video",
        isSupportedDirectDownload: true,
        reason: "X / Twitter link detected.",
      };
    }

    // Threads Detection
    if (hostname.includes("threads.net") || hostname.includes("threads.com")) {
      return {
        isValid: true,
        platform: "threads",
        cleanUrl: parsed.href,
        title: "Threads Video",
        isSupportedDirectDownload: true,
        reason: "Threads link detected.",
      };
    }

    // Dailymotion Detection
    if (hostname.includes("dailymotion.com") || hostname.includes("dai.ly")) {
      return {
        isValid: true,
        platform: "dailymotion",
        cleanUrl: parsed.href,
        title: "Dailymotion Video",
        isSupportedDirectDownload: true,
        reason: "Dailymotion link detected.",
      };
    }

    // Spotify Detection
    if (hostname.includes("spotify.com") || hostname.includes("spotify.link")) {
      return {
        isValid: true,
        platform: "spotify",
        cleanUrl: parsed.href,
        title: "Spotify Track (MP3)",
        isSupportedDirectDownload: true,
        reason: "Spotify link detected.",
      };
    }

    // Direct MP4 / WebM media link
    if (parsed.pathname.endsWith(".mp4") || parsed.pathname.endsWith(".webm")) {
      return {
        isValid: true,
        platform: "general",
        cleanUrl: parsed.href,
        title: parsed.pathname.split("/").pop() || "Direct Video File",
        isSupportedDirectDownload: true,
        reason: "Direct media link detected.",
      };
    }

    return {
      isValid: true,
      platform: "general",
      cleanUrl: parsed.href,
      title: hostname,
      isSupportedDirectDownload: false,
      reason: "Link recognized.",
    };
  } catch {
    return {
      isValid: false,
      platform: "unknown",
      cleanUrl: inputUrl,
      isSupportedDirectDownload: false,
      reason: "Invalid link format. Please check and try again.",
    };
  }
}
