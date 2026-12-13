import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("rounded-card border-border bg-surface shadow-card border", className)} {...props} />
  );
}

export function CardHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="border-border border-b px-5 py-4">
      <h2 className="text-ink text-sm font-semibold">{title}</h2>
      {description ? <p className="text-muted mt-0.5 text-sm">{description}</p> : null}
    </div>
  );
}
