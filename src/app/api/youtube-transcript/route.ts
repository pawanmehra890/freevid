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
    .replace(/&#39;/g, "'")
    .replace(/\n+/g, " ")
    .trim();
}

interface CaptionTrack {
  baseUrl: string;
  languageCode: string;
  name?: { simpleText?: string };
}

interface TranscriptSegment {
  startMs: number;
  durationMs: number;
  text: string;
}

export async function GET(req: NextRequest) {
  const rawUrl = req.nextUrl.searchParams.get("url") || "";
  const requestedLang = (req.nextUrl.searchParams.get("lang") || "").trim().toLowerCase();
  const videoId = extractYouTubeId(rawUrl);

  if (!videoId) {
    return NextResponse.json(
      { error: "Invalid YouTube URL or video ID." },
      { status: 400 }
    );
  }

  try {
    const workerBase = (
      process.env.MEDIA_WORKER_URL ||
      process.env.NEXT_PUBLIC_MEDIA_WORKER_URL ||
      "https://freevid-production-316e6636.up.railway.app"
    ).replace(/\/$/, "");

    try {
      const workerRes = await fetch(
        `${workerBase}/api/transcript?url=${encodeURIComponent(
          `https://www.youtube.com/watch?v=${videoId}`
        )}&lang=${encodeURIComponent(requestedLang || "en")}`,
        { signal: AbortSignal.timeout(12000) }
      );
      if (workerRes.ok) {
        const workerData = await workerRes.json();
        if (Array.isArray(workerData?.segments) && workerData.segments.length > 0) {
          return NextResponse.json(workerData);
        }
      }
    } catch {
      // Fall back to direct YouTube Innertube extraction
    }

    const watchRes = await fetch(`https://www.youtube.com/watch?v=${videoId}`, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!watchRes.ok) {
      return NextResponse.json(
        { error: "Could not load YouTube video page." },
        { status: 502 }
      );
    }

    const html = await watchRes.text();
    const apiKeyMatch = html.match(/"INNERTUBE_API_KEY":"([^"]+)"/);
    const playerMatch = html.match(
      /var\s+ytInitialPlayerResponse\s*=\s*(\{[\s\S]*?\});\s*(?:var\s|<\/script>)/
    );

    let playerData = playerMatch?.[1] ? JSON.parse(playerMatch[1]) : null;
    let title: string = playerData?.videoDetails?.title || "YouTube Video";
    let channel: string = playerData?.videoDetails?.author || "";
    let tracks: CaptionTrack[] =
      playerData?.captions?.playerCaptionsTracklistRenderer?.captionTracks || [];

    // Mobile Innertube player endpoints return PO-token-free captionTrack URLs
    if (apiKeyMatch?.[1]) {
      for (const client of [
        {
          clientName: "ANDROID",
          clientVersion: "20.10.38",
          ua: "com.google.android.youtube/20.10.38 (Linux; U; Android 11) gzip",
        },
        {
          clientName: "IOS",
          clientVersion: "20.10.4",
          ua: "com.google.ios.youtube/20.10.4 (iPhone16,2; U; CPU iOS 18_3_2 like Mac OS X;)",
        },
      ]) {
        try {
          const innerRes = await fetch(
            `https://www.youtube.com/youtubei/v1/player?key=${apiKeyMatch[1]}&prettyPrint=false`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "User-Agent": client.ua,
              },
              body: JSON.stringify({
                context: {
                  client: {
                    clientName: client.clientName,
                    clientVersion: client.clientVersion,
                    hl: "en",
                    gl: "US",
                  },
                },
                videoId,
              }),
              signal: AbortSignal.timeout(8000),
            }
          );
          if (innerRes.ok) {
            const innerJson = await innerRes.json();
            const innerTracks: CaptionTrack[] =
              innerJson?.captions?.playerCaptionsTracklistRenderer?.captionTracks || [];
            if (innerTracks.length > 0) {
              playerData = innerJson;
              tracks = innerTracks;
              title = innerJson?.videoDetails?.title || title;
              channel = innerJson?.videoDetails?.author || channel;
              break;
            }
          }
        } catch {
          // Try next Innertube client
        }
      }
    }

    if (!Array.isArray(tracks) || tracks.length === 0) {
      return NextResponse.json(
        { error: "No captions or subtitles are available for this video." },
        { status: 404 }
      );
    }

    const selectedTrack =
      (requestedLang
        ? tracks.find((t) => t.languageCode.toLowerCase() === requestedLang)
        : undefined) ||
      tracks.find((t) => t.languageCode.toLowerCase() === "en") ||
      tracks.find((t) => t.languageCode.toLowerCase().startsWith("en")) ||
      tracks[0];

    const json3Url = `${selectedTrack.baseUrl}${selectedTrack.baseUrl.includes("?") ? "&" : "?"}fmt=json3`;
    const capRes = await fetch(json3Url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      },
      signal: AbortSignal.timeout(10000),
    });

    const segments: TranscriptSegment[] = [];

    if (capRes.ok) {
      const rawText = await capRes.text();
      if (rawText.trim().startsWith("{")) {
        const capJson = JSON.parse(rawText);
        const events = Array.isArray(capJson?.events) ? capJson.events : [];
        for (const ev of events) {
          if (!Array.isArray(ev?.segs)) continue;
          const text = ev.segs
            .map((s: { utf8?: string }) => s?.utf8 || "")
            .join("")
            .replace(/\s+/g, " ")
            .trim();
          if (text) {
            segments.push({
              startMs: Number(ev.tStartMs || 0),
              durationMs: Number(ev.dDurationMs || 2500),
              text,
            });
          }
        }
      }
    }

    if (segments.length === 0) {
      const xmlRes = await fetch(selectedTrack.baseUrl, {
        signal: AbortSignal.timeout(10000),
      });
      if (xmlRes.ok) {
        const xml = await xmlRes.text();
        const matches = xml.match(/<text[^>]*>[\s\S]*?<\/text>/g) || [];
        for (const tag of matches) {
          const startM = tag.match(/start="([^"]+)"/);
          const durM = tag.match(/dur="([^"]+)"/);
          const inner = tag.replace(/<text[^>]*>/, "").replace(/<\/text>$/, "");
          const clean = decodeHtml(inner);
          if (clean) {
            segments.push({
              startMs: Math.round(parseFloat(startM?.[1] || "0") * 1000),
              durationMs: Math.round(parseFloat(durM?.[1] || "2.5") * 1000),
              text: clean,
            });
          }
        }
      }
    }

    if (segments.length === 0) {
      return NextResponse.json(
        { error: "Transcript is empty or unavailable for this video." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      videoId,
      title,
      channel,
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      selectedLanguage: selectedTrack.languageCode,
      languages: tracks.map((t) => ({
        code: t.languageCode,
        name: t.name?.simpleText || t.languageCode.toUpperCase(),
      })),
      segments,
      plainText: segments.map((s) => s.text).join(" "),
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch YouTube transcript. Please try again." },
      { status: 500 }
    );
  }
}
