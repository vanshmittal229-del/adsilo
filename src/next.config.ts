import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep unrelated parent lockfiles out of the build/tracing root.
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
