import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

const SUPPORTED_HOSTS = [
  "instagram.com",
  "instagr.am",
  "youtube.com",
  "youtu.be",
  "facebook.com",
  "fb.watch",
  "tiktok.com",
  "threads.net",
  "threads.com",
  "x.com",
  "twitter.com",
];

function parseUrl(raw: string): string | null {
  try {
    const u = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    const host = u.hostname.toLowerCase();
    if (!SUPPORTED_HOSTS.some((h) => host.includes(h))) return null;
    return u.toString();
  } catch {
    return null;
  }
}

const MESSAGES: Record<string, string> = {
  not_ready: "Awaaz se notes abhi chalu nahi hai. Thodi der baad try kijiye.",
  busy: "Abhi bahut log use kar rahe hain. 30 second baad dobara try kijiye.",
  too_long: "Ye video 4 minute se lamba hai. Abhi sirf chhoti Reels aur Shorts ki awaaz se notes bante hain.",
  too_long_or_no_audio: "Is video ki awaaz nahi mil paayi. Shayad video lamba ya private hai.",
  failed: "Awaaz se notes nahi ban paaye. Link check karke dobara try kijiye.",
};

// Reel audio -> text. The heavy work (download + whisper) runs on the media worker.
export async function GET(request: NextRequest) {
  const url = parseUrl(request.nextUrl.searchParams.get("url")?.trim() || "");
  if (!url) {
    return NextResponse.json({ error: "Instagram, YouTube, Facebook ya X ka public link daaliye." }, { status: 400 });
  }
  const workerUrl = process.env.MEDIA_WORKER_URL?.replace(/\/$/, "");
  if (!workerUrl) {
    return NextResponse.json({ error: MESSAGES.not_ready, code: "not_ready" }, { status: 503 });
  }

  try {
    const resp = await fetch(`${workerUrl}/audio-notes?url=${encodeURIComponent(url)}`, {
      headers: process.env.MEDIA_WORKER_SECRET ? { "x-worker-secret": process.env.MEDIA_WORKER_SECRET } : undefined,
      signal: AbortSignal.timeout(58000),
    });
    const data = await resp.json().catch(() => ({}));
    if (!resp.ok || !data?.success) {
      const code = typeof data?.error === "string" && MESSAGES[data.error] ? data.error : "failed";
      const detail = typeof data?.detail === "string" ? data.detail.slice(0, 300) : undefined;
      return NextResponse.json({ error: MESSAGES[code], code, detail }, { status: resp.status === 200 ? 500 : resp.status });
    }
    const transcript = String(data.transcript || "").trim();
    if (!transcript) {
      return NextResponse.json(
        { error: "Is Reel mein koi boli hui baat nahi mili, sirf music hai.", code: "no_speech" },
        { status: 422 }
      );
    }
    return NextResponse.json(
      { success: true, url, transcript },
      { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" } }
    );
  } catch {
    return NextResponse.json({ error: MESSAGES.failed, code: "failed" }, { status: 504 });
  }
}
