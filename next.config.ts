import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Small self-contained server bundle for the production Docker image.
  output: "standalone",
  // fonts read at runtime by the social share image
  outputFileTracingIncludes: { "/opengraph-image": ["./src/assets/**/*"] },
  // CSS is small (one page), so inline it to remove the render-blocking request.
  experimental: { inlineCss: true },
};

export default nextConfig;
