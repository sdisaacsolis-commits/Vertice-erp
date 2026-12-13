import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Circle, CircleDot } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { ALL_ITEMS, CURRENT_PHASE, PHASES } from "@/components/layout/navigation";
import { NavIcon } from "@/components/layout/nav-icon";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Inicio" };

export default function InicioPage() {
  const modules = ALL_ITEMS.filter((i) => i.phase > 0).sort((a, b) => a.phase - b.phase);
  return (
    <>
      <PageHeader
        title="Bienvenido a Vértice"
        description="Esta es la vista previa de la fase 0: marca, estructura y navegación. Cada módulo indica en qué fase se entrega."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <Card>
          <CardHeader title="Módulos de la primera versión" description="Toca uno para ver qué incluirá." />
          <ul className="bg-border grid gap-px sm:grid-cols-2">
            {modules.map((m) => (
              <li key={m.href} className="bg-surface sm:odd:last:col-span-2">
                <Link href={m.href} className="hover:bg-canvas flex h-full gap-3 p-4 transition-colors">
                  <span className="bg-brand-50 text-brand-600 inline-flex size-9 shrink-0 items-center justify-center rounded-lg">
                    <NavIcon name={m.icon} className="size-4.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="text-ink flex items-center gap-2 text-sm font-medium">
                      {m.label} <Badge>Fase {m.phase}</Badge>
                    </span>
                    <span className="text-muted mt-0.5 block text-sm">{m.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="self-start">
          <CardHeader title="Plan de entrega" />
          <ol className="space-y-3 p-5">
            {PHASES.map((p) => {
              const done = p.phase < CURRENT_PHASE;
              const current = p.phase === CURRENT_PHASE;
              const Icon = done ? CheckCircle2 : current ? CircleDot : Circle;
              return (
                <li key={p.phase} className="flex items-start gap-2.5 text-sm">
                  <Icon
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 size-4 shrink-0",
                      done ? "text-emerald-600" : current ? "text-brand-600" : "text-slate-300",
                    )}
                  />
                  <span className={cn(current ? "text-ink font-medium" : "text-muted")}>
                    Fase {p.phase}. {p.title}
                    {current ? <span className="sr-only"> (en curso)</span> : null}
                  </span>
                </li>
              );
            })}
          </ol>
        </Card>
      </div>
    </>
  );
}
