import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve images as-is, never through Vercel's image optimiser: compress them before adding them.
    unoptimized: true,
    qualities: [75, 85],
  },
};

export default nextConfig;
