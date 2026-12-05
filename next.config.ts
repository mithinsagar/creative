import type { NextConfig } from "next";
import { BASE_PATH } from "./src/lib/base";

const nextConfig: NextConfig = {
  // Static export: the whole site prerenders to HTML for GitHub Pages.
  output: "export",
  // Served at mithinsagar.github.io/<repo>/ (see src/lib/base.ts).
  basePath: BASE_PATH,
  trailingSlash: true,
  devIndicators: false,
  images: {
    // Pages has no image optimiser, so sources are pre-sized at build time.
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["motion"],
  },
};

export default nextConfig;
