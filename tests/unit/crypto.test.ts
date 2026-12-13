import { beforeAll, describe, expect, it } from "vitest";
import { safeEqual, seal, unseal } from "@/lib/crypto";

describe("crypto", () => {
  beforeAll(() => {
    process.env.CREDENTIALS_ENCRYPTION_KEY = "MDEyMzQ1Njc4OWFiY2RlZjAxMjM0NTY3ODlhYmNkZWY=";
  });

  it("cifra y descifra con datos asociados", () => {
    const sealed = seal("llave-del-csd", "org-1");
    expect(sealed.ciphertext).not.toContain("llave");
    expect(unseal(sealed, "org-1")).toBe("llave-del-csd");
  });

  it("rechaza descifrar con datos asociados de otra empresa", () => {
    const sealed = seal("secreto", "org-1");
    expect(() => unseal(sealed, "org-2")).toThrow();
  });

  it("compara en tiempo constante", () => {
    expect(safeEqual("abc", "abc")).toBe(true);
    expect(safeEqual("abc", "abd")).toBe(false);
  });
});
