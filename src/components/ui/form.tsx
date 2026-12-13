import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";

export function Field({
  label,
  id,
  hint,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; id: string; hint?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-ink mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        className={cn(
          "border-border text-ink focus:border-brand-500 focus:ring-brand-100 h-11 w-full rounded-lg border bg-white px-3 text-sm shadow-xs placeholder:text-slate-400 focus:ring-2 focus:outline-none sm:h-10",
        )}
        {...props}
      />
      {hint ? <p className="text-muted mt-1 text-xs">{hint}</p> : null}
    </div>
  );
}
