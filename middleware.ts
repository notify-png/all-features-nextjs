import { NextResponse, type NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  if (/^\/(?:ja\/|es\/|pt\/|fr\/|de\/|it\/|ko\/|ru\/|zh-CN\/|zh-HK\/)?features\/music-visualizer(?:\/(?:audio-visualizer|lyric-video-maker|spotify-canvas-maker))?$/.test(request.nextUrl.pathname)) {
    return NextResponse.next();
  }
  return intlMiddleware(request);
}

export const config = {
  // Match all paths except API, _next, files with extensions, and /jp redirects.
  matcher: [
    "/((?!api|_next|_vercel|.*\\..*).*)",
  ],
};
