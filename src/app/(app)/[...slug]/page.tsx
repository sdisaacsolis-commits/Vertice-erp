import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { findNavItem, PHASES } from "@/components/layout/navigation";
import { NavIcon } from "@/components/layout/nav-icon";

type Props = { params: Promise<{ slug: string[] }> };

async function itemFor(params: Props["params"]) {
  const { slug } = await params;
  return findNavItem(`/${slug.join("/")}`);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await itemFor(params);
  return { title: item?.label ?? "No encontrado" };
}

/** Página temporal para módulos que aún no se entregan. */
export default async function ComingSoonPage({ params }: Props) {
  const item = await itemFor(params);
  if (!item) notFound();
  const phase = PHASES.find((p) => p.phase === item.phase);
  return (
    <>
      <PageHeader title={item.label} description={item.summary} />
      <Card className="flex flex-col items-center px-6 py-14 text-center">
        <span className="bg-brand-50 text-brand-600 inline-flex size-12 items-center justify-center rounded-xl">
          <NavIcon name={item.icon} className="size-6" />
        </span>
        <h2 className="mt-4 text-lg font-semibold">Este módulo está en construcción</h2>
        <p className="text-muted mt-1 max-w-md text-sm">
          Llega en la fase {item.phase}
          {phase ? `: ${phase.title}` : ""}.
        </p>
        <div className="mt-3">
          <Badge tone="brand">Fase {item.phase}</Badge>
        </div>
        <Link href="/inicio" className={buttonClasses("secondary", "md", "mt-6")}>
          Volver a Inicio
        </Link>
      </Card>
    </>
  );
}
