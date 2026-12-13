import "dotenv/config";

// Todo el código bajo prueba usa `@/lib/db`, que lee DATABASE_URL: se redirige a la BD de pruebas
// ANTES de que cualquier módulo cree el cliente.
if (!process.env.TEST_DATABASE_URL) throw new Error("TEST_DATABASE_URL no está definido");
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
process.env.LOG_LEVEL = process.env.LOG_LEVEL_TEST ?? "silent";
process.env.CREDENTIALS_ENCRYPTION_KEY ??= "MDEyMzQ1Njc4OWFiY2RlZjAxMjM0NTY3ODlhYmNkZWY=";
