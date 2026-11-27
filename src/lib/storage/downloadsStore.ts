// Downloads and Processing History Store
import { DownloadItem } from "@/types";

const STORAGE_KEY = "freevid_downloads_history_v1";

// Initial seed matching the exact user screenshot UI
const INITIAL_SEED: DownloadItem[] = [
  {
    id: "dl-1",
    name: "Oh Mama! TETEMA (Song)",
    originalSize: 8.9 * 1024 * 1024,
    processedSize: 5.2 * 1024 * 1024,
    format: "MP4 • 1080p",
    status: "processing",
    progress: 30,
    timestamp: Date.now() - 3600000 * 2,
    toolType: "compress",
    platform: "youtube",
    thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: "dl-2",
    name: "Justin Bieber - Baby ft.",
    originalSize: 192 * 1024 * 1024,
    processedSize: 142 * 1024 * 1024,
    format: "MP4 • 4K HD",
    status: "complete",
    progress: 100,
    timestamp: Date.now() - 3600000 * 8,
    toolType: "convert",
    platform: "youtube",
    thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: "dl-3",
    name: "Rema, Selena Gomez - Calm Down",
    originalSize: 87 * 1024 * 1024,
    processedSize: 42 * 1024 * 1024,
    format: "MP3 • 320kbps",
    status: "complete",
    progress: 100,
    timestamp: Date.now() - 3600000 * 24,
    toolType: "audio",
    platform: "instagram",
    thumbnail: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: "dl-4",
    name: "Oh Mama! TETEMA (Instrumental)",
    originalSize: 8.9 * 1024 * 1024,
    format: "WAV • Studio Lossless",
    status: "failed",
    progress: 0,
    timestamp: Date.now() - 3600000 * 48,
    toolType: "audio",
    platform: "tiktok",
    errorMessage: "Network timed out while reading media stream",
    thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80",
  },
];

export function getDownloadsHistory(): DownloadItem[] {
  if (typeof window === "undefined") return INITIAL_SEED;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SEED));
      return INITIAL_SEED;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_SEED;
  }
}

export function saveDownloadItem(item: DownloadItem): DownloadItem[] {
  if (typeof window === "undefined") return [];
  const current = getDownloadsHistory();
  const existingIndex = current.findIndex((i) => i.id === item.id);
  let updated: DownloadItem[];

  if (existingIndex >= 0) {
    updated = [...current];
    updated[existingIndex] = item;
  } else {
    updated = [item, ...current];
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error("Failed to save to localStorage", e);
  }
  return updated;
}

export function deleteDownloadItem(id: string): DownloadItem[] {
  if (typeof window === "undefined") return [];
  const current = getDownloadsHistory().filter((i) => i.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch (e) {
    console.error("Failed to delete from localStorage", e);
  }
  return current;
}

export function formatBytes(bytes?: number): string {
  if (!bytes || bytes === 0) return "0 MB";
  const mb = bytes / (1024 * 1024);
  if (mb >= 1000) return `${(mb / 1024).toFixed(1)} GB`;
  return `${mb.toFixed(1)} MB`;
}
