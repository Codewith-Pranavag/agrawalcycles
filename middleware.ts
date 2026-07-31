import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const COOKIE = "pw_admin_session";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isLogin = pathname === "/admin/login";
  const hasSession = req.cookies.has(COOKIE);

  // Gate all admin pages behind a session.
  if (pathname.startsWith("/admin") && !isLogin && !hasSession) {
    const url = req.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("from", pathname);
    return NextResponse.redirect(url);
  }

  // Signed-in users skip the login screen.
  if (isLogin && hasSession) {
    const url = req.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
