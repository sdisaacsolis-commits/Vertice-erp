"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { VerticeLogo } from "@/components/brand/logo";
import { SidebarNav } from "./sidebar";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-ink hover:bg-canvas -ml-2 inline-flex size-10 items-center justify-center rounded-lg lg:hidden"
        aria-label="Abrir menú"
        aria-expanded={open}
      >
        <Menu className="size-5" />
      </button>
      {open ? (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Menú">
          <div className="bg-ink/50 absolute inset-0" onClick={() => setOpen(false)} />
          <div className="bg-ink absolute inset-y-0 left-0 flex w-72 max-w-[85%] flex-col">
            <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
              <VerticeLogo inverted />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex size-10 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10"
                aria-label="Cerrar menú"
              >
                <X className="size-5" />
              </button>
            </div>
            <SidebarNav onNavigate={() => setOpen(false)} />
          </div>
        </div>
      ) : null}
    </>
  );
}
