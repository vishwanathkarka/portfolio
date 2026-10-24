import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    eslint: {
    ignoreDuringBuilds: true,
  },
  env: {
    GITHUB_TOKEN: process.env.GITHUB_TOKEN,
  },
  async redirects() {
    return [
      {
        source: '/minspend-privacy-policy.html',
        destination: '/minspend-privacy-policy',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;