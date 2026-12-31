import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
  // BestQuotes lander demos: static pages in public/
  async rewrites() {
    return [
      { source: "/bestquotes1", destination: "/bestquotes1/index.html" },
      { source: "/bestquotes2", destination: "/bestquotes2/index.html" },
      { source: "/bestquotes3", destination: "/bestquotes3/index.html" },
      { source: "/bestquotes-compare", destination: "/bestquotes-compare/index.html" },
      { source: "/bestquotes-webstudioversion", destination: "/bestquotes-webstudioversion/index.html" },
    ];
  },
};

export default nextConfig;
