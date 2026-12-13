import { describe, expect, it } from "vitest";
import { ForbiddenError, isUniqueViolation, ValidationError } from "@/lib/errors";

describe("errores de dominio", () => {
  it("expone códigos estables", () => {
    expect(new ForbiddenError("sales.create").code).toBe("FORBIDDEN");
    expect(new ValidationError("RFC inválido", { rfc: ["Formato"] }).details?.fieldErrors).toEqual({
      rfc: ["Formato"],
    });
  });

  it("detecta violaciones de unicidad de Prisma", () => {
    expect(isUniqueViolation({ code: "P2002" })).toBe(true);
    expect(isUniqueViolation(new Error("x"))).toBe(false);
  });
});
