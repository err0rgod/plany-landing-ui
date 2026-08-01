import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/plany-landing-ui",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
