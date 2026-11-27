# ClipCraft - Video Utility Platform

> **Next.js 14 • Client-Side Video Processing • Bespoke Modern Design**

A high-performance, private, client-side video utility platform built in Next.js 14 with Tailwind CSS, TypeScript, and Framer Motion. 

Inspired by the executive product requirements and design reference, ClipCraft features a **dual-experience interface**:
1. **Interactive Mobile App Experience**: An exact, pixel-perfect 3-screen interactive showcase matching your uploaded design (Screen 1: Welcome/Onboarding card stack, Screen 2: Central Video Downloader Hub with quick social pills and recently processed media card, Screen 3: Downloads & Progress Manager with status tabs and date groupings).
2. **Desktop Video Studio**: Full-featured web studio with in-browser video compression, format transcoding, precision video trimming, lossless audio extraction, and frame-accurate thumbnail capture.

---

## 🚀 Key Features & Capabilities

- **100% Client-Side In-Browser Processing**:
  - **Video Compressor**: Real resolution downscaling (1080p, 720p, 480p, 360p) and bitrate control using HTML5 Canvas & MediaRecorder.
  - **Video Converter**: Transcode media to MP4, WebM, MP3, and lossless WAV directly on your device.
  - **Video Trimmer**: Interactive dual-handle timeline slider with live video looping and instant clip export.
  - **Audio Extractor**: Decode audio with the browser Web Audio API and encode clean 320kbps MP3 or 16-bit PCM WAV.
  - **Video to GIF**: Custom frame rate, dimension scaling, and loop animation generation.
  - **Thumbnail Grabber**: Seek to any video frame and export full-resolution PNG or JPG cover images.

- **Zero Server Uploads & Complete Privacy**:
  - User media never touches any external server or cloud bucket.
  - Temporary memory allocations use standard object URLs (`blob:`) and are garbage-collected automatically.

- **Compliant Platform Information & Safe Embeds**:
  - Supports safe URL validation for YouTube, Instagram, TikTok, Facebook, Pinterest, and X.
  - Protects against SSRF (blocks localhost, intranet, and malicious protocols).
  - Honors platform developer terms and shows official embeds rather than unauthorized scraping.

- **52 Fully Pre-Rendered Static Routes**:
  - Complete route inventory as specified in the PRD (Core, YouTube family, Instagram family, TikTok family, Pinterest, X, Reddit, Threads, Dailymotion).
  - Trust and legal pages: `/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/copyright/`.
  - Automated `sitemap.xml`, `robots.txt`, and `/api/health`.

---

## 🛠️ Getting Started

### 1. Development Server
Run the local dev server on `http://localhost:3000`:
```bash
cd /Users/apple/.gemini/antigravity/scratch/video-utility-platform
npm run dev
```

### 2. Production Build
Build and optimize for deployment:
```bash
npm run build
npm run start
```

### 3. Folder Structure
```text
video-utility-platform/
├── src/
│   ├── app/
│   │   ├── page.tsx               # Homepage with dual App & Web views
│   │   ├── layout.tsx             # Root layout with fonts & meta
│   │   ├── [tool-slug]/page.tsx   # Dynamic static pages for all 40+ tools
│   │   ├── about/page.tsx         # About page
│   │   ├── contact/page.tsx       # Contact form
│   │   ├── privacy-policy/page.tsx# Privacy guarantee
│   │   ├── terms/page.tsx         # Terms of Service
│   │   ├── copyright/page.tsx     # Copyright & DMCA policy
│   │   ├── api/health/route.ts    # Health check endpoint
│   │   ├── robots.ts              # Robots.txt generator
│   │   └── sitemap.ts             # Sitemap.xml generator
│   ├── components/
│   │   ├── layout/                # SiteHeader, Footer
│   │   ├── mobile-app/            # MobileAppMockup (3-phone showcase)
│   │   ├── tools/                 # ToolShell (processing engine UI)
│   │   └── content/               # FaqAccordion, HowItWorks, RelatedTools
│   ├── config/
│   │   ├── routes.ts              # Data-driven page configuration
│   │   └── navigation.ts          # Desktop & mobile menus
│   ├── lib/
│   │   ├── media/                 # compressor, trimmer, audioExtractor, thumbnail, gifMaker
│   │   ├── platform-adapters/     # safeUrl validator (Anti-SSRF)
│   │   └── storage/               # downloadsStore (localStorage history)
│   └── types/
│       └── index.ts               # Core TypeScript definitions
```

---

## 🎨 Design System
- **Primary Violet**: `#7C3AED` / `#6D28D9` (vibrant purple gradient)
- **Glassmorphism**: Dual-layer backdrop filters with subtle neon purple glows (`shadow-glow-purple`)
- **Typography**: Crisp modern sans-serif with geometric accents
- **Micro-interactions**: Interactive video timeline seekers, canvas confetti celebrations, live audio/video player previews.
