import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Next.js 15.5 devtools inject SegmentViewNode into the RSC tree; in some
  // environments (e.g. Cursor) that breaks the client manifest at runtime.
  experimental: {
    devtoolSegmentExplorer: false,
  },
};
