import type { NextConfig } from "next";

// Static export: `npm run build` writes a fully static site to /out,
// which deploys to Vercel, Netlify, GitHub Pages or any static host.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
