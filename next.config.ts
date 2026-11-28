import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A parent folder also has a pnpm workspace file; pin the root here.
  turbopack: { root: __dirname },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
