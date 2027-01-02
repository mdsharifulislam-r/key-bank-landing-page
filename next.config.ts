import path from "node:path";
import type { NextConfig } from "next";
import { MEDIA_PATH, mediaOrigins } from "./lib/media";

const nextConfig: NextConfig = {
  // Self-contained server bundle for the Docker image (see Dockerfile).
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Images uploaded from the admin panel (see lib/media.ts).
    remotePatterns: mediaOrigins.map((origin) => {
      const url = new URL(origin);
      return {
        protocol: url.protocol.replace(":", "") as "http" | "https",
        hostname: url.hostname,
        port: url.port,
        pathname: `${MEDIA_PATH}**`,
      };
    }),
  },
  // Pages link the favicon chosen in the admin panel; this covers clients that only ask for /favicon.ico.
  async redirects() {
    return [{ source: "/favicon.ico", destination: "/images/favicon.png", permanent: false }];
  },
  turbopack: {
    root: path.join(process.cwd()),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
