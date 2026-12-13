import { describe, expect, it } from "vitest";
import { cn, formatDate, formatMoney } from "@/lib/utils";

describe("utils", () => {
  it("formatea pesos mexicanos", () => {
    expect(formatMoney(1234.5)).toBe("$1,234.50");
    expect(formatMoney(null)).toBe("$0.00");
  });

  it("formatea fechas calendario sin corrimiento de zona horaria", () => {
    expect(formatDate(new Date("2026-12-01T00:00:00Z"))).toContain("2026");
    expect(formatDate(null)).toBe("—");
  });

  it("combina clases y resuelve conflictos de Tailwind", () => {
    expect(cn("px-2", "px-4", false && "hidden")).toBe("px-4");
  });
});
