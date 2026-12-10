import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/attorney",
        destination: "/law-firms-and-legal",
        permanent: true,
      },
      {
        source: "/doctor",
        destination: "/healthcare",
        permanent: true,
      },
      {
        source: "/plumber",
        destination: "/home-technicians-and-repair-vendors",
        permanent: true,
      },
      {
        source: "/restaurant",
        destination: "/restaurants-and-hospitality",
        permanent: true,
      },
      {
        source: "/ecommerce",
        destination: "/retail-and-ecommerce",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
