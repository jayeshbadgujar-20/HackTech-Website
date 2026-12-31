import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  // Keeps dev cache (.next-dev) separate from production build (.next)
  // so running `npm run build` never corrupts an active `npm run dev` server!
  distDir: isDev ? ".next-dev" : ".next",
  // Hides the bottom-left Next.js spinning "N" dev badge during local testing
  devIndicators: false,
  // Static export so the entire site builds to pure HTML/CSS/JS in /out
  output: "export",
  // Ensures every route works cleanly on static hosts (Netlify, Vercel, GitHub Pages, cPanel, S3)
  trailingSlash: true,
  images: {
    // Required for static export without an external image optimization server
    unoptimized: true,
  },
  experimental: {
    // Prevents Next.js 15 Windows static-export race condition on /_not-found
    webpackBuildWorker: false,
  },
};

export default nextConfig;
