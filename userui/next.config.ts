import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["kaybee.local"],
  rewrites: async () => {
    return [{ source: "/health", destination: "/api/health" }];
  },
};

export default nextConfig;
