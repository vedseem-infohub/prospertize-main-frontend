import type { NextConfig } from "next";
import {
  EXCLUDED_X_ROBOTS_TAG,
  STAGING_X_ROBOTS_TAG,
  isStagingEnvironment,
} from "./lib/seo";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    if (isStagingEnvironment()) {
      return [
        {
          source: "/:path*",
          headers: [
            {
              key: "X-Robots-Tag",
              value: STAGING_X_ROBOTS_TAG,
            },
          ],
        },
      ];
    }

    return [
      {
        source: "/api/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: EXCLUDED_X_ROBOTS_TAG,
          },
        ],
      },
      {
        source: "/sitemap.xml",
        headers: [
          {
            key: "X-Robots-Tag",
            value: EXCLUDED_X_ROBOTS_TAG,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
