import type { ReelNotes, NoteKind } from "./reelNotes";

// Notes share link: the notes travel inside the URL hash (freevid.in/n/#...),
// so nothing is stored on a server and the hash never reaches it.

export interface SharedNotes {
  v: 1;
  n: ReelNotes;
  u?: string; // source Reel URL
  f?: number; // recipe scale factor used
}

const KINDS: NoteKind[] = ["recipe", "workout", "list", "notes"];
const MAX_ITEMS = 80;
const MAX_TEXT = 300;

const SOURCE_HOSTS = [
  "instagram.com",
  "youtube.com",
  "youtu.be",
  "facebook.com",
  "fb.watch",
  "threads.net",
  "threads.com",
  "x.com",
  "twitter.com",
  "tiktok.com",
  "pinterest.com",
  "pin.it",
];

function toB64Url(bytes: Uint8Array): string {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromB64Url(s: string): Uint8Array {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4);
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function pipe(bytes: Uint8Array, stream: CompressionStream | DecompressionStream): Promise<Uint8Array> {
  const out = new Blob([bytes.slice().buffer as ArrayBuffer]).stream().pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

/** Keep only what the shared page shows, so the link stays short. */
export function slimNotes(notes: ReelNotes): ReelNotes {
  return {
    kind: notes.kind,
    title: notes.title,
    intro: notes.intro.slice(0, 6),
    sections: notes.sections.map((s) => ({ heading: s.heading, items: s.items.slice(0, 40) })),
    hashtags: [],
    mentions: [],
    links: [],
  };
}

export async function encodeShare(payload: SharedNotes): Promise<string> {
  const json = new TextEncoder().encode(JSON.stringify(payload));
  if (typeof CompressionStream !== "undefined") {
    try {
      return "z" + toB64Url(await pipe(json, new CompressionStream("deflate-raw")));
    } catch {
      // fall through
    }
  }
  return "j" + toB64Url(json);
}

function cleanText(v: unknown): string {
  return typeof v === "string" ? v.slice(0, MAX_TEXT) : "";
}

/** Only links to the video sites we support, and only https. */
export function safeSourceUrl(raw: unknown): string | undefined {
  if (typeof raw !== "string") return undefined;
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:") return undefined;
    const host = u.hostname.toLowerCase();
    return SOURCE_HOSTS.some((h) => host === h || host.endsWith("." + h)) ? u.toString() : undefined;
  } catch {
    return undefined;
  }
}

export async function decodeShare(hash: string): Promise<SharedNotes | null> {
  try {
    const code = hash.replace(/^#/, "").trim();
    if (code.length < 2 || code.length > 20000) return null;
    let bytes = fromB64Url(code.slice(1));
    if (code[0] === "z") {
      if (typeof DecompressionStream === "undefined") return null;
      bytes = await pipe(bytes, new DecompressionStream("deflate-raw"));
    } else if (code[0] !== "j") {
      return null;
    }
    const raw = JSON.parse(new TextDecoder().decode(bytes));
    const n = raw?.n;
    if (!n || typeof n !== "object") return null;
    let items = 0;
    const sections = (Array.isArray(n.sections) ? n.sections : []).slice(0, 12).map((s: { heading?: unknown; items?: unknown }) => {
      const list = (Array.isArray(s?.items) ? s.items : []).map(cleanText).filter(Boolean);
      const kept = list.slice(0, Math.max(0, MAX_ITEMS - items));
      items += kept.length;
      return { heading: cleanText(s?.heading) || "Notes", items: kept };
    });
    const notes: ReelNotes = {
      kind: KINDS.includes(n.kind) ? n.kind : "notes",
      title: cleanText(n.title) || "Reel ke notes",
      intro: (Array.isArray(n.intro) ? n.intro : []).slice(0, 6).map(cleanText).filter(Boolean),
      sections: sections.filter((s: { items: string[] }) => s.items.length > 0),
      hashtags: [],
      mentions: [],
      links: [],
    };
    const f = typeof raw.f === "number" && raw.f > 0 && raw.f <= 10 ? raw.f : undefined;
    return { v: 1, n: notes, u: safeSourceUrl(raw.u), f };
  } catch {
    return null;
  }
}
