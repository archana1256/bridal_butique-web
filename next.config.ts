import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,

  reactStrictMode: true,
  poweredByHeader: false,

  turbopack: {
    root: path.resolve(process.cwd()),
  },

  images: {
    unoptimized: true,
  },
};

export default nextConfig;