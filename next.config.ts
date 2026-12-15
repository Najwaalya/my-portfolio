import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // cacheComponents sengaja nonaktif: `dynamic`/`revalidate` pada app/page.tsx
  // tidak kompatibel dengannya dan membuat build gagal di Next.js 16.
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
