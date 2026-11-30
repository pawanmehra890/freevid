import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "FreeVid - Fast HD Video & MP3 Downloader";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            marginBottom: "28px",
          }}
        >
          <div
            style={{
              width: "68px",
              height: "68px",
              borderRadius: "18px",
              background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "34px",
              fontWeight: 900,
            }}
          >
            ▶
          </div>
          <span style={{ fontSize: "58px", fontWeight: 900, letterSpacing: "-1.5px" }}>
            FreeVid
          </span>
        </div>

        <div
          style={{
            fontSize: "34px",
            fontWeight: 700,
            color: "#e0e7ff",
            textAlign: "center",
            maxWidth: "900px",
            lineHeight: 1.3,
          }}
        >
          Save HD Videos, Reels, Shorts &amp; MP3 Audio Instantly
        </div>

        <div
          style={{
            marginTop: "36px",
            display: "flex",
            gap: "16px",
            fontSize: "20px",
            color: "#a5b4fc",
          }}
        >
          <span>YouTube</span>
          <span>•</span>
          <span>Spotify</span>
          <span>•</span>
          <span>Instagram</span>
          <span>•</span>
          <span>TikTok</span>
          <span>•</span>
          <span>Pinterest</span>
          <span>•</span>
          <span>X</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
