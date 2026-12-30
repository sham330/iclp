import { Pool } from "pg";

// Reuse one pool across requests and dev hot reloads: opening a new Neon connection is slow.
const globalForDb = globalThis;

export function getDb() {
  if (!globalForDb.pgPool) {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
    const pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      connectionTimeoutMillis: 30000,
    });
    // Neon closes idle connections; without a handler that would crash the process.
    pool.on("error", (err) => console.warn("⚠️ Idle DB connection closed:", err.message));
    globalForDb.pgPool = pool;
  }
  return globalForDb.pgPool;
}
