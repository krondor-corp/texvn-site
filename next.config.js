/** @type {import('next').NextConfig} */
// A static export for GitHub Pages. NEXT_BASE_PATH is set by the Pages
// workflow when the site is served from /<repo>/; with a custom domain
// (texvn.sh) it is empty.
const basePath = process.env.NEXT_BASE_PATH || "";

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

module.exports = nextConfig;
