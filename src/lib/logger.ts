import pino from "pino";

/** Rutas que nunca deben llegar a los logs. */
export const REDACT_PATHS = [
  "password",
  "*.password",
  "passwordHash",
  "*.passwordHash",
  "token",
  "*.token",
  "tokenHash",
  "*.tokenHash",
  "accessToken",
  "*.accessToken",
  "refreshToken",
  "*.refreshToken",
  "secret",
  "*.secret",
  "salary",
  "*.salary",
  "curp",
  "*.curp",
  "nss",
  "*.nss",
  "apiKey",
  "*.apiKey",
  'headers["x-api-key"]',
  "authorization",
  "*.authorization",
  "headers.authorization",
  "headers.cookie",
  "cookie",
  "*.cookie",
];

export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  base: { service: "vertice-erp" },
  redact: { paths: REDACT_PATHS, censor: "[REDACTED]" },
  timestamp: pino.stdTimeFunctions.isoTime,
});

export function moduleLogger(module: string) {
  return logger.child({ module });
}
