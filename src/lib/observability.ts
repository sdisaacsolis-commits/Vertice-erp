import { logger } from "./logger";

/**
 * Punto único para reportar errores inesperados.
 * Hoy: log estructurado. Cuando exista SENTRY_DSN se conecta aquí el SDK sin tocar el resto del código.
 */
export function reportError(error: unknown, context: Record<string, unknown> = {}): void {
  const err =
    error instanceof Error ? { name: error.name, message: error.message, stack: error.stack } : { error };
  logger.error({ ...context, err }, "unhandled_error");
}
