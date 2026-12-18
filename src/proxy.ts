import { NextResponse, type NextRequest } from "next/server";
import { isIndexableEnvironment, SITE_URL } from "@/lib/seo";

export function proxy(request: NextRequest) {
  // Next's local URL can use the listener address despite an incoming Host.
  // Compare only exact allowed hosts; never use it to construct canonical URLs.
  const hostname = (request.headers.get("host") ?? "").toLowerCase().replace(/:\d+$/, "");
  // Preserve paths and query strings, and never redirect preview domains.
  if (hostname === "adsilo.in") {
    const target = new URL(request.nextUrl.pathname + request.nextUrl.search, SITE_URL);
    return NextResponse.redirect(target, 308);
  }
  const response = NextResponse.next();
  if (!isIndexableEnvironment() || hostname !== "www.adsilo.in") {
    response.headers.set("X-Robots-Tag", "noindex, follow");
  }
  return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image).*)"] };
