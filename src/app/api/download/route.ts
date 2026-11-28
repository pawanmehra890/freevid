import { NextRequest, NextResponse } from "next/server";
import { execFile } from "child_process";
import { promisify } from "util";
import fs from "fs";
import path from "path";
import os from "os";

const execFileAsync = promisify(execFile);

export const maxDuration = 60;
export const dynamic = "force-dynamic";

function getYtDlpEnv(): NodeJS.ProcessEnv {
  if (fs.existsSync("/etc/ssl/cert.pem")) {
    return { ...process.env, SSL_CERT_FILE: "/etc/ssl/cert.pem" };
  }
  return process.env;
}

async function ensureYtDlpBinary(): Promise<string> {
  // 1. Check standard local/system locations first
  const candidates = [
    "/Library/Frameworks/Python.framework/Versions/3.14/bin/yt-dlp",
    "/opt/homebrew/bin/yt-dlp",
    "/usr/local/bin/yt-dlp",
    "/usr/bin/yt-dlp",
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }

  // 2. Check PATH via `which yt-dlp`
  try {
    const { stdout } = await execFileAsync("which", ["yt-dlp"], { timeout: 3000 });
    const found = stdout.trim();
    if (found && fs.existsSync(found)) return found;
  } catch {
    // not in PATH
  }

  // 3. On Linux serverless (e.g., Vercel), auto-download official standalone yt-dlp_linux to /tmp/yt-dlp
  const tmpBin = path.join(os.tmpdir(), "yt-dlp");
  if (fs.existsSync(tmpBin)) {
    return tmpBin;
  }

  const downloadUrl =
    process.platform === "darwin"
      ? "https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp_macos"
      : "https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp_linux";

  const resp = await fetch(downloadUrl, { redirect: "follow" });
  if (!resp.ok) {
    throw new Error(`Failed to download yt-dlp binary (${resp.status})`);
  }
  const buf = Buffer.from(await resp.arrayBuffer());
  fs.writeFileSync(tmpBin, buf);
  fs.chmodSync(tmpBin, 0o755);
  return tmpBin;
}

async function getFfmpegPath(): Promise<string | null> {
  const localFfmpeg = path.join(process.cwd(), "node_modules", "ffmpeg-static", "ffmpeg");
  if (fs.existsSync(localFfmpeg)) {
    return localFfmpeg;
  }
  try {
    const { stdout } = await execFileAsync("which", ["ffmpeg"], { timeout: 3000 });
    return stdout.trim() || null;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("url");

  if (!url) {
    return NextResponse.json({ error: "Missing 'url' parameter" }, { status: 400 });
  }

  if (!isSupportedVideoUrl(url)) {
    return NextResponse.json(
      { error: "Unsupported URL. Supported: YouTube, Spotify, Instagram, TikTok, Facebook, Pinterest, X, Threads, Dailymotion." },
      { status: 400 }
    );
  }

  try {
    const workerUrl = process.env.MEDIA_WORKER_URL?.replace(/\/$/, "");
    if (workerUrl && !isSpotifyUrl(url) && !isTikTokUrl(url)) {
      try {
        const workerResp = await fetch(`${workerUrl}/info?url=${encodeURIComponent(url)}`, {
          headers: process.env.MEDIA_WORKER_SECRET
            ? { "x-worker-secret": process.env.MEDIA_WORKER_SECRET }
            : undefined,
        });
        if (workerResp.ok) {
          const data = await workerResp.json();
          return NextResponse.json(data);
        }
      } catch (err) {
        console.warn("[worker/info] fallback to serverless yt-dlp:", err);
      }
    }

    if (isSpotifyUrl(url)) {
      const spotifyInfo = await fetchSpotifyTrackInfo(url);
      return NextResponse.json({
        success: true,
        video: {
          id: spotifyInfo.id,
          title: spotifyInfo.title,
          thumbnail: spotifyInfo.thumbnail,
          uploader: spotifyInfo.artist || "Spotify",
          formats: [
            { quality: "audio", label: "MP3 Audio (320kbps)", hasVideo: false, hasAudio: true },
          ],
        },
      });
    }

    const ytDlp = await ensureYtDlpBinary();
    const { stdout } = await execFileAsync(
      ytDlp,
      ["--js-runtimes", "node", "--dump-json", "--no-warnings", "--no-playlist", sanitizeUrl(url)],
      { timeout: 30000, env: getYtDlpEnv(), maxBuffer: 10 * 1024 * 1024 }
    );

    const info = JSON.parse(stdout);

    return NextResponse.json({
      success: true,
      video: {
        id: info.id,
        title: info.title,
        description: info.description?.substring(0, 200),
        duration: info.duration,
        thumbnail: info.thumbnail,
        uploader: info.uploader,
        view_count: info.view_count,
        like_count: info.like_count,
        upload_date: info.upload_date,
        formats: getSimplifiedFormats(info.formats || []),
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch video info";
    console.error("yt-dlp info error:", message);
    return NextResponse.json({ error: "Could not fetch video info. Please check the URL." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  let filePathToClean: string | null = null;

  try {
    const body = await request.json();
    const { url, quality } = body;

    if (!url) {
      return NextResponse.json({ error: "Missing 'url'" }, { status: 400 });
    }

    if (!isSupportedVideoUrl(url)) {
      return NextResponse.json(
        { error: "Unsupported URL. Supported: YouTube, Spotify, Instagram, TikTok, Facebook, Pinterest, X, Threads, Dailymotion." },
        { status: 400 }
      );
    }

    const workerUrl = process.env.MEDIA_WORKER_URL?.replace(/\/$/, "");
    if (workerUrl && !isSpotifyUrl(url) && !isTikTokUrl(url)) {
      try {
        const workerResp = await fetch(`${workerUrl}/download`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(process.env.MEDIA_WORKER_SECRET
              ? { "x-worker-secret": process.env.MEDIA_WORKER_SECRET }
              : {}),
          },
          body: JSON.stringify({ url, quality }),
        });

        if (workerResp.ok) {
          return new NextResponse(workerResp.body, {
            status: 200,
            headers: {
              "Content-Type": workerResp.headers.get("content-type") || "video/mp4",
              "Content-Disposition":
                workerResp.headers.get("content-disposition") || 'attachment; filename="freevid_media.mp4"',
              ...(workerResp.headers.get("content-length")
                ? { "Content-Length": workerResp.headers.get("content-length")! }
                : {}),
              ...(workerResp.headers.get("x-video-filename")
                ? { "X-Video-Filename": workerResp.headers.get("x-video-filename")! }
                : {}),
            },
          });
        }
        const errData = await workerResp.json().catch(() => ({}));
        console.warn("[worker/download] failed, falling back to serverless yt-dlp:", errData.error || workerResp.status);
      } catch (err) {
        console.warn("[worker/download] error, falling back to serverless yt-dlp:", err);
      }
    }

    const ytDlp = await ensureYtDlpBinary();
    const sanitized = sanitizeUrl(url);
    const isSpotify = isSpotifyUrl(url);
    const tmpDir = os.tmpdir();
    const jobId = `ytdl_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const outputTemplate = path.join(tmpDir, `${jobId}_%(id)s.%(ext)s`);

    const ffmpegPath = await getFfmpegPath();

    let targetInput = sanitized;
    let spotifyTitle = "";

    if (isSpotify) {
      const spotifyInfo = await fetchSpotifyTrackInfo(url);
      spotifyTitle = spotifyInfo.title;
      const query = `${spotifyInfo.title} ${spotifyInfo.artist || ""} audio`
        .replace(/["'`$&|;]/g, " ")
        .trim();
      targetInput = `ytsearch1:${query}`;
    }

    const args: string[] = ["--js-runtimes", "node"];
    if (ffmpegPath) {
      args.push("--ffmpeg-location", ffmpegPath);
    }

    if (quality === "audio" || isSpotify) {
      if (ffmpegPath) {
        args.push("-f", "bestaudio", "--extract-audio", "--audio-format", "mp3", "--audio-quality", "0");
      } else {
        args.push("-f", "bestaudio[ext=m4a]/bestaudio/best");
      }
    } else if (ffmpegPath) {
      args.push("--merge-output-format", "mp4");
      if (quality === "720p") {
        args.push("-f", "bestvideo[height<=720][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=720]+bestaudio/best[height<=720]/best");
      } else if (quality === "480p") {
        args.push("-f", "bestvideo[height<=480][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=480]+bestaudio/best[height<=480]/best");
      } else if (quality === "1080p") {
        args.push("-f", "bestvideo[height<=1080][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=1080]+bestaudio/best[height<=1080]/best");
      } else {
        args.push("-f", "bestvideo[height<=1080][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=1080]+bestaudio/best[height<=1080]/best");
      }
    } else {
      if (quality === "720p") {
        args.push("-f", "best[height<=720][ext=mp4]/best[ext=mp4]/best");
      } else if (quality === "480p") {
        args.push("-f", "best[height<=480][ext=mp4]/best[ext=mp4]/best");
      } else if (quality === "360p") {
        args.push("-f", "best[height<=360][ext=mp4]/best[ext=mp4]/best");
      } else {
        args.push("-f", "best[ext=mp4]/best");
      }
    }

    args.push("--no-playlist", "--no-warnings", "-o", outputTemplate, targetInput);

    console.log("[yt-dlp] Running:", ytDlp, args.join(" "));
    await execFileAsync(ytDlp, args, {
      timeout: 0,
      env: getYtDlpEnv(),
      maxBuffer: 50 * 1024 * 1024,
    });

    const downloadedFile = fs
      .readdirSync(tmpDir)
      .filter((f) => f.startsWith(`${jobId}_`) && !f.endsWith(".part") && !f.endsWith(".ytdl"))[0];

    if (!downloadedFile) {
      return NextResponse.json({ error: "Download completed but file not found" }, { status: 500 });
    }

    const filePath = path.join(tmpDir, downloadedFile);
    filePathToClean = filePath;
    const stat = fs.statSync(filePath);

    let cleanTitle =
      isSpotify && spotifyTitle
        ? spotifyTitle.replace(/[^a-zA-Z0-9_\-\s]/g, "").replace(/\s+/g, "_").substring(0, 80) || "spotify_track"
        : "freevid_media";

    if (!isSpotify) {
      try {
        const { stdout: titleOut } = await execFileAsync(
          ytDlp,
          ["--js-runtimes", "node", "--get-title", "--no-warnings", "--no-playlist", sanitized],
          { timeout: 15000, env: getYtDlpEnv() }
        );
        const formatted = titleOut
          .trim()
          .replace(/[^a-zA-Z0-9_\-\s]/g, "")
          .replace(/\s+/g, "_")
          .substring(0, 80);
        if (formatted) cleanTitle = formatted;
      } catch {
        // fallback title
      }
    }

    const actualExt =
      path.extname(downloadedFile).replace(".", "").toLowerCase() || (quality === "audio" ? "m4a" : "mp4");
    const contentTypeMap: Record<string, string> = {
      mp4: "video/mp4",
      webm: "video/webm",
      mp3: "audio/mpeg",
      m4a: "audio/mp4",
    };
    const contentType = contentTypeMap[actualExt] || "application/octet-stream";
    const fileName = `${cleanTitle}.${actualExt}`;

    const nodeStream = fs.createReadStream(filePath);
    const webStream = new ReadableStream({
      start(controller) {
        nodeStream.on("data", (chunk) => controller.enqueue(chunk));
        nodeStream.on("end", () => {
          controller.close();
          try {
            fs.unlinkSync(filePath);
          } catch {}
        });
        nodeStream.on("error", (err) => {
          controller.error(err);
          try {
            fs.unlinkSync(filePath);
          } catch {}
        });
      },
      cancel() {
        nodeStream.destroy();
        try {
          fs.unlinkSync(filePath);
        } catch {}
      },
    });
    filePathToClean = null;

    return new NextResponse(webStream, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Content-Length": stat.size.toString(),
        "X-Video-Title": encodeURIComponent(cleanTitle),
        "X-Video-Filename": encodeURIComponent(fileName),
        "X-Video-Size": stat.size.toString(),
      },
    });
  } catch (err: unknown) {
    if (filePathToClean) {
      try {
        fs.unlinkSync(filePathToClean);
      } catch {
        // ignore
      }
    }
    const rawMessage = err instanceof Error ? err.message : "Download failed";
    console.error("yt-dlp download error:", rawMessage);

    let userMessage = "Download failed. Please check the URL and try again.";
    if (rawMessage.includes("Sign in to confirm") || rawMessage.includes("not a bot")) {
      userMessage = "YouTube blocked this cloud server IP. Try downloading the HD thumbnail or another platform link.";
    } else if (rawMessage.includes("Private video") || rawMessage.includes("unavailable")) {
      userMessage = "This video is private or unavailable.";
    }

    return NextResponse.json({ error: userMessage }, { status: 500 });
  }
}

// --- Helpers ---

function isSupportedVideoUrl(url: string): boolean {
  try {
    const parsed = new URL(url.startsWith("http") ? url : `https://${url}`);
    const host = parsed.hostname.toLowerCase();
    const supportedHosts = [
      "youtube.com",
      "youtu.be",
      "youtube-nocookie.com",
      "instagram.com",
      "instagr.am",
      "tiktok.com",
      "facebook.com",
      "fb.watch",
      "fb.com",
      "pinterest.",
      "pin.it",
      "x.com",
      "twitter.com",
      "t.co",
      "threads.net",
      "threads.com",
      "dailymotion.com",
      "dai.ly",
      "spotify.com",
      "spotify.link",
    ];
    return supportedHosts.some((h) => host.includes(h));
  } catch {
    return false;
  }
}

function isSpotifyUrl(url: string): boolean {
  try {
    const parsed = new URL(url.startsWith("http") ? url : `https://${url}`);
    const host = parsed.hostname.toLowerCase();
    return host.includes("spotify.com") || host.includes("spotify.link");
  } catch {
    return false;
  }
}

function isTikTokUrl(url: string): boolean {
  try {
    const parsed = new URL(url.startsWith("http") ? url : `https://${url}`);
    const host = parsed.hostname.toLowerCase();
    return host.includes("tiktok.com") || host.includes("vm.tiktok.com") || host.includes("vt.tiktok.com");
  } catch {
    return false;
  }
}

async function fetchSpotifyTrackInfo(url: string): Promise<{
  id: string;
  title: string;
  artist?: string;
  thumbnail?: string;
}> {
  const oembedUrl = `https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`;
  const resp = await fetch(oembedUrl, { next: { revalidate: 3600 } });
  if (!resp.ok) {
    throw new Error("Could not fetch Spotify track metadata");
  }
  const data = await resp.json();
  const title: string = data.title || "Spotify Track";
  const thumbnail: string | undefined = data.thumbnail_url;

  let artist: string | undefined;
  try {
    const pageResp = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    if (pageResp.ok) {
      const html = await pageResp.text();
      const match = html.match(/<title>([^<]+)<\/title>/i);
      if (match && match[1]) {
        const byMatch = match[1].match(/by\s+([^|]+)\s*\|/i);
        if (byMatch && byMatch[1]) {
          artist = byMatch[1].trim();
        }
      }
    }
  } catch {
    // optional artist enrichment
  }

  return {
    id: url.split("/").pop()?.split("?")[0] || "spotify",
    title,
    artist,
    thumbnail,
  };
}

function sanitizeUrl(url: string): string {
  return url.trim();
}

interface YtFormat {
  format_id: string;
  ext: string;
  resolution?: string;
  height?: number;
  width?: number;
  filesize?: number;
  filesize_approx?: number;
  vcodec?: string;
  acodec?: string;
  fps?: number;
  tbr?: number;
  format_note?: string;
}

function getSimplifiedFormats(formats: YtFormat[]) {
  const seen = new Set<string>();
  const simplified: Array<{ quality: string; label: string; hasVideo: boolean; hasAudio: boolean; size?: string }> = [
    { quality: "best", label: "Best Available (MP4)", hasVideo: true, hasAudio: true },
  ];

  const resolutions = [
    { height: 1080, label: "1080p Full HD" },
    { height: 720, label: "720p HD" },
    { height: 480, label: "480p SD" },
    { height: 360, label: "360p" },
  ];

  for (const res of resolutions) {
    const matching = formats.find(
      (f) => f.height === res.height && f.vcodec && f.vcodec !== "none"
    );
    if (matching && !seen.has(res.label)) {
      seen.add(res.label);
      const size = matching.filesize || matching.filesize_approx;
      simplified.push({
        quality: `${res.height}p`,
        label: res.label,
        hasVideo: true,
        hasAudio: !!(matching.acodec && matching.acodec !== "none"),
        size: size ? formatFileSize(size) : undefined,
      });
    }
  }

  const audioFormat = formats.find((f) => f.acodec && f.acodec !== "none" && (!f.vcodec || f.vcodec === "none"));
  if (audioFormat) {
    const size = audioFormat.filesize || audioFormat.filesize_approx;
    simplified.push({
      quality: "audio",
      label: "Audio Only",
      hasVideo: false,
      hasAudio: true,
      size: size ? formatFileSize(size) : undefined,
    });
  }

  return simplified;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}
