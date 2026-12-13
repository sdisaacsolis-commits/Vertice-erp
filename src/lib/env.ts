import { z } from "zod";
import { resolveDatabaseUrl } from "./database-url";

const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().min(1, "DATABASE_URL es obligatorio"),
  APP_URL: z.string().url().default("http://localhost:3000"),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"]).default("info"),
  SESSION_IDLE_HOURS: z.coerce.number().int().positive().default(12),
  SESSION_MAX_DAYS: z.coerce.number().int().positive().default(7),
  SENTRY_DSN: z.string().optional(),
});

export type Env = z.infer<typeof EnvSchema>;

let cached: Env | undefined;

/** Lee y valida variables de entorno una sola vez. Falla rápido si falta algo crítico. */
export function env(): Env {
  if (!cached) {
    const parsed = EnvSchema.safeParse({ ...process.env, DATABASE_URL: resolveDatabaseUrl() });
    if (!parsed.success) {
      const issues = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
      throw new Error(`Configuración inválida: ${issues}`);
    }
    cached = parsed.data;
  }
  return cached;
}
