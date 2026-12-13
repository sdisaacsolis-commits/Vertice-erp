import type { Metadata } from "next";
import { Boxes, FileCheck2, ShieldCheck } from "lucide-react";
import { VerticeLogo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/form";
import { enterPreview } from "./actions";

export const metadata: Metadata = { title: "Iniciar sesión" };

const POINTS = [
  { icon: Boxes, text: "Inventario por almacén con kárdex que se puede explicar, unidad por unidad." },
  { icon: FileCheck2, text: "Facturación CFDI 4.0 integrada a la venta, el pago y la cobranza." },
  { icon: ShieldCheck, text: "Varias empresas con datos completamente separados." },
];

export default function LoginPage() {
  return (
    <main className="grid min-h-dvh lg:grid-cols-[1.1fr_1fr]">
      <section className="bg-ink relative hidden overflow-hidden p-12 text-white lg:flex lg:flex-col">
        <div
          aria-hidden="true"
          className="border-brand-600/25 pointer-events-none absolute -right-24 -bottom-32 size-[28rem] rotate-45 rounded-[4rem] border-[3rem]"
        />
        <VerticeLogo inverted />
        <div className="relative mt-auto max-w-md">
          <h1 className="text-3xl leading-tight font-semibold tracking-tight">
            Inventario, ventas y facturación en un solo lugar.
          </h1>
          <ul className="mt-8 space-y-4">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex gap-3 text-sm text-slate-300">
                <Icon className="text-vertex mt-0.5 size-5 shrink-0" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative mt-12 text-xs text-slate-500">Hecho en México para PyMEs de compraventa.</p>
      </section>

      <section className="flex items-center justify-center px-6 py-12">
        <div className="animate-page w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <VerticeLogo />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">Inicia sesión</h2>
          <p className="text-muted mt-1 text-sm">Entra con el correo de tu empresa.</p>

          <div
            role="note"
            className="bg-vertex-50 mt-6 rounded-lg border border-amber-200 px-3 py-2.5 text-sm text-amber-900"
          >
            Vista previa (fase 0). El acceso con usuario y contraseña llega en la fase 1; por ahora el botón
            entra sin validar y no se guarda nada.
          </div>

          <form action={enterPreview} className="mt-6 space-y-4">
            <Field
              id="email"
              name="email"
              type="email"
              label="Correo"
              autoComplete="username"
              placeholder="nombre@empresa.mx"
            />
            <Field
              id="password"
              name="password"
              type="password"
              label="Contraseña"
              autoComplete="current-password"
            />
            <Button type="submit" className="w-full">
              Entrar a la vista previa
            </Button>
          </form>
        </div>
      </section>
    </main>
  );
}
