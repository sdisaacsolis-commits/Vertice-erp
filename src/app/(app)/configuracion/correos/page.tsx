import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { EMAIL_TEMPLATES, findTemplate, renderSample } from "@/modules/email/templates";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Plantillas de correo" };

type Props = { searchParams: Promise<{ t?: string }> };

export default async function EmailTemplatesPage({ searchParams }: Props) {
  const { t } = await searchParams;
  const selected = findTemplate(t ?? "") ?? EMAIL_TEMPLATES[0];
  const email = renderSample(selected.key);

  return (
    <>
      <PageHeader
        title="Plantillas de correo"
        description="Vista previa con datos de ejemplo. Los correos de acceso se conectan en la fase 1; los de compras, ventas y facturación, en la fase de su módulo. Todavía no se envía ningún correo."
      />
      <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
        <Card className="self-start">
          <nav aria-label="Plantillas">
            <ul className="divide-border divide-y">
              {EMAIL_TEMPLATES.map((tpl) => {
                const active = tpl.key === selected.key;
                return (
                  <li key={tpl.key}>
                    <Link
                      href={`/configuracion/correos?t=${tpl.key}`}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block px-4 py-3 text-sm transition-colors",
                        active ? "bg-brand-50" : "hover:bg-canvas",
                      )}
                    >
                      <span className={cn("block", active ? "text-brand-700 font-medium" : "text-ink")}>
                        {tpl.name}
                      </span>
                      <span className="text-muted mt-0.5 block text-xs">
                        {tpl.audience} · fase {tpl.phase}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </Card>

        <div className="min-w-0 space-y-4">
          <Card>
            <CardHeader title={selected.name} description={selected.description} />
            <dl className="grid gap-3 px-5 py-4 text-sm sm:grid-cols-[8rem_1fr]">
              <dt className="text-muted">Asunto</dt>
              <dd className="font-medium" data-testid="email-subject">
                {email.subject}
              </dd>
              <dt className="text-muted">Para</dt>
              <dd>{selected.audience}</dd>
              <dt className="text-muted">Se conecta en</dt>
              <dd>
                <Badge tone="brand">Fase {selected.phase}</Badge>
              </dd>
            </dl>
          </Card>
          <Card className="overflow-hidden">
            <iframe
              title={`Vista previa: ${selected.name}`}
              srcDoc={email.html}
              sandbox=""
              className="bg-canvas h-[46rem] w-full"
            />
          </Card>
          <details className="rounded-card border-border bg-surface border px-5 py-4 text-sm">
            <summary className="cursor-pointer font-medium">Versión de texto plano</summary>
            <pre className="text-muted mt-3 overflow-x-auto font-sans text-xs whitespace-pre-wrap">
              {email.text}
            </pre>
          </details>
        </div>
      </div>
    </>
  );
}
