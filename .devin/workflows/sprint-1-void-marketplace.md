---
description: Sprint 1 - Void Marketplace (Void → Revenue Loop)
---

# Sprint 1 — Void Marketplace

**Objetivo:** Cerrar el bucle de que un Void detectado genere ingreso medible. Convierte el botón placeholder "Build GTM Plan" en un flujo de monetización real.

**KPI norte:** primer dólar atribuido a un Void cerrado.

## Cierra los gaps
G1 (backend), G3 (botón sin destino), G4 (persistencia), G5 (auth), G6 (pagos).

## Entregables

### Frontend
1. Convertir cada `creativeFix` en una tarjeta accionable con **precio visible**.
2. Modal/página de detalle del fix al hacer click en "Build GTM Plan" (reemplaza el placeholder actual).
3. Componente **"Cost of Not Knowing"**: por cada Void, mostrar riesgo monetario estimado de ignorarlo.
4. Estado de Void: `open → in_progress → resolved` (resolved = se volvió Moat).

### Backend (nuevo en el repo)
5. API mínima (Node/Express o serverless) con endpoints:
   - `POST /api/voids/:id/quote` → calcula precio.
   - `POST /api/voids/:id/purchase` → inicia checkout.
   - `GET /api/voids` / `GET /api/moats` → persistencia.
6. **Confidence Delta Pricing**: `precio = (confidenceCeiling - confidenceActual) × valueAtRisk`.
7. Integración de pagos (Stripe Checkout, modo test).
8. Persistencia (SQLite/Postgres) para voids, moats y compras.
9. Auth básica (JWT o magic link).

## Pasos
1. Definir esquema de datos (void, moat, fix, purchase) y migración inicial.
2. Levantar backend Express con los endpoints y persistencia.
3. Implementar Confidence Delta Pricing como función pura testeada.
4. Conectar Stripe Checkout (test keys, NO hardcodear — usar env).
5. Refactor `App.tsx`: extraer componentes, conectar a la API, agregar modal de fix.
6. Agregar "Cost of Not Knowing" por Void.
7. Tests: pricing engine + flujo de compra (mock Stripe).

## Verificación
- Un usuario puede ver un Void, ver su precio, comprar (test mode) y verlo pasar a `resolved`.
- El precio responde a la fórmula de Confidence Delta.
- Nada hardcodeado de secretos; todo en `.env`.
