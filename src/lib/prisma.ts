import path from "node:path";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/** Resolve SQLite path for Vercel serverless (cwd-based, not relative ./dev.db). */
function getDatasourceUrl(): string {
  const configured = process.env.DATABASE_URL;
  if (configured && !configured.includes("./")) {
    return configured;
  }
  const dbFile = path.join(process.cwd(), "prisma", "dev.db");
  return `file:${dbFile}`;
}

function createPrismaClient(): PrismaClient {
  return new PrismaClient({
    datasourceUrl: getDatasourceUrl(),
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
