import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: false,
  },
  async redirects() {
    return [
      {
        source: "/new/:path*",
        destination: "/:path*",
        permanent: true,
      },
      {
        source: "/new",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
