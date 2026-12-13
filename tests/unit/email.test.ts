import { describe, expect, it } from "vitest";
import { ZodError } from "zod";
import { escapeHtml, html, raw } from "@/modules/email/html";
import { EMAIL_TEMPLATES, findTemplate, renderEmail, renderSample } from "@/modules/email/templates";

describe("html seguro", () => {
  it("escapa lo interpolado y respeta raw()", () => {
    expect(escapeHtml(`<a href="x">'&`)).toBe("&lt;a href=&quot;x&quot;&gt;&#39;&amp;");
    expect(html`<b>${"<i>"}</b>${raw("<br>")}`.value).toBe("<b>&lt;i&gt;</b><br>");
  });
});

describe("catálogo de correos", () => {
  it("no repite claves", () => {
    const keys = EMAIL_TEMPLATES.map((t) => t.key);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("incluye los eventos pedidos por Isaac", () => {
    for (const key of [
      "registro-bienvenida",
      "confirmar-correo",
      "invitacion-usuario",
      "recuperar-contrasena",
      "factura-emitida",
    ]) {
      expect(findTemplate(key), key).toBeDefined();
    }
  });

  it.each(EMAIL_TEMPLATES.map((t) => [t.key]))("%s genera asunto, HTML y texto plano", (key) => {
    const e = renderSample(key);
    expect(e.subject.length).toBeGreaterThan(5);
    expect(e.html).toMatch(/^<!DOCTYPE html>/);
    expect(e.html).toContain('lang="es-MX"');
    expect(e.html).toContain("Vértice");
    expect(e.text).not.toMatch(/<[a-z]/i);
    expect(e.html).not.toContain("undefined");
    expect(e.text).not.toContain("undefined");
  });

  it("escapa datos del usuario (sin inyección de HTML)", () => {
    const sample = findTemplate("invitacion-usuario")!.sample;
    const e = renderEmail("invitacion-usuario", { ...sample, inviterName: '<script>alert("x")</script>' });
    expect(e.html).not.toContain("<script>");
    expect(e.html).toContain("&lt;script&gt;");
  });

  it("rechaza enlaces que no son http(s)", () => {
    const sample = findTemplate("recuperar-contrasena")!.sample;
    expect(() => renderEmail("recuperar-contrasena", { ...sample, resetUrl: "javascript:alert(1)" })).toThrow(
      ZodError,
    );
  });

  it("rechaza un RFC inválido en documentos fiscales", () => {
    const sample = findTemplate("factura-emitida")!.sample;
    expect(() => renderEmail("factura-emitida", { ...sample, customerRfc: "XXX" })).toThrow(ZodError);
  });

  it("marca la factura como de prueba mientras el PAC está en sandbox", () => {
    expect(renderSample("factura-emitida").html).toContain("Factura de PRUEBA");
    const sample = findTemplate("factura-emitida")!.sample;
    expect(renderEmail("factura-emitida", { ...sample, testMode: false }).html).not.toContain("PRUEBA");
  });

  it("los correos de negocio muestran a la empresa que envía, no solo a Vértice", () => {
    const e = renderSample("factura-emitida");
    expect(e.html).toContain("Ferretería El Clavo");
    expect(e.html).toContain("RFC FEC190312AB1");
    expect(e.html).toContain("Enviado por Ferretería El Clavo con Vértice ERP.");
  });

  it("el recordatorio de pago suma el saldo", () => {
    expect(renderSample("recordatorio-pago").subject).toContain("$17,720.75");
  });

  it("falla con una plantilla desconocida", () => {
    expect(() => renderSample("no-existe")).toThrow(/desconocida/);
  });
});
