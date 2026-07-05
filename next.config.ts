import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // instrumentation.ts is enabled by default in Next.js 16 — no flag needed
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com", // Google profile pictures
      },
      {
        protocol: "https",
        hostname: "platform-lookaside.fbsbx.com", // Facebook profile pictures
      },
      {
        protocol: "https",
        hostname: "scontent.xx.fbcdn.net", // Facebook CDN (fallback)
      },
    ],
  },
};

export default nextConfig;