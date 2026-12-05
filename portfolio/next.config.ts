import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Pin the workspace root to this project (a stray lockfile exists higher up).
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
