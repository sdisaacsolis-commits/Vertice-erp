# Decisiones de arquitectura (ADR)

## ADR-001 · Stack: el mismo de AniMALL OS

**Decisión:** Next.js 16 (App Router), React 19, TypeScript 5.9, Tailwind CSS 4, Prisma 7 + PostgreSQL 16, Zod 4, pino, Vitest y Playwright.
**Por qué:** stack ya probado en AniMALL OS; permite portar módulos sin reescribirlos. Un solo proyecto para interfaz y API.
**Aprobada por:** Isaac, 13-dic-2026.

## ADR-002 · Aislamiento multiempresa con doble barrera

**Decisión:** cada tabla de negocio lleva `organizationId` y, además, una política de Row Level Security de PostgreSQL que filtra por la empresa de la sesión (`SET LOCAL app.organization_id`). Cada módulo tiene una prueba automática de fuga entre empresas.
**Por qué:** en un ERP SaaS la fuga de datos entre clientes es el riesgo número uno. Filtrar solo en el código depende de que nadie olvide un `where`.
**Estado:** se implementa en la fase 1.

## ADR-003 · Reutilizar AniMALL OS portando módulos, sin fork

**Decisión:** repositorio nuevo; se copian y adaptan módulos concretos de AniMALL OS (base técnica, identidad, auditoría, outbox, folios, inventario, compras, lectura de CFDI de proveedores, impuestos, POS e importador).
**No se porta:** mascotas, servicios clínicos, marketplaces, la integración con Bind, RH ni la marca AniMALL.
**Por qué:** un fork arrastraría dominio, marca y supuestos de una sola empresa.
**Aprobada por:** Isaac, 13-dic-2026.

## ADR-004 · PAC de prueba: Facturapi detrás de un adaptador

**Decisión:** el timbrado pasa por una interfaz `PacAdapter`; la primera implementación es Facturapi en modo prueba. Cada empresa cliente sube su propio CSD.
**Por qué:** sandbox sin costo y manejo de varias razones sociales; el adaptador evita depender de un solo proveedor.
**Estado:** se implementa en la fase 5. Requiere autorizar el host del PAC en la red de desarrollo y capturar la llave de prueba por el formulario seguro.
**Aprobada por:** Isaac, 13-dic-2026.

## ADR-005 · Modelo comercial: suscripción por empresa con límite de usuarios

**Decisión:** la empresa (razón social) es la unidad de suscripción; cada plan define un máximo de usuarios activos.
**Consecuencia de diseño:** el modelo de datos de la fase 1 incluye plan y límite de usuarios por empresa, y el alta de usuarios valida ese límite.
**Aprobada por:** Isaac, 13-dic-2026.

## ADR-006 · Demo en línea sin costo

**Decisión:** al cerrar la fase 1, la demo se publica en Vercel (plan gratuito, dirección `*.vercel.app`) con PostgreSQL en Neon (plan gratuito). Sin compra de dominios ni servicios de pago.
**Aprobada por:** Isaac, 13-dic-2026.

## ADR-007 · Vista previa sin autenticación en la fase 0

**Decisión:** en la fase 0 el inicio de sesión es solo visual: el botón entra al shell sin leer ni guardar lo capturado, y la pantalla lo dice. La fase 1 lo reemplaza por autenticación real.
**Por qué:** permite revisar marca y navegación antes de construir identidad. No se publica nada en la fase 0.

## ADR-008 · Correos transaccionales con plantillas propias

**Decisión:** 13 plantillas propias en `src/modules/email/` (HTML con estilos en línea, compatible con clientes de correo, más versión de texto plano), con datos validados por Zod y escapado automático de todo lo interpolado. Los correos de negocio (factura, cotización, orden de compra, cobranza) muestran a la empresa que envía y su RFC; Vértice firma solo al pie. Vista previa en **Configuración › Plantillas de correo**.
**Envío:** por ahora `sendEmail` solo registra el evento en el log (dominio del destinatario, nunca la dirección completa ni el contenido); no sale nada a internet.
**Pendiente antes de la demo:** elegir proveedor de envío con plan gratuito. Casi todos exigen verificar un dominio propio para enviar a cualquier dirección. Mientras no se compre el dominio, la demo mostrará los correos en la vista previa o en una bandeja de prueba dentro de la app.
**Pedida por:** Isaac, 13-dic-2026.
