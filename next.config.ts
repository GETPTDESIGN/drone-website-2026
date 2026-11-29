import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // These pages became sections of the one-page home page.
  async redirects() {
    return [
      { source: "/drone-services", destination: "/#services", permanent: true },
      { source: "/portfolio", destination: "/#portfolio", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
    ];
  },
};

export default nextConfig;
