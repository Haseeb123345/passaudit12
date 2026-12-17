import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the bottom-left corner free for the brand/PTUT dock.
  devIndicators: false,
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
