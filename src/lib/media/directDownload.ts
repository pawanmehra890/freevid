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

  // The worker refuses videos without sound (422), so a failed direct attempt
  // falls back to /api/download, which uses the main worker.
  const useDirectWorker =
    Boolean(workerBase) && platform !== "spotify" && platform !== "tiktok";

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
