import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   experimental: {
    serverActions: {
      bodySizeLimit: '5mb', // Increase to 5MB (or more if you need)
    },
  },
};

export default nextConfig;
