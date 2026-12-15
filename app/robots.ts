import type { MetadataRoute } from "next";
import { getSeoConfig } from "../lib/seo";

export default function robots(): MetadataRoute.Robots {
  const { isStaging, siteUrl } = getSeoConfig();

  if (isStaging) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
