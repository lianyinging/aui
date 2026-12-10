import type { NextConfig } from "next";

/** GitHub Pages project site: https://lianyinging.github.io/aui */
const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/aui" : "";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  transpilePackages: ["@aui/react"],
};

export default nextConfig;
