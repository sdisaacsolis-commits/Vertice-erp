import { describe, expect, it } from "vitest";
import { ALL_ITEMS, findNavItem, PHASES } from "@/components/layout/navigation";

describe("navegación", () => {
  it("no repite rutas", () => {
    const hrefs = ALL_ITEMS.map((i) => i.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it("cada módulo apunta a una fase del plan", () => {
    const phases = new Set(PHASES.map((p) => p.phase));
    for (const item of ALL_ITEMS) expect(phases.has(item.phase)).toBe(true);
  });

  it("cubre el alcance aprobado de la v1", () => {
    const labels = ALL_ITEMS.map((i) => i.label);
    for (const required of [
      "Punto de venta",
      "Ventas",
      "Clientes",
      "Cuentas por cobrar",
      "Facturas CFDI",
      "Compras",
      "Proveedores",
      "Cuentas por pagar",
      "Catálogo",
      "Inventario",
      "Reportes",
      "Empresas y sucursales",
      "Usuarios y roles",
      "Plantillas de correo",
    ]) {
      expect(labels).toContain(required);
    }
  });

  it("resuelve subrutas al módulo correcto", () => {
    expect(findNavItem("/inventario/kardex")?.label).toBe("Inventario");
    expect(findNavItem("/no-existe")).toBeUndefined();
  });
});
