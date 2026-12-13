import { cn } from "@/lib/utils";

/**
 * Símbolo de Vértice: dos trazos que convergen en un punto (el vértice), marcado en ámbar.
 * Diseño propio; no derivado de otra marca.
 */
export function VerticeMark({ className, title = "Vértice" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 40 40" role="img" aria-label={title} className={cn("size-9", className)}>
      <rect width="40" height="40" rx="10" className="fill-brand-600" />
      <path
        d="M10 11 L20 28 L30 11"
        fill="none"
        stroke="white"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="28.5" r="3.4" className="fill-vertex" />
    </svg>
  );
}

export function VerticeLogo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <VerticeMark />
      <span className="leading-none">
        <span
          className={cn("block text-lg font-semibold tracking-tight", inverted ? "text-white" : "text-ink")}
        >
          Vértice
        </span>
        <span
          className={cn(
            "block text-[0.65rem] font-medium tracking-[0.18em] uppercase",
            inverted ? "text-brand-200" : "text-muted",
          )}
        >
          ERP
        </span>
      </span>
    </span>
  );
}
