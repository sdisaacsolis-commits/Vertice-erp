import { Building2, ChevronsUpDown } from "lucide-react";
import { MobileNav } from "./mobile-nav";

export function Topbar() {
  return (
    <header className="border-border sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-white/90 px-4 backdrop-blur sm:px-6">
      <MobileNav />
      <button
        type="button"
        disabled
        title="El cambio de empresa llega en la fase 1"
        className="border-border text-ink inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm disabled:cursor-not-allowed"
      >
        <Building2 className="text-brand-600 size-4" aria-hidden="true" />
        <span className="max-w-[10rem] truncate font-medium sm:max-w-none">Empresa demo</span>
        <ChevronsUpDown className="text-muted size-3.5" aria-hidden="true" />
      </button>
      <div className="ml-auto flex items-center gap-3">
        <span className="text-muted hidden text-sm sm:inline">Vista previa</span>
        <span
          className="bg-brand-100 text-brand-700 inline-flex size-9 items-center justify-center rounded-full text-sm font-semibold"
          aria-label="Usuario de vista previa"
        >
          VP
        </span>
      </div>
    </header>
  );
}
