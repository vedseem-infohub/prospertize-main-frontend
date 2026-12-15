import { NextResponse, type NextRequest } from "next/server";
import {
  EXCLUDED_X_ROBOTS_TAG,
  PRODUCTION_EXCLUDED_PREFIXES,
  PRODUCTION_X_ROBOTS_TAG,
  STAGING_X_ROBOTS_TAG,
  isStagingEnvironment,
  isStagingHostname,
} from "./lib/seo";

function isExcludedProductionPath(pathname: string): boolean {
  return PRODUCTION_EXCLUDED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const isStaging = isStagingEnvironment() || isStagingHostname(host);

  if (isStaging) {
    response.headers.set("X-Robots-Tag", STAGING_X_ROBOTS_TAG);
    return response;
  }

  if (isExcludedProductionPath(request.nextUrl.pathname)) {
    response.headers.set("X-Robots-Tag", EXCLUDED_X_ROBOTS_TAG);
  } else if (request.nextUrl.pathname !== "/robots.txt") {
    response.headers.set("X-Robots-Tag", PRODUCTION_X_ROBOTS_TAG);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
