import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Small self-contained server bundle for the production Docker image.
  output: "standalone",
  // files read at runtime: fonts for the share image, Markdown for blog pages rendered on demand
  outputFileTracingIncludes: { "/[lang]/opengraph-image/*": ["./src/assets/**/*"], "/*": ["./src/content/blog/**/*.md"] },
  // The dev server only trusts "localhost". Opening http://127.0.0.1:3000 otherwise blocks its scripts,
  // so the page never starts and the hero tiles never appear. Dev only; production ignores this.
  allowedDevOrigins: ["127.0.0.1"],
  // English has no language prefix: "/" and any path that doesn't start with a language serve the English
  // page under app/[lang], and /en URLs redirect to the unprefixed one, so each page has one address.
  // Other languages live at /de, /nl, /lv and /ru (see src/i18n.ts).
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/en" }],
      // after public files and fixed routes (icons, sitemap), before the [lang] route
      afterFiles: [{ source: "/:first((?!(?:en|de|nl|lv|ru)(?![^/]))[^/]+)/:rest*", destination: "/en/:first/:rest*" }],
      fallback: [],
    };
  },
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      // the share image keeps its /en address: it is linked from the page's metadata as is
      { source: "/en/:path((?!opengraph-image).*)", destination: "/:path", permanent: true },
    ];
  },
  // File events from a Windows/macOS host don't reach a Docker bind mount, so the dev container polls.
  ...(process.env.WATCH_POLL_MS ? { watchOptions: { pollIntervalMs: Number(process.env.WATCH_POLL_MS) } } : {}),
};

export default nextConfig;
