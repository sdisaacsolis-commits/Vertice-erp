import Link from "next/link";
import { VerticeMark } from "@/components/brand/logo";
import { buttonClasses } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <VerticeMark className="size-12" />
      <h1 className="text-xl font-semibold">Página no encontrada</h1>
      <p className="text-muted max-w-sm text-sm">La dirección no existe o cambió de lugar.</p>
      <Link href="/inicio" className={buttonClasses("primary")}>
        Ir a Inicio
      </Link>
    </main>
  );
}
