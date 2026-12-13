import "server-only";
import { moduleLogger } from "@/lib/logger";
import { renderEmail } from "./templates";

const log = moduleLogger("email");

export type OutgoingEmail = {
  to: string;
  template: string;
  data: unknown;
  attachments?: { filename: string; contentType: string; content: Uint8Array }[];
};

/**
 * Punto único de envío. Hoy solo registra el correo (sin destinatario completo ni contenido) y no sale
 * nada a internet: el proveedor de envío se elige antes de publicar la demo (docs/DECISIONS.md, ADR-008).
 */
export async function sendEmail(email: OutgoingEmail): Promise<{ subject: string; delivered: false }> {
  const rendered = renderEmail(email.template, email.data);
  const domain = email.to.split("@")[1] ?? "?";
  log.info(
    { template: email.template, toDomain: domain, attachments: email.attachments?.length ?? 0 },
    "email_rendered_not_sent",
  );
  return { subject: rendered.subject, delivered: false };
}
