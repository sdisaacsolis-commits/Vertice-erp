# Vértice ERP: reglas del repositorio

- Producto propio con marca Vértice. **No copiar código, marca ni pantallas de Bind ni de otro ERP.**
- De AniMALL OS (`sdisaacsolis-commits/animall-erp`) solo se portan los módulos listados en docs/DECISIONS.md (ADR-003), quitando la marca AniMALL y adaptándolos a multiempresa.
- **No comprar dominios ni contratar servicios de pago.** La demo usa planes gratuitos (ADR-006).
- Todo dato de negocio lleva `organizationId` y, desde la fase 1, política RLS; cada módulo nuevo agrega su prueba de fuga entre empresas (ADR-002).
- CFDI solo en modo de prueba del PAC hasta que Isaac autorice lo contrario.
- Antes de subir cambios: `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test:unit`, `npm run test:integration` y, si cambió la interfaz, `npm run build && npm run test:e2e`.
- Textos de la interfaz y documentación en español de México.
