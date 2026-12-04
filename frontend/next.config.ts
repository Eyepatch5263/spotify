import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Vercel manages its own output; standalone remains the self-hosted/Docker default.
  output: process.env.VERCEL ? undefined : "standalone",
  reactStrictMode: true,
};

export default nextConfig;
