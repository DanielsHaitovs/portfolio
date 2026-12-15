import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Small self-contained server bundle for the production Docker image.
  output: "standalone",
  // fonts read at runtime by the social share image
  outputFileTracingIncludes: { "/opengraph-image": ["./src/assets/**/*"] },
  // File events from a Windows/macOS host don't reach a Docker bind mount, so the dev container polls.
  ...(process.env.WATCH_POLL_MS ? { watchOptions: { pollIntervalMs: Number(process.env.WATCH_POLL_MS) } } : {}),
};

export default nextConfig;
