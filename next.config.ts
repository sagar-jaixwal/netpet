import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components / PPR is powerful, but session redirects in protected
  // admin layouts are clearer with classic dynamic rendering for this app.
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
