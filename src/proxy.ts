import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth/contract";

// A fast redirect for anonymous navigation. Each protected data read checks membership too.
export function proxy(request: NextRequest) {
  if (["GET", "HEAD"].includes(request.method) && !request.cookies.has(SESSION_COOKIE)) {
    const response = NextResponse.redirect(new URL("/login?reason=signed-out", request.url));
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard/:path*"] };
