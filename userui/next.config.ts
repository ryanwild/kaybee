import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  rewrites: async () => {
    return [{ source: "/health", destination: "/api/health" }];
  },
};

export default nextConfig;
