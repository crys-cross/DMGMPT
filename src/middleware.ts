import { NextRequest, NextResponse } from "next/server";
import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import i18nConfig from "@/config/i18n-config";

// Simple in-memory rate limiting store
const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute in milliseconds
const RATE_LIMIT_MAX_REQUESTS = 5; // Max 5 requests per minute

function getClientIP(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function getLocale(request: NextRequest) {
  const acceptLanguage = request.headers.get("accept-language");
  const headers = acceptLanguage ? { "accept-language": acceptLanguage } : {};
  const languages = new Negotiator({ headers }).languages();
  const locales = i18nConfig.locales;
  const defaultLocale = i18nConfig.defaultLocale;

  return match(languages, locales, defaultLocale);
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Rate limiting for contact API
  if (
    request.nextUrl.pathname === "/api/contact" &&
    request.method === "POST"
  ) {
    const clientIP = getClientIP(request);
    const now = Date.now();

    const rateLimitData = rateLimitStore.get(clientIP);

    if (rateLimitData) {
      if (now > rateLimitData.resetTime) {
        rateLimitStore.set(clientIP, {
          count: 1,
          resetTime: now + RATE_LIMIT_WINDOW,
        });
      } else {
        rateLimitData.count++;

        if (rateLimitData.count > RATE_LIMIT_MAX_REQUESTS) {
          return NextResponse.json(
            { error: "Too many requests. Please try again later." },
            { status: 429 }
          );
        }
      }
    } else {
      rateLimitStore.set(clientIP, {
        count: 1,
        resetTime: now + RATE_LIMIT_WINDOW,
      });
    }

    // Clean up expired entries periodically
    if (Math.random() < 0.01) {
      for (const [ip, data] of rateLimitStore.entries()) {
        if (now > data.resetTime) {
          rateLimitStore.delete(ip);
        }
      }
    }

    // Allow the request to proceed to the API handler
    return NextResponse.next();
  }

  // i18n locale routing for non-API routes
  const pathnameHasLocale = i18nConfig.locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  const locale = getLocale(request);

  if (i18nConfig.locales.includes(locale)) {
    return NextResponse.rewrite(new URL(`/${locale}${pathname}`, request.url));
  }

  return NextResponse.rewrite(
    new URL(`/${i18nConfig.defaultLocale}${pathname}`, request.url)
  );
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
    "/api/contact",
  ],
};
