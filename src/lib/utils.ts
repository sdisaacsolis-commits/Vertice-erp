import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const dateTimeFormat = new Intl.DateTimeFormat("es-MX", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Mexico_City",
});

export function formatDateTime(date: Date | string | null | undefined): string {
  if (!date) return "—";
  return dateTimeFormat.format(typeof date === "string" ? new Date(date) : date);
}

const dateFormat = new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeZone: "UTC" });

/** Fechas calendario (columnas @db.Date se guardan a medianoche UTC). */
export function formatDate(date: Date | string | null | undefined): string {
  if (!date) return "—";
  return dateFormat.format(typeof date === "string" ? new Date(date) : date);
}

const currencyFormat = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });

export function formatMoney(value: unknown): string {
  return currencyFormat.format(Number(value ?? 0));
}
