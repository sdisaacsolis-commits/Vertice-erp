/**
 * Resolución de conexión a PostgreSQL para local, Docker y Vercel + Supabase (docs/DEPLOY.md).
 * Sin dependencias: lo usan la app, el seed y prisma.config.ts.
 *
 * - Runtime (funciones serverless): DATABASE_URL o, con la integración Vercel↔Supabase,
 *   POSTGRES_PRISMA_URL / POSTGRES_URL (pooler en modo transacción, puerto 6543).
 * - Migraciones: DIRECT_URL o POSTGRES_URL_NON_POOLING (conexión de sesión: DDL y locks de migración).
 */
type EnvLike = Record<string, string | undefined>;

export function resolveDatabaseUrl(e: EnvLike = process.env): string | undefined {
  return e.DATABASE_URL || e.POSTGRES_PRISMA_URL || e.POSTGRES_URL || undefined;
}

export function resolveDirectUrl(e: EnvLike = process.env): string | undefined {
  return e.DIRECT_URL || e.POSTGRES_URL_NON_POOLING || resolveDatabaseUrl(e);
}

/** Parámetros que node-postgres no entiende o interpreta distinto (sslmode=require ⇒ verify-full en pg ≥ 8). */
const STRIP = ["sslmode", "pgbouncer", "connection_limit", "supa", "sslrootcert"];

/**
 * Configuración para `pg`/`@prisma/adapter-pg`. En hosts gestionados (Supabase, Neon…) el tráfico va cifrado
 * con TLS; el certificado del pooler de Supabase no está en el bundle de Node, así que se cifra sin verificar
 * la cadena salvo que se provea PGSSLROOTCERT. Pool pequeño en serverless (cada instancia abre el suyo).
 */
export function pgConfig(url: string, e: EnvLike = process.env) {
  const u = new URL(url);
  const sslmode = u.searchParams.get("sslmode");
  for (const k of STRIP) u.searchParams.delete(k);
  const local = ["localhost", "127.0.0.1", "db", "postgres"].includes(u.hostname);
  const wantsSsl = sslmode ? sslmode !== "disable" : !local;
  const serverless = !!(e.VERCEL || e.AWS_LAMBDA_FUNCTION_NAME);
  return {
    connectionString: u.toString(),
    ssl: wantsSsl ? { rejectUnauthorized: !!e.PGSSLROOTCERT } : undefined,
    max: Number(e.DB_POOL_MAX ?? (serverless ? 3 : 10)),
    idleTimeoutMillis: 10_000,
  };
}
