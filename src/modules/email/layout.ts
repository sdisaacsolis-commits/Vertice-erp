import { html, raw, type Raw } from "./html";

/** Colores de marca (docs/BRAND.md). Estilos en línea: los clientes de correo ignoran hojas externas. */
export const C = {
  brand: "#2A4FDB",
  brandSoft: "#EEF3FF",
  vertex: "#F5A524",
  ink: "#0D1526",
  muted: "#5B6576",
  border: "#E2E7EF",
  canvas: "#F5F7FA",
  white: "#FFFFFF",
  danger: "#B42318",
} as const;

const FONT = "Inter,Segoe UI,Roboto,Helvetica,Arial,sans-serif";

export type Block =
  | { kind: "p"; text: string }
  | { kind: "button"; label: string; url: string }
  | { kind: "details"; rows: [string, string][] }
  | { kind: "table"; head: string[]; rows: string[][]; alignRight?: number[] }
  | { kind: "note"; text: string; tone?: "info" | "warning" }
  | { kind: "code"; text: string };

export type Layout = {
  preheader: string;
  heading: string;
  blocks: Block[];
  /** Empresa que envía (correos de negocio: factura, cotización…). Si falta, firma Vértice. */
  sender?: { name: string; rfc?: string };
  /** Por qué la persona recibe este correo. */
  reason: string;
};

export type Rendered = { html: string; text: string };

function header(sender?: Layout["sender"]): Raw {
  const logo = html`<table role="presentation" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td
        width="36"
        height="36"
        align="center"
        valign="middle"
        style="background:${C.brand};border-radius:9px;color:${C.white};font:700 20px/36px ${raw(FONT)};"
      >
        V<span style="color:${C.vertex};">.</span>
      </td>
      <td style="padding-left:10px;font:600 18px/1 ${raw(FONT)};color:${C.ink};">
        Vértice<br /><span style="font:500 10px/1.8 ${raw(FONT)};letter-spacing:2px;color:${C.muted};"
          >ERP</span
        >
      </td>
    </tr>
  </table>`;
  if (!sender) return logo;
  return html`<p style="margin:0;font:600 18px/1.3 ${raw(FONT)};color:${C.ink};">${sender.name}</p>
    ${sender.rfc ? html`<p style="margin:2px 0 0;font:400 13px/1.4 ${raw(FONT)};color:${C.muted};">RFC ${sender.rfc}</p>` : ""}`;
}

function block(b: Block): Raw {
  const p = `margin:0 0 16px;font:400 15px/1.6 ${FONT};color:${C.ink};`;
  switch (b.kind) {
    case "p":
      return html`<p style="${p}">${b.text}</p>`;
    case "button":
      return html`<table
          role="presentation"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="margin:8px 0 20px;"
        >
          <tr>
            <td style="background:${C.brand};border-radius:8px;">
              <a
                href="${b.url}"
                style="display:inline-block;padding:12px 22px;font:600 15px/1 ${raw(FONT)};color:${C.white};text-decoration:none;"
                >${b.label}</a
              >
            </td>
          </tr>
        </table>
        <p style="margin:0 0 20px;font:400 12px/1.5 ${raw(FONT)};color:${C.muted};">
          Si el botón no funciona, copia este enlace en tu navegador:<br /><a
            href="${b.url}"
            style="color:${C.brand};word-break:break-all;"
            >${b.url}</a
          >
        </p>`;
    case "details":
      return html`<table
        role="presentation"
        width="100%"
        cellpadding="0"
        cellspacing="0"
        border="0"
        style="margin:0 0 20px;border:1px solid ${C.border};border-radius:8px;border-collapse:separate;"
      >
        ${b.rows.map(
          ([k, v], i) =>
            html`<tr>
              <td
                style="padding:10px 14px;font:400 13px/1.4 ${raw(FONT)};color:${C.muted};${i ? `border-top:1px solid ${C.border};` : ""}"
              >
                ${k}
              </td>
              <td
                align="right"
                style="padding:10px 14px;font:600 13px/1.4 ${raw(FONT)};color:${C.ink};${i ? `border-top:1px solid ${C.border};` : ""}"
              >
                ${v}
              </td>
            </tr>`,
        )}
      </table>`;
    case "table": {
      const right = new Set(b.alignRight ?? []);
      return html`<table
        role="presentation"
        width="100%"
        cellpadding="0"
        cellspacing="0"
        border="0"
        style="margin:0 0 20px;border-collapse:collapse;"
      >
        <tr>
          ${b.head.map((h, i) => html`<th align="${right.has(i) ? "right" : "left"}" style="padding:8px 6px;border-bottom:2px solid ${C.border};font:600 12px/1.3 ${raw(FONT)};color:${C.muted};text-transform:uppercase;letter-spacing:.5px;">${h}</th>`)}
        </tr>
        ${b.rows.map(
          (r) =>
            html`<tr>
              ${r.map((c, i) => html`<td align="${right.has(i) ? "right" : "left"}" style="padding:9px 6px;border-bottom:1px solid ${C.border};font:400 13px/1.4 ${raw(FONT)};color:${C.ink};">${c}</td>`)}
            </tr>`,
        )}
      </table>`;
    }
    case "note": {
      const warn = b.tone === "warning";
      return html`<p
        style="margin:0 0 20px;padding:12px 14px;border-radius:8px;background:${warn ? "#FFF6E5" : C.brandSoft};font:400 13px/1.5 ${raw(FONT)};color:${warn ? "#7A4A00" : C.ink};"
      >
        ${b.text}
      </p>`;
    }
    case "code":
      return html`<p
        style="margin:0 0 20px;padding:14px;border-radius:8px;background:${C.canvas};text-align:center;font:700 28px/1 Consolas,Menlo,monospace;letter-spacing:6px;color:${C.ink};"
      >
        ${b.text}
      </p>`;
  }
}

function textBlock(b: Block): string {
  switch (b.kind) {
    case "p":
    case "note":
      return b.text;
    case "button":
      return `${b.label}: ${b.url}`;
    case "details":
      return b.rows.map(([k, v]) => `${k}: ${v}`).join("\n");
    case "table":
      return [b.head.join(" | "), ...b.rows.map((r) => r.join(" | "))].join("\n");
    case "code":
      return b.text;
  }
}

export function renderLayout(l: Layout): Rendered {
  const body = html`<!DOCTYPE html>
    <html lang="es-MX">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="color-scheme" content="light" />
        <title>${l.heading}</title>
      </head>
      <body style="margin:0;padding:0;background:${C.canvas};">
        <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${l.preheader}</div>
        <table
          role="presentation"
          width="100%"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="background:${C.canvas};"
        >
          <tr>
            <td align="center" style="padding:24px 12px;">
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="max-width:600px;"
              >
                <tr>
                  <td style="padding:0 4px 16px;">${header(l.sender)}</td>
                </tr>
                <tr>
                  <td
                    style="background:${C.white};border:1px solid ${C.border};border-radius:12px;padding:32px 28px;"
                  >
                    <h1 style="margin:0 0 16px;font:600 22px/1.3 ${raw(FONT)};color:${C.ink};">
                      ${l.heading}
                    </h1>
                    ${l.blocks.map(block)}
                  </td>
                </tr>
                <tr>
                  <td style="padding:18px 8px 0;font:400 12px/1.6 ${raw(FONT)};color:${C.muted};">
                    ${l.reason}<br />
                    ${l.sender ? html`Enviado por ${l.sender.name} con Vértice ERP.` : "Vértice ERP · Hecho en México."}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>`;

  const text = [
    l.sender ? `${l.sender.name}${l.sender.rfc ? ` (RFC ${l.sender.rfc})` : ""}` : "Vértice ERP",
    "",
    l.heading,
    "",
    ...l.blocks.map((b) => `${textBlock(b)}\n`),
    "—",
    l.reason,
    l.sender ? `Enviado por ${l.sender.name} con Vértice ERP.` : "Vértice ERP · Hecho en México.",
  ].join("\n");

  return { html: body.value, text };
}
