import type { MetadataRoute } from "next";
import { getSeoConfig } from "../lib/seo";

const LAST_MODIFIED = new Date("2026-12-15T00:00:00.000Z");

interface SitemapEntryConfig {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}

const ROUTES: SitemapEntryConfig[] = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/who-we-help", changeFrequency: "monthly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  {
    path: "/franchise-operating-systems",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/operational-diagnostics",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  { path: "/insights", changeFrequency: "weekly", priority: 0.9 },
  { path: "/contact-us", changeFrequency: "monthly", priority: 0.8 },
  {
    path: "/concept-to-operating-model-blueprint",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/founder-operating-reality-diagnostic",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/unit-economics",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/boardroom-to-floor-execution",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/scale-readiness",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    path: "/restaurant-operating-strategy-blueprint",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  { path: "/mohammad-anas", changeFrequency: "monthly", priority: 0.7 },
  { path: "/prabhakar", changeFrequency: "monthly", priority: 0.7 },
  {
    path: "/category/revenue-quality",
    changeFrequency: "weekly",
    priority: 0.7,
  },
  {
    path: "/news/from-passion-to-profit-turning-a-restaurant-dream-into-a-sustainable-business",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/news/lorem-ipsum-is-simply-dummy-text-of-the-printing-and-typesetting-industry",
    changeFrequency: "monthly",
    priority: 0.5,
  },
  {
    path: "/news/menu-engineering-the-hidden-science-behind-profitable-menus",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/news/scale-breaks-restaurants-systems-decide-which-ones-survive",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/news/systems-over-struggle-how-successful-restaurants-run-on-processes-not-pressure",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/news/the-aggregator-trap-why-revenue-growth-is-killing-restaurant-profits",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/news/the-real-reason-restaurants-lose-money-even-when-they-are-full",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/news/the-real-reason-restaurants-lose-money-even-when-they-are-full-2",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/news/why-hiring-a-restaurant-consultant-is-cheaper-than-running-blind",
    changeFrequency: "monthly",
    priority: 0.7,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const { isStaging, siteUrl } = getSeoConfig();

  if (isStaging) {
    return [];
  }

  return ROUTES.map(({ path, changeFrequency, priority }) => ({
    url: `${siteUrl}${path || "/"}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  }));
}
