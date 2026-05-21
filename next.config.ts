import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    devtoolSegmentExplorer: false,
  },
  // Bundle seeded SQLite into serverless functions (read-only on Vercel).
  outputFileTracingIncludes: {
    "/": ["./prisma/dev.db"],
    "/api/events": ["./prisma/dev.db"],
  },
};
