import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  let targetUrl: string | null = null;

  if (/^\/https?:\/+/i.test(pathname)) {
    const normalized = pathname
      .slice(1)
      .replace(/^(https?):\/+/i, (_, proto: string) => `${proto.toLowerCase()}://`);
    targetUrl = `${normalized}${search || ""}`;
  } else if (/^\/youtu\.be\/[a-zA-Z0-9_-]{6,20}/i.test(pathname)) {
    targetUrl = `https://${pathname.slice(1)}${search || ""}`;
  }

  if (targetUrl) {
    const dest = req.nextUrl.clone();
    dest.pathname = "/";
    dest.search = `?url=${encodeURIComponent(targetUrl)}`;
    return NextResponse.redirect(dest, 307);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
