import { ImageResponse } from "next/og";

// 512×512 app icon. Chrome needs a 512px icon in the manifest before it offers
// "Install app" — and only an installed app shows up in Android's Share sheet.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #9333ea 100%)",
          color: "#ffffff",
          fontSize: "256px",
          fontWeight: 900,
          fontFamily: "sans-serif",
        }}
      >
        ▶
      </div>
    ),
    { width: 512, height: 512 }
  );
}
