import type { Metadata } from "next";

export type SiteEnvironment = "production" | "staging";

export const DEFAULT_PRODUCTION_URL = "https://prospertize.com";
export const DEFAULT_STAGING_URL = "https://staging.prospertize.com";
export const DEFAULT_PRODUCTION_DOMAINS = ["prospertize.com", "www.prospertize.com"];

/** Strong crawler suppression header used for staging and excluded paths. */
export const STAGING_X_ROBOTS_TAG = "noindex, nofollow, noarchive, nosnippet";
export const EXCLUDED_X_ROBOTS_TAG = "noindex, nofollow";
export const PRODUCTION_X_ROBOTS_TAG = "index, follow";

/** Paths excluded from search engine indexing even on production. */
export const PRODUCTION_EXCLUDED_PREFIXES = ["/api", "/sitemap.xml"];

function normalizeUrl(rawUrl: string | undefined, fallback: string): string {
  const cleaned = rawUrl?.trim().replace(/\/+$/, "");
  if (!cleaned) return fallback;
  if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) {
    return cleaned;
  }
  return `https://${cleaned}`;
}

export function getConfiguredProductionDomains(): string[] {
  const envDomains = process.env.NEXT_PUBLIC_PRODUCTION_DOMAINS?.trim();
  if (!envDomains) return DEFAULT_PRODUCTION_DOMAINS;
  const parsed = envDomains
    .split(",")
    .map((domain) => domain.trim().toLowerCase())
    .filter(Boolean);
  return parsed.length > 0 ? parsed : DEFAULT_PRODUCTION_DOMAINS;
}

export function isStagingHostname(rawHost: string | null | undefined): boolean {
  if (!rawHost) return false;
  const host = rawHost.split(":")[0].trim().toLowerCase();
  if (!host) return false;

  if (
    host === "localhost" ||
    host === "127.0.0.1" ||
    host.endsWith(".vercel.app") ||
    host.startsWith("staging.") ||
    host.startsWith("stage.") ||
    host.startsWith("preview.") ||
    host.startsWith("dev.") ||
    host.startsWith("test.")
  ) {
    return true;
  }

  const productionDomains = getConfiguredProductionDomains();
  return !productionDomains.includes(host);
}

/**
 * Resolves whether the current build/runtime environment is staging or production.
 * Explicit NEXT_PUBLIC_SITE_ENV / NEXT_PUBLIC_NOINDEX takes precedence, followed by
 * Vercel's VERCEL_ENV and configured SITE_URL hostname.
 */
export function resolveSiteEnvironment(): SiteEnvironment {
  if (process.env.NEXT_PUBLIC_NOINDEX?.trim().toLowerCase() === "true") {
    return "staging";
  }

  const explicitEnv = process.env.NEXT_PUBLIC_SITE_ENV?.trim().toLowerCase();
  if (explicitEnv === "staging" || explicitEnv === "preview" || explicitEnv === "development") {
    return "staging";
  }
  if (explicitEnv === "production") {
    return "production";
  }

  const vercelEnv = process.env.VERCEL_ENV?.trim().toLowerCase();
  if (vercelEnv === "preview" || vercelEnv === "development") {
    return "staging";
  }

  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredUrl) {
    try {
      const parsed = new URL(
        configuredUrl.startsWith("http") ? configuredUrl : `https://${configuredUrl}`
      );
      if (isStagingHostname(parsed.hostname)) {
        return "staging";
      }
    } catch {
      // Ignore malformed URL and fall back to default environment.
    }
  }

  return "production";
}

export function isStagingEnvironment(): boolean {
  return resolveSiteEnvironment() === "staging";
}

export interface SeoConfig {
  environment: SiteEnvironment;
  isStaging: boolean;
  siteUrl: string;
  robots: NonNullable<Metadata["robots"]>;
}

/** Returns environment-separated SEO settings for staging vs production. */
export function getSeoConfig(): SeoConfig {
  const environment = resolveSiteEnvironment();
  const isStaging = environment === "staging";

  if (isStaging) {
    const vercelHostUrl = process.env.VERCEL_URL?.trim()
      ? `https://${process.env.VERCEL_URL.trim()}`
      : undefined;
    const siteUrl = normalizeUrl(
      process.env.NEXT_PUBLIC_SITE_URL || vercelHostUrl,
      DEFAULT_STAGING_URL
    );

    return {
      environment,
      isStaging: true,
      siteUrl,
      robots: {
        index: false,
        follow: false,
        nocache: true,
        googleBot: {
          index: false,
          follow: false,
          noimageindex: true,
          "max-image-preview": "none",
          "max-snippet": 0,
        },
      },
    };
  }

  const prodVercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
    : undefined;
  const siteUrl = normalizeUrl(
    process.env.NEXT_PUBLIC_SITE_URL || prodVercelUrl,
    DEFAULT_PRODUCTION_URL
  );

  return {
    environment,
    isStaging: false,
    siteUrl,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
