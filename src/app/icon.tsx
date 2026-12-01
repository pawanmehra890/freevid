import { ImageResponse } from "next/og";

export const size = { width: 192, height: 192 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "42px",
          background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #9333ea 100%)",
          color: "#ffffff",
          fontSize: "96px",
          fontWeight: 900,
          fontFamily: "sans-serif",
        }}
      >
        ▶
      </div>
    ),
    { ...size }
  );
}
