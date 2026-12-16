import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Small self-contained server bundle for the production Docker image.
  output: "standalone",
  // fonts read at runtime by the social share image
  outputFileTracingIncludes: { "/opengraph-image": ["./src/assets/**/*"] },
  // The dev server only trusts "localhost". Opening http://127.0.0.1:3000 otherwise blocks its scripts,
  // so the page never starts and the hero tiles never appear. Dev only; production ignores this.
  allowedDevOrigins: ["127.0.0.1"],
  // File events from a Windows/macOS host don't reach a Docker bind mount, so the dev container polls.
  ...(process.env.WATCH_POLL_MS ? { watchOptions: { pollIntervalMs: Number(process.env.WATCH_POLL_MS) } } : {}),
};

export default nextConfig;
