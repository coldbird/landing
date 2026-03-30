import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    unoptimized: false,
  },
  transpilePackages: ['next-mdx-remote'],
};

export default nextConfig;
