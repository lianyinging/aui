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
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  transpilePackages: ["@aui/react"],
};

export default nextConfig;
