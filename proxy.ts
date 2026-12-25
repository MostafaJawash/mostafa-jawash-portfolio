import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, locales } from "@/lib/i18n";

// Redirect every path without a locale prefix to the default locale,
// e.g. "/" -> "/en", "/projects" -> "/en/projects".
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  request.nextUrl.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next.js internals and any request for a file (anything with a dot),
  // such as /cv.pdf, /images/*, /sitemap.xml, /robots.txt and /icon.svg.
  matcher: ["/((?!_next|.*\\..*).*)"],
};
