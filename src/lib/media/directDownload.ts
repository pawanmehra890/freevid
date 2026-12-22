const DEFAULT_WORKER_URL = "https://freevid-production-316e6636.up.railway.app";

/**
 * Fetches media from the Railway worker directly (bypassing the Vercel proxy hop)
 * for supported platforms, with automatic fallback to /api/download/.
 */
export async function fetchMediaDownload(
  url: string,
  quality: string,
  platform?: string
): Promise<Response> {
  const workerBase = (
    process.env.NEXT_PUBLIC_MEDIA_WORKER_URL || DEFAULT_WORKER_URL
  ).replace(/\/$/, "");

  // Instagram/Facebook/Threads give the cloud worker video-only streams (no sound),
  // so those always go through /api/download, which uses the main worker.
  const NO_DIRECT = new Set(["spotify", "tiktok", "instagram", "facebook", "threads"]);
  const useDirectWorker = Boolean(workerBase) && !NO_DIRECT.has(platform || "");

  if (useDirectWorker) {
    try {
      const directResp = await fetch(`${workerBase}/download`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, quality }),
      });
      if (directResp.ok) {
        return directResp;
      }
    } catch {
      // Fall back to /api/download/
    }
  }

  return fetch("/api/download/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url, quality }),
  });
}
