import "dotenv/config";
import { execSync } from "node:child_process";
import pg from "pg";
import { pgConfig } from "@/lib/database-url";

/** Borra el esquema de la BD de pruebas y aplica todas las migraciones desde cero. */
export async function resetTestDatabase(): Promise<void> {
  const url = process.env.TEST_DATABASE_URL;
  if (!url) throw new Error("TEST_DATABASE_URL no está definido");
  // Salvaguarda: nunca borrar una base que no sea de pruebas.
  if (!new URL(url).pathname.includes("test")) {
    throw new Error("TEST_DATABASE_URL debe apuntar a una base cuyo nombre contenga 'test'");
  }
  const client = new pg.Client(pgConfig(url));
  await client.connect();
  try {
    await client.query("DROP SCHEMA IF EXISTS public CASCADE; CREATE SCHEMA public;");
  } finally {
    await client.end();
  }
  execSync("npx prisma migrate deploy", {
    stdio: "pipe",
    env: { ...process.env, DATABASE_URL: url, DIRECT_URL: url },
  });
}
