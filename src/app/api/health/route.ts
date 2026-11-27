import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    platform: "FreeVid Video Utility Platform",
    version: "1.1.0",
    clientSideOnly: true,
    timestamp: new Date().toISOString(),
  });
}
