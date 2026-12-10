export type PlatformId =
  | "youtube"
  | "instagram"
  | "facebook"
  | "tiktok"
  | "pinterest"
  | "threads"
  | "dailymotion"
  | "x"
  | "spotify"
  | "general";

export type ToolType =
  | "compress"
  | "convert"
  | "trim"
  | "gif"
  | "audio"
  | "thumbnail"
  | "platform-info";

export type Capability =
  | "working_local_file"
  | "official_embed_only"
  | "authorized_source_only"
  | "unavailable";

export type InputMode =
  | "local_file"
  | "authorized_direct_url"
  | "official_embed";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ToolPageConfig {
  slug: string;
  platform: PlatformId;
  name: string;
  badge?: string;
  h1: string;
  intro: string;
  toolType: ToolType;
  capability: Capability;
  inputModes: InputMode[];
  outputFormats: string[];
  instructions: string[];
  /** Page-specific explanation paragraphs shown in the guide section. */
  guide?: string[];
  faqs: FAQItem[];
  relatedTools: string[];
  metadata: {
    title: string;
    description: string;
    canonicalPath: string;
  };
}

export interface DownloadItem {
  id: string;
  name: string;
  originalSize: number;
  processedSize?: number;
  format: string;
  status: "complete" | "processing" | "failed";
  progress: number;
  timestamp: number;
  url?: string;
  sourceUrl?: string;
  thumbnail?: string;
  toolType: ToolType;
  platform?: PlatformId;
  errorMessage?: string;
}

export interface NavigationMenu {
  title: string;
  platformId?: PlatformId;
  items: {
    label: string;
    href: string;
    badge?: string;
    isExternal?: boolean;
    description?: string;
  }[];
}
