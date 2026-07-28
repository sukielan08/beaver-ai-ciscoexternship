import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PROTECTED_PREFIXES = [
  "/dashboard", "/operations", "/food", "/inventory", "/staffing",
  "/locations", "/sustainability", "/command-center", "/customer-dashboard", "/simulations",
  "/security", "/reports", "/settings",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtected = PROTECTED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );

  if (!isProtected) return NextResponse.next();

  const session =
    request.cookies.get("compass-session")?.value ??
    request.cookies.get("nexus-session")?.value;
  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    JSON.parse(Buffer.from(session, "base64").toString());
    const response = NextResponse.next();
    if (!request.cookies.get("compass-session")?.value) {
      response.cookies.set("compass-session", session, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      response.cookies.delete("nexus-session");
    }
    return response;
  } catch {
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("compass-session");
    response.cookies.delete("nexus-session");
    return response;
  }
}

export const config = {
  matcher: [
    "/dashboard/:path*", "/operations/:path*", "/food/:path*",
    "/inventory/:path*", "/staffing/:path*", "/locations/:path*",
    "/sustainability/:path*", "/command-center/:path*", "/customer-dashboard/:path*", "/simulations/:path*",
    "/security/:path*", "/reports/:path*", "/settings/:path*",
  ],
};
