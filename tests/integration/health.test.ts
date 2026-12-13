import { describe, expect, it } from "vitest";
import { GET } from "@/app/api/health/route";
import { prisma } from "@/lib/db";

describe("GET /api/health", () => {
  it("responde liveness sin tocar la base", async () => {
    const res = await GET(new Request("http://test/api/health"));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ status: "ok", service: "vertice-erp" });
  });

  it("verifica PostgreSQL en readiness", async () => {
    const res = await GET(new Request("http://test/api/health?deep=1"));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ database: { status: "ok" } });
  });
});

describe("esquema inicial", () => {
  it("crea empresas con valores mexicanos por defecto", async () => {
    const org = await prisma.organization.create({ data: { code: "DEMO", name: "Empresa demo" } });
    expect(org.currency).toBe("MXN");
    expect(org.timezone).toBe("America/Mexico_City");
  });
});
