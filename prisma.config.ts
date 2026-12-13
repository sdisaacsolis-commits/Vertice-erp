import "dotenv/config";
import { defineConfig } from "prisma/config";
import { resolveDirectUrl } from "./src/lib/database-url";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: {
    // Migraciones por conexión directa (en Neon, el host sin "-pooler").
    url: resolveDirectUrl(),
  },
});
