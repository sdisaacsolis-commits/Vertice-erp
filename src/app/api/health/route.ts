import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { reportError } from "@/lib/observability";

export const dynamic = "force-dynamic";

/**
 * Liveness: `GET /api/health` → 200 si el proceso responde.
 * Readiness: `GET /api/health?deep=1` → verifica PostgreSQL (503 si no responde).
 * No expone versiones de dependencias ni detalles internos.
 */
export async function GET(request: Request) {
  const deep = new URL(request.url).searchParams.get("deep") === "1";
  const body: Record<string, unknown> = {
    status: "ok",
    service: "vertice-erp",
    time: new Date().toISOString(),
  };
  if (!deep) return NextResponse.json(body);

  const started = performance.now();
  try {
    await prisma.$queryRaw`SELECT 1`;
    body.database = { status: "ok", latencyMs: Math.round(performance.now() - started) };
    return NextResponse.json(body);
  } catch (err) {
    reportError(err, { where: "health_check" });
    return NextResponse.json({ ...body, status: "degraded", database: { status: "down" } }, { status: 503 });
  }
}
