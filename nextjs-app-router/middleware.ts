import { NextRequest, NextResponse } from "next/server";

/**
 * Drop-in Next.js App Router middleware that serves clean Markdown
 * when an AI reader explicitly requests `Accept: text/markdown`.
 * Browsers keep receiving normal HTML untouched.
 */
export async function middleware(req: NextRequest) {
  const accept = req.headers.get("accept") || "";
  const wantsMarkdown = accept.includes("text/markdown");
  const { pathname } = req.nextUrl;

  if (
    wantsMarkdown &&
    pathname.startsWith("/docs") &&
    !pathname.endsWith(".md") &&
    !pathname.startsWith("/api/")
  ) {
    const mdUrl = req.nextUrl.clone();
    mdUrl.pathname = `/api/markdown${pathname}`;
    const res = NextResponse.rewrite(mdUrl);
    res.headers.set("Vary", "Accept");
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/docs/:path*"],
};
