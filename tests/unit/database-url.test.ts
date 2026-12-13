import { describe, expect, it } from "vitest";
import { pgConfig, resolveDatabaseUrl, resolveDirectUrl } from "@/lib/database-url";

describe("database-url", () => {
  it("prefiere DATABASE_URL y cae a variables de la integración", () => {
    expect(resolveDatabaseUrl({ DATABASE_URL: "a", POSTGRES_URL: "b" })).toBe("a");
    expect(resolveDatabaseUrl({ POSTGRES_URL: "b" })).toBe("b");
    expect(resolveDirectUrl({ DATABASE_URL: "a", DIRECT_URL: "d" })).toBe("d");
  });

  it("no usa TLS en local y sí en hosts gestionados", () => {
    expect(pgConfig("postgresql://u:p@localhost:5432/db", {}).ssl).toBeUndefined();
    const remote = pgConfig("postgresql://u:p@ep-x.neon.tech/db?sslmode=require", {});
    expect(remote.ssl).toBeDefined();
    expect(remote.connectionString).not.toContain("sslmode");
  });

  it("usa un pool pequeño en serverless", () => {
    expect(pgConfig("postgresql://u:p@localhost/db", { VERCEL: "1" }).max).toBe(3);
  });
});
