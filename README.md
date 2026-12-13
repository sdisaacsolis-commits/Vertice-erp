# Vértice ERP

ERP en la nube para **PyMEs mexicanas de compraventa** (comercializadoras, distribuidoras y tiendas con 1 a 10 sucursales): inventario por almacén, ventas y punto de venta, compras, cuentas por cobrar y pagar, facturación CFDI 4.0 y reportes, con varias empresas y datos separados.

> **Estado:** fase 0 (cimientos y marca) terminada. Siguiente: fase 1 (multiempresa, usuarios y roles). Alcance y plan en [docs/PROPUESTA.md](docs/PROPUESTA.md).

## Arranque local

Requisitos: Node 22+ y PostgreSQL 16 (local o `docker compose up -d db`).

```bash
cp .env.example .env
npm install            # también genera el cliente Prisma
npm run db:deploy      # aplica migraciones
npm run dev            # http://localhost:3000
```

Todo con Docker: `docker compose up --build`.

## Scripts

| Comando                                       | Qué hace                                                        |
| --------------------------------------------- | --------------------------------------------------------------- |
| `npm run dev` / `build` / `start`             | Desarrollo / build de producción / servidor                     |
| `npm run lint` · `typecheck` · `format:check` | Calidad estática                                                |
| `npm run test:unit`                           | Pruebas unitarias (sin BD)                                      |
| `npm run test:integration`                    | Pruebas contra PostgreSQL real (`TEST_DATABASE_URL`, se recrea) |
| `npm run test:e2e`                            | Playwright contra `next start` (requiere `npm run build` antes) |
| `npm run db:migrate` · `db:deploy`            | Crear migración en desarrollo · aplicar migraciones             |

La base de pruebas debe tener `test` en su nombre: el harness borra su esquema en cada corrida.

## Estructura

```
src/
  app/          Rutas: (auth)/login · (app)/… shell · api/health
  components/   brand/ (logotipo) · ui/ (primitivas) · layout/ (menú, barra superior, navegación)
  lib/          db, env, logger con redacción de secretos, errores, cifrado, utilidades
prisma/         Esquema y migraciones
tests/          unit · integration · support
e2e/            Playwright (escritorio y celular)
docs/           Propuesta, decisiones (ADR), marca
```

## Documentación

- [PROPUESTA](docs/PROPUESTA.md): alcance de la v1, tecnología, reutilización de AniMALL OS y plan por fases.
- [DECISIONS](docs/DECISIONS.md): decisiones de arquitectura (ADR).
- [BRAND](docs/BRAND.md): nombre, símbolo, colores y tono.
