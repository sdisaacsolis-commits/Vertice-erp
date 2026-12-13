# Vértice ERP: propuesta de alcance, tecnología y plan por fases

Estado: **aprobada por Isaac el 13-dic-2026** (ver §7). Fase 0 terminada.

---

## 1. Decisión de producto antes de escribir código

"Un ERP para cualquier industria" no es un mercado: es la forma más rápida de competir contra todos y no ganarle a nadie. Propongo **un cliente ideal (ICP) para la v1** y dejar las demás industrias para después:

- **ICP v1:** PyMEs mexicanas que **compran y revenden producto físico** (comercializadoras, distribuidoras, tiendas con una a diez sucursales). De 5 a 100 empleados. Hoy usan Bind, Contpaqi, Aspel o Excel.
- **Por qué:** es justo el dominio que AniMALL OS ya resolvió (inventario, compras, POS, CFDI). Es el segmento más grande de PyMEs y donde el dolor de "inventario que no cuadra y facturación aparte" es más claro.
- **Fuera de la v1:** manufactura (listas de materiales, órdenes de producción), servicios por proyecto, nómina, contabilidad electrónica para el SAT. Todo eso entra en fases posteriores.

**Diferenciadores que propongo** (sin copiar pantallas ni flujos de nadie):

1. Inventario que se puede explicar: kárdex inmutable, cada unidad trazable y nada se corrige en silencio.
2. CFDI integrado al flujo: la venta, la factura, el pago (REP) y la cobranza son un solo documento vivo.
3. Multiempresa real: un contador o un grupo opera varias razones sociales con un solo usuario.
4. Configuración en minutos: importador de Excel para catálogo, clientes, proveedores y saldos iniciales.

---

## 2. Alcance de la v1 ("demo vendible")

| Módulo                            | Incluye en v1                                                                                                                                                                                                                                                                                                                                       | Queda fuera                                                 |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| **Plataforma / multiempresa**     | Varias empresas (razones sociales) con datos aislados, sucursales y almacenes por empresa, folios por serie, bitácora de auditoría                                                                                                                                                                                                                  | Marca blanca y dominios por cliente                         |
| **Usuarios y roles**              | Inicio de sesión, roles predefinidos (Dueño, Administrador, Ventas, Cajero, Almacén, Compras, Contabilidad, Solo lectura), permisos por empresa y sucursal                                                                                                                                                                                          | SSO, 2FA (entra en la fase 6)                               |
| **Catálogo**                      | Productos, variantes simples, unidades SAT (ClaveProdServ y ClaveUnidad), impuestos (IVA 16/8/0/exento, IEPS), listas de precios, códigos de barras                                                                                                                                                                                                 | Kits y ensambles                                            |
| **Inventario por almacén**        | Kárdex inmutable, existencias por almacén, entradas y salidas, traspasos, ajustes con motivo, conteos cíclicos, costo promedio                                                                                                                                                                                                                      | Lotes y caducidades (fase 6), números de serie              |
| **Ventas**                        | Cotización, pedido, remisión, factura, devolución; descuentos; crédito a clientes con límite                                                                                                                                                                                                                                                        | Comisiones y metas                                          |
| **Punto de venta**                | Caja con apertura y corte, cobro mixto (efectivo, tarjeta, transferencia), ticket, venta a público en general con factura global                                                                                                                                                                                                                    | POS sin conexión (fase 6)                                   |
| **Compras y proveedores**         | Requisición, orden de compra, recepción, factura de proveedor con carga de XML, conciliación de tres vías (OC, recepción y factura)                                                                                                                                                                                                                 | Reabastecimiento automático                                 |
| **Clientes**                      | Ficha fiscal (RFC, régimen, CP, uso de CFDI), contactos, crédito, estado de cuenta                                                                                                                                                                                                                                                                  | CRM y embudo                                                |
| **Facturación CFDI 4.0 (prueba)** | Ingreso, egreso (nota de crédito), complemento de pago (REP), factura global, cancelación con motivo, PDF y XML, envío por correo; **todo en ambiente de pruebas de un PAC**                                                                                                                                                                        | Timbrado productivo, carta porte, comercio exterior, nómina |
| **Cuentas por cobrar**            | Saldos por cliente y antigüedad, aplicación de cobros a una o varias facturas, emisión de REP                                                                                                                                                                                                                                                       | Conciliación bancaria automática                            |
| **Cuentas por pagar**             | Saldos por proveedor y antigüedad, programación y registro de pagos                                                                                                                                                                                                                                                                                 | Layouts bancarios                                           |
| **Reportes**                      | Ventas por periodo, producto, cliente y sucursal; margen bruto; existencias valorizadas; kárdex; CxC y CxP con antigüedad; facturas emitidas y canceladas; exportación a Excel                                                                                                                                                                      | BI avanzado y asistente con IA (fase 6)                     |
| **Correos con marca Vértice**     | 13 plantillas: bienvenida al registrar la empresa, confirmación de correo, invitación de usuario, recuperar contraseña, contraseña cambiada, cuenta bloqueada, límite de usuarios del plan, orden de compra, cotización, recordatorio de pago, factura emitida, factura cancelada y complemento de pago. HTML y texto plano, vista previa en la app | Campañas de marketing, correos masivos                      |

**Datos demo:** dos o tres empresas ficticias de giros distintos (por ejemplo, una ferretería, una distribuidora de abarrotes y una papelería), con RFC de prueba del SAT, para enseñar el producto sin datos reales.

---

## 3. Tecnología

**Recomendación: el mismo stack de AniMALL OS.** Ya está probado por ti, el equipo lo conoce y permite portar módulos sin reescribirlos.

| Capa                         | Elección                                                                             | Por qué                                                                                                                                                                                   |
| ---------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| App web                      | Next.js 16 (App Router) + React 19 + TypeScript                                      | Un solo proyecto para la interfaz y la API; es el mismo stack de AniMALL OS                                                                                                               |
| Estilos                      | Tailwind CSS 4 + componentes propios                                                 | Identidad Vértice propia, sin plantillas de terceros                                                                                                                                      |
| Datos                        | PostgreSQL 16 + Prisma 7                                                             | Transacciones y restricciones fuertes para inventario y facturación                                                                                                                       |
| **Aislamiento multiempresa** | `organizationId` en cada tabla **+ Row Level Security de PostgreSQL**                | Doble barrera: aunque una consulta olvide filtrar, la base de datos no entrega datos de otra empresa. Es la diferencia clave contra AniMALL OS, que opera una sola empresa                |
| Validación                   | Zod 4                                                                                | Reglas fiscales (RFC, CP, régimen) en un solo lugar                                                                                                                                       |
| CFDI                         | Adaptador de PAC intercambiable, con **Facturapi (modo prueba)** como primera opción | API REST simple, llaves de prueba sin costo y manejo de varias razones sociales (cada empresa cliente sube su CSD). Alternativas: SW Sapien y Finkok. El adaptador evita casarnos con uno |
| Trabajos en segundo plano    | Outbox + worker (patrón de AniMALL OS)                                               | Timbrado, correos y cancelaciones con reintentos e idempotencia                                                                                                                           |
| Pruebas                      | Vitest (unitarias e integración contra PostgreSQL real) + Playwright (e2e)           | Incluye una prueba obligatoria de **fuga entre empresas** en cada módulo                                                                                                                  |
| Demo en línea                | Vercel + Neon (PostgreSQL), en una dirección gratuita `*.vercel.app`                 | Sin comprar dominio. **Solo se despliega con tu autorización**                                                                                                                            |

---

## 4. Qué conviene reutilizar de AniMALL OS

AniMALL OS es código tuyo, así que reutilizarlo no tiene problema legal. Recomiendo **portar módulos selectivamente a un repo nuevo**, no hacer fork: un fork arrastra mascotas, marketplaces, la marca AniMALL y supuestos de una sola empresa.

**Portar (adaptando a multiempresa y quitando la marca AniMALL):**

| De AniMALL OS                                                                                      | Para qué en Vértice                                                        |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `src/lib/*` (db, env, logger con redacción de secretos, errors, crypto)                            | Base técnica tal cual                                                      |
| `modules/identity` (sesiones, contraseñas, roles, permisos efectivos)                              | Usuarios y roles; se agrega la empresa activa al contexto                  |
| `modules/audit`, `platform/outbox`, `platform/sequences`, `platform/settings`                      | Bitácora, eventos confiables, folios por serie y configuración por empresa |
| `modules/inventory` (ledger, existencias, traspasos, ajustes, conteos) + triggers de inmutabilidad | El corazón del inventario por almacén                                      |
| `modules/purchasing` (OC, recepción, factura y conciliación de tres vías)                          | Compras y proveedores                                                      |
| `modules/cfdi/parse.ts` y consulta de estatus en el SAT                                            | Carga de XML de proveedores y validación de vigencia                       |
| `catalog/tax.ts`                                                                                   | Cálculo de impuestos                                                       |
| `modules/pos`, partes de `modules/sales` (motor de pedido y devoluciones)                          | Base de POS y ventas, simplificando lo omnicanal                           |
| `platform/importer`                                                                                | Importación desde Excel para dar de alta clientes rápido                   |
| Configuración de Vitest, Playwright, Docker y CI                                                   | Calidad desde el día uno                                                   |

**No portar:** mascotas, grooming, clínica, vacunación y membresías; integraciones (Shopify, Amazon, Mercado Libre y **Bind**); conciliación de marketplaces, liquidaciones y rentabilidad por canal; competencia; RH y nómina; bonos y comisiones; componentes de interfaz con marca AniMALL.

**Lo nuevo que no existe en AniMALL OS:** timbrado de CFDI de **emisión** (AniMALL OS solo recibe XML de proveedores), REP, factura global, aislamiento multiempresa con RLS, selector de empresa, alta de empresa con CSD y la marca Vértice.

---

## 5. Plan por fases

Cada fase termina con algo que se puede ver y probar, y con pruebas en verde.

| Fase                               | Entregable                                                                                                                                                                                 | Criterio de "terminado"                                                                               |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| **0. Cimientos**                   | Repo, stack, CI, marca Vértice (nombre, paleta, logotipo tipográfico), shell de la app                                                                                                     | `lint`, `typecheck` y pruebas en verde; pantalla de inicio de sesión con marca Vértice                |
| **1. Multiempresa e identidad**    | Empresas, sucursales, almacenes, usuarios, roles, selector de empresa, RLS, auditoría, **plantillas de correo** (las de acceso se conectan aquí; las de compras, ventas y CFDI en su fase) | Prueba automática: el usuario de la empresa A no ve nada de la empresa B, ni forzando la URL o la API |
| **2. Catálogo e inventario**       | Productos con claves SAT, precios, kárdex, traspasos, ajustes, conteos, importador de Excel                                                                                                | Las existencias cuadran con el kárdex; no hay movimientos sin documento                               |
| **3. Compras y CxP**               | Proveedores, OC, recepción, carga de XML, conciliación de tres vías, pagos                                                                                                                 | La recepción sube el inventario y la factura genera la cuenta por pagar                               |
| **4. Ventas, POS, clientes y CxC** | Cotización, pedido, remisión, caja con corte, crédito, cobros                                                                                                                              | La venta baja el inventario, el corte de caja cuadra y la CxC tiene antigüedad                        |
| **5. CFDI 4.0 en prueba**          | Timbrado de ingreso, egreso, REP y factura global; cancelación; PDF y correo                                                                                                               | Facturas timbradas en el sandbox del PAC, con XML válido y cancelación probada                        |
| **6. Reportes y demo**             | Tablero, reportes con exportación a Excel, datos demo de tres empresas, recorrido guiado                                                                                                   | Isaac puede dar una demo de 15 minutos de punta a punta                                               |
| **7. (Posterior)**                 | Lotes y caducidades, 2FA, POS sin conexión, contabilidad electrónica SAT, facturación del propio SaaS por suscripción, timbrado productivo                                                 | Según la prioridad comercial                                                                          |

Las fases 1 a 5 dependen unas de otras; la marca (fase 0) y los reportes (fase 6) pueden avanzar en paralelo.

---

## 6. Riesgos y cómo los manejo

1. **Fuga de datos entre empresas.** Es el riesgo número uno de un ERP SaaS. Mitigación: RLS en la base de datos y una prueba de fuga obligatoria por módulo.
2. **Cumplimiento CFDI.** Errores de catálogos SAT o de cálculo de impuestos. Mitigación: validar contra el sandbox del PAC y usar pruebas con casos reales (IVA 0, exento, retenciones, factura global).
3. **Acceso al PAC desde este entorno.** La red de esta sesión no permite el host del PAC. Cuando lleguemos a la fase 5 necesitaré que autorices ese host y captures la llave de prueba por el formulario seguro (nunca en el chat).
4. **Alcance que crece.** "Cualquier industria" empuja a agregar de todo. Mitigación: ICP fijo en la v1 y todo lo demás en la fase 7.
5. **Marca.** Antes de comprar dominios conviene buscar "Vértice" en el IMPI (clase 9 y 42), porque hay otras empresas con ese nombre. Es gratis consultarlo y evita un cambio de marca después.

---

## 7. Decisiones de Isaac (13-dic-2026)

1. **Cliente ideal:** PyMEs de compraventa con 1 a 10 sucursales.
2. **Stack:** el mismo de AniMALL OS, reutilizando módulos en un repo nuevo, sin fork.
3. **PAC de prueba:** Facturapi.
4. **Demo:** se publica en línea al cerrar la fase 1 (Vercel gratis + Neon).
5. **Cobro:** suscripción por empresa, con límite de usuarios por plan.
6. Sin compras de dominios ni servicios de pago.
7. **Plantillas de correo** con la marca Vértice para los eventos del sistema (registro, confirmación de correo, invitación, recuperar contraseña, factura emitida, etc.), construidas en la fase 1.

Registro formal en [DECISIONS.md](DECISIONS.md).
