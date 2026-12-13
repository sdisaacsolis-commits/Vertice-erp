"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { VerticeLogo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";
import { CURRENT_PHASE, NAVIGATION } from "./navigation";
import { NavIcon } from "./nav-icon";

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Módulos" className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
      {NAVIGATION.map((section) => (
        <div key={section.title}>
          <p className="px-3 pb-1.5 text-[0.68rem] font-semibold tracking-wider text-slate-400 uppercase">
            {section.title}
          </p>
          <ul className="space-y-0.5">
            {section.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const pending = item.phase > CURRENT_PHASE;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                      active
                        ? "bg-white/10 font-medium text-white"
                        : "text-slate-300 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    <NavIcon name={item.icon} className="size-4.5 shrink-0" />
                    <span className="flex-1 truncate">{item.label}</span>
                    {pending ? (
                      <span className="rounded bg-white/5 px-1.5 text-[0.65rem] text-slate-400">
                        F{item.phase}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function Sidebar() {
  return (
    <aside className="bg-ink fixed inset-y-0 left-0 z-30 hidden w-68 flex-col lg:flex">
      <div className="flex h-16 items-center border-b border-white/10 px-5">
        <Link href="/inicio" aria-label="Ir a Inicio">
          <VerticeLogo inverted />
        </Link>
      </div>
      <SidebarNav />
      <p className="border-t border-white/10 px-5 py-3 text-xs text-slate-400">Versión 0.1 · fase 0</p>
    </aside>
  );
}
