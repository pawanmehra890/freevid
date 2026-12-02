import { NextRequest, NextResponse } from "next/server";

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(normalized);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host.includes("youtube.com") || host.includes("youtube-nocookie.com")) {
      const v = url.searchParams.get("v");
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = url.pathname.split("/").filter(Boolean);
      if (
        parts.length >= 2 &&
        ["shorts", "embed", "live", "v"].includes(parts[0]) &&
        /^[a-zA-Z0-9_-]{11}$/.test(parts[1])
      ) {
        return parts[1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

function decodeHtml(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

export async function GET(req: NextRequest) {
  const rawUrl = req.nextUrl.searchParams.get("url") || "";
  const videoId = extractYouTubeId(rawUrl);

  if (!videoId) {
    return NextResponse.json(
      { error: "Invalid YouTube URL or video ID." },
      { status: 400 }
    );
  }

  try {
    const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
    const res = await fetch(watchUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Unable to fetch video metadata from YouTube." },
        { status: 502 }
      );
    }

    const html = await res.text();

    let title = "";
    let channel = "";
    let description = "";
    let tags: string[] = [];

    const playerMatch = html.match(/var\s+ytInitialPlayerResponse\s*=\s*(\{[\s\S]*?\});\s*(?:var\s|<\/script>)/);
    if (playerMatch?.[1]) {
      try {
        const data = JSON.parse(playerMatch[1]);
        const details = data?.videoDetails;
        if (details) {
          title = details.title || "";
          channel = details.author || "";
          description = details.shortDescription || "";
          if (Array.isArray(details.keywords)) {
            tags = details.keywords.filter((k: unknown): k is string => typeof k === "string" && k.trim().length > 0);
          }
        }
      } catch {
        // Fallback to meta tags below
      }
    }

    if (!title) {
      const titleMatch = html.match(/<meta\s+name="title"\s+content="([^"]*)"/i) ||
        html.match(/<title>([\s\S]*?)<\/title>/i);
      if (titleMatch?.[1]) title = decodeHtml(titleMatch[1].replace(/\s*-\s*YouTube$/i, "").trim());
    }

    if (!description) {
      const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
      if (descMatch?.[1]) description = decodeHtml(descMatch[1]);
    }

    if (tags.length === 0) {
      const kwMatch = html.match(/<meta\s+name="keywords"\s+content="([^"]*)"/i);
      if (kwMatch?.[1]) {
        tags = decodeHtml(kwMatch[1])
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);
      }
    }

    const hashtagMatches = (`${title} ${description}`.match(/#[a-zA-Z0-9_]+/g) || []);
    const hashtags = Array.from(new Set(hashtagMatches));

    return NextResponse.json({
      videoId,
      title,
      channel,
      description,
      tags,
      hashtags,
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to extract YouTube tags. Please try again." },
      { status: 500 }
    );
  }
}
