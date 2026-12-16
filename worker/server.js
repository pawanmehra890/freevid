const express = require("express");
const { execFile } = require("child_process");
const { promisify } = require("util");
const fs = require("fs");
const path = require("path");
const os = require("os");

const execFileAsync = promisify(execFile);
const app = express();
app.use(express.json());

const ALLOWED_ORIGINS = new Set([
  "https://www.freevid.in",
  "https://freevid.in",
  "http://localhost:3000",
]);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-worker-secret");
  res.setHeader(
    "Access-Control-Expose-Headers",
    "Content-Length, Content-Disposition, X-Video-Filename"
  );
  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }
  next();
});

const PORT = process.env.PORT || 8080;
const WORKER_SECRET = process.env.MEDIA_WORKER_SECRET || "";
const PROXY_URL = process.env.YTDLP_PROXY || "";

function getCookiesFilePath() {
  const b64 = process.env.YTDLP_COOKIES_B64 || "";
  const raw = process.env.YTDLP_COOKIES || "";
  if (!b64 && !raw) return null;
  const cookiesPath = path.join(os.tmpdir(), "ytdlp_cookies.txt");
  if (!fs.existsSync(cookiesPath)) {
    const content = b64 ? Buffer.from(b64, "base64").toString("utf8") : raw;
    fs.writeFileSync(cookiesPath, content, { mode: 0o600 });
  }
  return cookiesPath;
}

function getYtDlpBin() {
  const candidates = [
    "/Library/Frameworks/Python.framework/Versions/3.14/bin/yt-dlp",
    "/opt/homebrew/bin/yt-dlp",
    "/usr/local/bin/yt-dlp",
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return "yt-dlp";
}

function getFfmpegPath() {
  const parentFfmpeg = path.join(__dirname, "..", "node_modules", "ffmpeg-static", "ffmpeg");
  if (fs.existsSync(parentFfmpeg)) return parentFfmpeg;
  return null;
}

function getEnv() {
  if (fs.existsSync("/etc/ssl/cert.pem")) {
    return { ...process.env, SSL_CERT_FILE: "/etc/ssl/cert.pem" };
  }
  return process.env;
}

function authMiddleware(req, res, next) {
  if (!WORKER_SECRET) return next();
  const token = req.headers["x-worker-secret"];
  if (token !== WORKER_SECRET) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "freevid-media-worker" });
});

app.get("/info", authMiddleware, async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).json({ error: "Missing url" });

  try {
    const args = ["--js-runtimes", "node", "--remote-components", "ejs:github", "--dump-json", "--no-warnings", "--no-playlist"];
    if (PROXY_URL) args.push("--proxy", PROXY_URL);
    const cookiesPath = getCookiesFilePath();
    if (cookiesPath) args.push("--cookies", cookiesPath);
    args.push(String(url).trim());

    const { stdout } = await execFileAsync(getYtDlpBin(), args, {
      timeout: 30000,
      env: getEnv(),
      maxBuffer: 10 * 1024 * 1024,
    });
    const info = JSON.parse(stdout);
    res.json({
      success: true,
      video: {
        id: info.id,
        title: info.title,
        duration: info.duration,
        thumbnail: info.thumbnail,
        uploader: info.uploader,
        // Full caption, used by /reel-notes (Reel → Notes).
        description: typeof info.description === "string" ? info.description.slice(0, 5000) : "",
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message || "Failed to fetch info" });
  }
});

app.post("/download", authMiddleware, async (req, res) => {
  let filePathToClean = null;
  try {
    const { url, quality } = req.body || {};
    if (!url) return res.status(400).json({ error: "Missing url" });

    const tmpDir = os.tmpdir();
    const jobId = `freevid_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const outputTemplate = path.join(tmpDir, `${jobId}_%(id)s.%(ext)s`);

    const args = [
      "--js-runtimes",
      "deno,node",
      "--remote-components",
      "ejs:github",
      "--concurrent-fragments",
      "8",
      "--http-chunk-size",
      "10M",
      "--no-mtime",
    ];
    const ffmpegPath = getFfmpegPath();
    if (ffmpegPath) args.push("--ffmpeg-location", ffmpegPath);
    if (PROXY_URL) args.push("--proxy", PROXY_URL);
    const cookiesPath = getCookiesFilePath();
    if (cookiesPath) args.push("--cookies", cookiesPath);

    if (quality === "audio") {
      args.push("-f", "bestaudio", "--extract-audio", "--audio-format", "mp3", "--audio-quality", "0");
    } else {
      const maxH =
        quality === "720p" ? 720 : quality === "480p" ? 480 : 1080;
      args.push(
        "--merge-output-format",
        "mp4",
        "--postprocessor-args",
        "Merger+ffmpeg:-c:v copy -c:a aac -b:a 192k -movflags +faststart",
        "-f",
        `bestvideo[height<=${maxH}][vcodec^=avc1]+bestaudio[acodec^=mp4a]/bestvideo[height<=${maxH}][ext=mp4]+bestaudio[ext=m4a]/best[height<=${maxH}][ext=mp4][acodec!=none][vcodec!=none]/bv*[height<=${maxH}]+ba/bv*+ba/b`
      );
    }

    args.push("--no-playlist", "--no-warnings", "-o", outputTemplate, String(url).trim());

    await execFileAsync(getYtDlpBin(), args, {
      timeout: 0,
      env: getEnv(),
      maxBuffer: 50 * 1024 * 1024,
    });

    const downloaded = fs
      .readdirSync(tmpDir)
      .filter((f) => f.startsWith(`${jobId}_`) && !f.endsWith(".part") && !f.endsWith(".ytdl"))[0];

    if (!downloaded) {
      return res.status(500).json({ error: "Output file not found" });
    }

    const filePath = path.join(tmpDir, downloaded);
    filePathToClean = filePath;
    const stat = fs.statSync(filePath);
    const ext = path.extname(downloaded).replace(".", "").toLowerCase() || "mp4";
    const fileName = `freevid_${Date.now()}.${ext}`;

    res.setHeader("Content-Type", ext === "mp3" ? "audio/mpeg" : "video/mp4");
    res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);
    res.setHeader("Content-Length", stat.size.toString());
    res.setHeader("X-Video-Filename", encodeURIComponent(fileName));

    const stream = fs.createReadStream(filePath, { highWaterMark: 256 * 1024 });
    stream.pipe(res);
    stream.on("close", () => {
      try {
        fs.unlinkSync(filePath);
      } catch { }
    });
  } catch (err) {
    if (filePathToClean) {
      try {
        fs.unlinkSync(filePathToClean);
      } catch { }
    }
    res.status(500).json({ error: err.message || "Download failed" });
  }
});

app.get("/api/transcript", async (req, res) => {
  const rawUrl = String(req.query.url || "").trim();
  const lang = String(req.query.lang || "en").trim().toLowerCase() || "en";
  if (!rawUrl) return res.status(400).json({ error: "Missing url" });

  try {
    const args = ["--dump-single-json", "--skip-download", "--no-warnings"];
    const cookiesPath = getCookiesFilePath();
    if (cookiesPath) args.push("--cookies", cookiesPath);
    args.push(rawUrl);

    const { stdout } = await execFileAsync("yt-dlp", args, { timeout: 15000 });
    const info = JSON.parse(stdout);
    const subs = info.subtitles || {};
    const autoSubs = info.automatic_captions || {};
    const allLangs = Array.from(new Set([...Object.keys(subs), ...Object.keys(autoSubs)]));
    const chosenLang =
      allLangs.find((l) => l.toLowerCase() === lang) ||
      allLangs.find((l) => l.toLowerCase() === "en") ||
      allLangs.find((l) => l.toLowerCase().startsWith("en")) ||
      allLangs[0];

    if (!chosenLang) {
      return res.status(404).json({ error: "No captions available for this video." });
    }

    const trackList = subs[chosenLang] || autoSubs[chosenLang] || [];
    const json3Track = trackList.find((t) => t.ext === "json3") || trackList[0];
    if (!json3Track?.url) {
      return res.status(404).json({ error: "Caption track URL unavailable." });
    }

    const capRes = await fetch(json3Track.url);
    const capText = await capRes.text();
    const segments = [];
    if (capText.trim().startsWith("{")) {
      const parsed = JSON.parse(capText);
      for (const ev of parsed.events || []) {
        if (!Array.isArray(ev.segs)) continue;
        const text = ev.segs.map((s) => s.utf8 || "").join("").replace(/\s+/g, " ").trim();
        if (text) {
          segments.push({
            startMs: Number(ev.tStartMs || 0),
            durationMs: Number(ev.dDurationMs || 2500),
            text,
          });
        }
      }
    }

    if (segments.length === 0) {
      return res.status(404).json({ error: "Transcript is empty." });
    }

    return res.json({
      videoId: info.id || "",
      title: info.title || "YouTube Video",
      channel: info.uploader || info.channel || "",
      thumbnail: info.thumbnail || "",
      selectedLanguage: chosenLang,
      languages: allLangs.slice(0, 25).map((code) => ({ code, name: code.toUpperCase() })),
      segments,
      plainText: segments.map((s) => s.text).join(" "),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Transcript extraction failed" });
  }
});

app.listen(PORT, () => {
  console.log(`FreeVid Media Worker listening on port ${PORT}`);
});
