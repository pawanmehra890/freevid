import { NextRequest, NextResponse } from "next/server";
import { execFile } from "child_process";
import { promisify } from "util";
import fs from "fs";
import path from "path";
import os from "os";

const execFileAsync = promisify(execFile);

export const maxDuration = 60;
export const dynamic = "force-dynamic";

const MAX_CAPTION = 5000;

interface CaptionResult {
  caption: string;
  title?: string;
  uploader?: string;
  thumbnail?: string;
  source: "worker" | "ytdlp" | "og";
}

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
  "pinterest.",
  "pin.it",
  "x.com",
  "twitter.com",
];

function parseUrl(raw: string): URL | null {
  try {
    const u = new URL(raw.startsWith("http") ? raw : `https://${raw}`);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    const host = u.hostname.toLowerCase();
    if (!SUPPORTED_HOSTS.some((h) => host.includes(h))) return null;
    return u;
  } catch {
    return null;
  }
}

function getYtDlpEnv(): NodeJS.ProcessEnv {
  if (fs.existsSync("/etc/ssl/cert.pem")) {
    return { ...process.env, SSL_CERT_FILE: "/etc/ssl/cert.pem" };
  }
  return process.env;
}

async function ensureYtDlpBinary(): Promise<string> {
  for (const p of ["/opt/homebrew/bin/yt-dlp", "/usr/local/bin/yt-dlp", "/usr/bin/yt-dlp"]) {
    if (fs.existsSync(p)) return p;
  }
  const tmpBin = path.join(os.tmpdir(), "yt-dlp");
  if (fs.existsSync(tmpBin)) return tmpBin;
  const downloadUrl =
    process.platform === "darwin"
      ? "https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp_macos"
      : "https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp_linux";
  const resp = await fetch(downloadUrl, { redirect: "follow" });
  if (!resp.ok) throw new Error(`Failed to download yt-dlp (${resp.status})`);
  fs.writeFileSync(tmpBin, Buffer.from(await resp.arrayBuffer()));
  fs.chmodSync(tmpBin, 0o755);
  return tmpBin;
}

// 1) The media worker (it has cookies/proxy, so Instagram works best there).
async function fromWorker(url: string): Promise<CaptionResult | null> {
  const workerUrl = process.env.MEDIA_WORKER_URL?.replace(/\/$/, "");
  if (!workerUrl) return null;
  try {
    const resp = await fetch(`${workerUrl}/info?url=${encodeURIComponent(url)}`, {
      headers: process.env.MEDIA_WORKER_SECRET ? { "x-worker-secret": process.env.MEDIA_WORKER_SECRET } : undefined,
      signal: AbortSignal.timeout(35000),
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    const v = data?.video;
    // Older workers don't send the caption; fall through to the next source.
    if (!v || typeof v.description !== "string" || !v.description.trim()) return null;
    return {
      caption: v.description.slice(0, MAX_CAPTION),
      title: v.title,
      uploader: v.uploader,
      thumbnail: v.thumbnail,
      source: "worker",
    };
  } catch {
    return null;
  }
}

// 2) yt-dlp on this server.
async function fromYtDlp(url: string): Promise<CaptionResult | null> {
  try {
    const bin = await ensureYtDlpBinary();
    const { stdout } = await execFileAsync(
      bin,
      ["--dump-json", "--skip-download", "--no-warnings", "--no-playlist", url],
      { timeout: 30000, env: getYtDlpEnv(), maxBuffer: 10 * 1024 * 1024 }
    );
    const info = JSON.parse(stdout);
    const caption = typeof info.description === "string" ? info.description : "";
    if (!caption.trim()) return null;
    return {
      caption: caption.slice(0, MAX_CAPTION),
      title: info.title,
      uploader: info.uploader || info.channel,
      thumbnail: info.thumbnail,
      source: "ytdlp",
    };
  } catch {
    return null;
  }
}

function decodeEntities(s: string) {
  return s
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)));
}

// 3) Instagram's own link-preview tags, as a last resort.
async function fromInstagramPreview(u: URL): Promise<CaptionResult | null> {
  if (!/instagram\.com|instagr\.am/i.test(u.hostname)) return null;
  try {
    const resp = await fetch(u.toString(), {
      headers: { "User-Agent": "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)" },
      signal: AbortSignal.timeout(10000),
    });
    if (!resp.ok) return null;
    const html = await resp.text();
    const meta = (prop: string) =>
      html.match(new RegExp(`<meta[^>]+property=["']${prop}["'][^>]+content=["']([^"']*)["']`, "i"))?.[1];
    const desc = decodeEntities(meta("og:description") || "");
    // "123 likes, 4 comments - user on May 1, 2026: "caption…"."
    const m = desc.match(/^[\s\S]*?:\s*"([\s\S]*)"\.?\s*$/);
    const caption = (m ? m[1] : "").trim();
    if (!caption) return null;
    const uploader = desc.match(/-\s*([A-Za-z0-9._]+)\s+on\s/)?.[1];
    return {
      caption: caption.slice(0, MAX_CAPTION),
      uploader,
      thumbnail: meta("og:image") ? decodeEntities(meta("og:image")!) : undefined,
      source: "og",
    };
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get("url")?.trim() || "";
  const u = parseUrl(raw);
  if (!u) {
    return NextResponse.json(
      { error: "Instagram, YouTube, Facebook, TikTok, Threads, Pinterest ya X ka public link daaliye." },
      { status: 400 }
    );
  }
  const url = u.toString();

  const result = (await fromWorker(url)) || (await fromYtDlp(url)) || (await fromInstagramPreview(u));

  if (!result) {
    return NextResponse.json(
      {
        error:
          "Is video ka caption nahi mila. Ho sakta hai video private ho, ya usme caption likha hi na ho.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json(
    { success: true, url, ...result },
    { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } }
  );
}
