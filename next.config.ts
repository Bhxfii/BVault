import type { NextConfig } from "next";

// Static export is used for GitHub Pages preview builds.
const isStaticExport = process.env.STATIC_EXPORT === "1";
const isGitHubPages = process.env.GITHUB_PAGES === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isStaticExport
    ? {
        output: "export" as const,
        trailingSlash: true,
      }
    : {}),
  ...(isGitHubPages
    ? {
        basePath: "/BVault",
        assetPrefix: "/BVault/",
      }
    : {}),
};

export default nextConfig;
