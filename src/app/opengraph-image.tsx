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
          background: "linear-gradient(135deg, #050d08 0%, #0d2a18 50%, #06130b 100%)",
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
              background: "#16f174",
              color: "#050d08",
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
            color: "#d1fae5",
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
            color: "#6ee7b7",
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
