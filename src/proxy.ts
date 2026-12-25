import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const sessionCookie =
    request.cookies.get("better-auth.session_token") ??
    request.cookies.get("__Secure-better-auth.session_token");

  const isAuthPage = pathname.startsWith("/auth");
  const isPublicInvoice = pathname.startsWith("/invoice/");
  const isApiAuth = pathname.startsWith("/api/auth");
  const isNextStatic = pathname.startsWith("/_next");
  const isPublicFolder = pathname.startsWith("/public");
  const isFavicon = pathname === "/favicon.ico";

  if (
    isNextStatic ||
    isPublicFolder ||
    isFavicon ||
    isApiAuth ||
    isPublicInvoice
  ) {
    return NextResponse.next();
  }

  if (sessionCookie && isAuthPage) {
    return NextResponse.redirect(
      new URL("/user/dashboard", request.url)
    );
  }

  if (!sessionCookie && !isAuthPage) {
    return NextResponse.redirect(
      new URL("/auth/sign-in", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
