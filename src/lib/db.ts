import { neon } from "@neondatabase/serverless";

function readDatabaseUrl() {
  // Vercel's Neon integration for this project prefixes its variables with ZANA_HUB_
  return (
    process.env.DATABASE_URL ||
    process.env.ZANA_HUB_DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.NEON_DATABASE_URL
  );
}

export function isDatabaseConfigured() {
  return Boolean(readDatabaseUrl());
}

function getDatabaseUrl() {
  const url = readDatabaseUrl();

  if (!url) {
    throw new Error(
      "Database URL is missing. Set DATABASE_URL (from Vercel + Neon integration) in .env.local.",
    );
  }

  return url;
}

/**
 * Serverless SQL client for Neon Postgres.
 * Use only in Server Components, Route Handlers, or Server Actions.
 */
export function getDb() {
  return neon(getDatabaseUrl());
}

export async function checkDatabaseConnection() {
  const sql = getDb();
  const rows = await sql`SELECT 1 AS ok`;
  return rows[0]?.ok === 1;
}
