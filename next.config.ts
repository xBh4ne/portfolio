import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  devIndicators: false,
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 82, 84],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/it",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
