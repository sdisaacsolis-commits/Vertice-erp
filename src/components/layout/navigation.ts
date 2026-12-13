/**
 * Mapa de módulos de Vértice. Cada módulo declara la fase del plan (docs/PROPUESTA.md §5) en la que
 * se entrega; mientras no llegue, su ruta muestra una página de "próximamente".
 */
export type NavItem = {
  href: string;
  label: string;
  icon: IconName;
  phase: number;
  summary: string;
};

export type NavSection = { title: string; items: NavItem[] };

export type IconName =
  | "home"
  | "pos"
  | "sales"
  | "customers"
  | "receivables"
  | "invoice"
  | "purchases"
  | "suppliers"
  | "payables"
  | "catalog"
  | "inventory"
  | "reports"
  | "company"
  | "users"
  | "mail";

export const CURRENT_PHASE = 0;

export const NAVIGATION: NavSection[] = [
  {
    title: "General",
    items: [
      { href: "/inicio", label: "Inicio", icon: "home", phase: 0, summary: "Resumen del día y avance." },
    ],
  },
  {
    title: "Ventas",
    items: [
      {
        href: "/punto-de-venta",
        label: "Punto de venta",
        icon: "pos",
        phase: 4,
        summary: "Caja con apertura y corte, cobro mixto, ticket y factura global.",
      },
      {
        href: "/ventas",
        label: "Ventas",
        icon: "sales",
        phase: 4,
        summary: "Cotizaciones, pedidos, remisiones y devoluciones.",
      },
      {
        href: "/clientes",
        label: "Clientes",
        icon: "customers",
        phase: 4,
        summary: "Datos fiscales, contactos, crédito y estado de cuenta.",
      },
      {
        href: "/cuentas-por-cobrar",
        label: "Cuentas por cobrar",
        icon: "receivables",
        phase: 4,
        summary: "Saldos por cliente, antigüedad y aplicación de cobros.",
      },
    ],
  },
  {
    title: "Facturación",
    items: [
      {
        href: "/facturacion",
        label: "Facturas CFDI",
        icon: "invoice",
        phase: 5,
        summary: "CFDI 4.0 de ingreso, egreso, complemento de pago y factura global (modo prueba).",
      },
    ],
  },
  {
    title: "Compras",
    items: [
      {
        href: "/compras",
        label: "Compras",
        icon: "purchases",
        phase: 3,
        summary: "Requisiciones, órdenes de compra, recepciones y facturas de proveedor.",
      },
      {
        href: "/proveedores",
        label: "Proveedores",
        icon: "suppliers",
        phase: 3,
        summary: "Datos fiscales, condiciones de pago y productos por proveedor.",
      },
      {
        href: "/cuentas-por-pagar",
        label: "Cuentas por pagar",
        icon: "payables",
        phase: 3,
        summary: "Saldos por proveedor, antigüedad y programación de pagos.",
      },
    ],
  },
  {
    title: "Inventario",
    items: [
      {
        href: "/catalogo",
        label: "Catálogo",
        icon: "catalog",
        phase: 2,
        summary: "Productos, claves SAT, impuestos, precios y códigos de barras.",
      },
      {
        href: "/inventario",
        label: "Inventario",
        icon: "inventory",
        phase: 2,
        summary: "Existencias por almacén, kárdex, traspasos, ajustes y conteos.",
      },
    ],
  },
  {
    title: "Análisis",
    items: [
      {
        href: "/reportes",
        label: "Reportes",
        icon: "reports",
        phase: 6,
        summary: "Ventas, márgenes, existencias valorizadas, CxC y CxP con exportación a Excel.",
      },
    ],
  },
  {
    title: "Administración",
    items: [
      {
        href: "/configuracion/empresa",
        label: "Empresas y sucursales",
        icon: "company",
        phase: 1,
        summary: "Razones sociales, sucursales, almacenes y series de folios.",
      },
      {
        href: "/configuracion/usuarios",
        label: "Usuarios y roles",
        icon: "users",
        phase: 1,
        summary: "Usuarios, roles y permisos por empresa y sucursal.",
      },
      {
        href: "/configuracion/correos",
        label: "Plantillas de correo",
        icon: "mail",
        phase: 1,
        summary: "Correos de registro, acceso, facturas y cobranza con la marca Vértice.",
      },
    ],
  },
];

export const ALL_ITEMS: NavItem[] = NAVIGATION.flatMap((s) => s.items);

export function findNavItem(pathname: string): NavItem | undefined {
  return ALL_ITEMS.find((i) => pathname === i.href || pathname.startsWith(`${i.href}/`));
}

export const PHASES: { phase: number; title: string }[] = [
  { phase: 0, title: "Cimientos y marca" },
  { phase: 1, title: "Multiempresa, usuarios y roles" },
  { phase: 2, title: "Catálogo e inventario" },
  { phase: 3, title: "Compras y cuentas por pagar" },
  { phase: 4, title: "Ventas, punto de venta y cobranza" },
  { phase: 5, title: "Facturación CFDI 4.0 (prueba)" },
  { phase: 6, title: "Reportes y demo" },
];
