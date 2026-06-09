---
description: Sprint 2 - Trust Ledger as a Service (Defensibilidad)
---

# Sprint 2 — Trust Ledger as a Service

**Objetivo:** Que el Observation Ledger sea exportable, verificable por terceros y citable. El producto pasa de app a infraestructura.

**KPI norte:** ledgers exportados/compartidos por usuario.

## Cierra los gaps
G7 (Trust Ledger exportable / firmado).

## Entregables

### Audit Trail firmado
1. Cada átomo con `hash` (SHA-256 del contenido) + `timestamp` + `derivationPath`.
2. Endpoint `GET /api/ledger/:runId/export` → JSON firmado + verificable.
3. Verificador independiente: `POST /api/ledger/verify` que recomputa hashes.

### Trust Badge embebible
4. Widget `<VoidScore subject="..." />` embebible vía `<script>` o iframe.
5. Endpoint público `GET /api/badge/:subjectId.svg` → badge dinámico (estilo shields.io).
6. Snippet copy-paste para landing pages / pitch decks.

### API pública del Ledger
7. API key management (rate-limited, read-only).
8. Docs OpenAPI del Ledger.
9. SDK mínimo (TS) para consumir átomos verificados.

## Pasos
1. Agregar hashing + firma a la generación de átomos.
2. Construir endpoints de export/verify con tests de integridad.
3. Implementar el widget Trust Badge (SVG dinámico).
4. Exponer API pública con keys y rate limiting.
5. Generar docs OpenAPI + SDK.

## Verificación
- Un tercero puede exportar un ledger y verificar su integridad sin acceso al sistema.
- El Trust Badge se embebe en una página externa y refleja el score real.
- Las API keys limitan acceso a read-only y respetan rate limits.
