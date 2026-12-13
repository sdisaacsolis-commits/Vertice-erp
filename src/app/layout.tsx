import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  title: { default: "Vértice ERP", template: "%s · Vértice ERP" },
  description: "Inventario, ventas, compras y facturación CFDI en un solo lugar, para PyMEs mexicanas.",
  applicationName: "Vértice ERP",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0D1526",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
