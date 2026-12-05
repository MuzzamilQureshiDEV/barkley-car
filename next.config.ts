import type { NextConfig } from "next";

// Static export for GitHub Pages. The site is served from /barkley-car on
// <user>.github.io; the deploy workflow sets NEXT_PUBLIC_BASE_PATH. Leave it
// empty for a custom domain or local dev.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    // No image server on static hosting: the loader asks the image CDN
    // (Unsplash) for the right width/format instead.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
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
