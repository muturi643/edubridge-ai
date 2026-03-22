import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  skipWaiting: true,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },

  // Turbopack configuration (Next.js 16 default)
  // Empty config allows Turbopack to work with PWA webpack modifications
  turbopack: {},

  webpack: (config) => {
    return config;
  },
};

export default withPWA(nextConfig);
