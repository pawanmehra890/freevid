const express = require("express");
const { execFile } = require("child_process");
const { promisify } = require("util");
const fs = require("fs");
const path = require("path");
const os = require("os");

const execFileAsync = promisify(execFile);
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8080;
const WORKER_SECRET = process.env.MEDIA_WORKER_SECRET || "";
const PROXY_URL = process.env.YTDLP_PROXY || "";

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
    const args = ["--js-runtimes", "node", "--dump-json", "--no-warnings", "--no-playlist"];
    if (PROXY_URL) args.push("--proxy", PROXY_URL);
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

    const args = ["--js-runtimes", "node"];
    const ffmpegPath = getFfmpegPath();
    if (ffmpegPath) args.push("--ffmpeg-location", ffmpegPath);
    if (PROXY_URL) args.push("--proxy", PROXY_URL);

    if (quality === "audio") {
      args.push("-f", "bestaudio", "--extract-audio", "--audio-format", "mp3", "--audio-quality", "0");
    } else if (quality === "720p") {
      args.push("--merge-output-format", "mp4", "-f", "bestvideo[height<=720][ext=mp4]+bestaudio[ext=m4a]/best[height<=720]/best");
    } else if (quality === "480p") {
      args.push("--merge-output-format", "mp4", "-f", "bestvideo[height<=480][ext=mp4]+bestaudio[ext=m4a]/best[height<=480]/best");
    } else if (quality === "1080p") {
      args.push("--merge-output-format", "mp4", "-f", "bestvideo[height<=1080][ext=mp4]+bestaudio[ext=m4a]/best[height<=1080]/best");
    } else {
      args.push("--merge-output-format", "mp4", "-f", "bestvideo[height<=1080][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=1080]+bestaudio/best");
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

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
    stream.on("close", () => {
      try {
        fs.unlinkSync(filePath);
      } catch {}
    });
  } catch (err) {
    if (filePathToClean) {
      try {
        fs.unlinkSync(filePathToClean);
      } catch {}
    }
    res.status(500).json({ error: err.message || "Download failed" });
  }
});

app.listen(PORT, () => {
  console.log(`FreeVid Media Worker listening on port ${PORT}`);
});
