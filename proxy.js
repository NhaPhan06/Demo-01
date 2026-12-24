import { NextResponse } from "next/server";

// UX guard only: the API validates the JWT on every admin call (and 401s bounce back to login).
export function proxy(request) {
  const { pathname } = request.nextUrl;
  const hasSession = request.cookies.has("access_token");
  const isLogin = pathname === "/management/login";
  if (!hasSession && !isLogin) return NextResponse.redirect(new URL("/management/login", request.url));
  if (hasSession && isLogin) return NextResponse.redirect(new URL("/management/du-an", request.url));
  return NextResponse.next();
}

export const config = { matcher: ["/management/:path*"] };
