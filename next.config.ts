import type { NextConfig } from "next";
import type { Configuration } from "webpack";
import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  sw: "/sw.js",
});

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },

  // Turbopack config required when webpack config is added by PWA plugin
  turbopack: {},

  webpack: (config: Configuration) => {
    return config;
  },
};

export default withPWA(nextConfig);
