import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mediapenqatar.com",
      },
    ],
  },
};

export default nextConfig;
