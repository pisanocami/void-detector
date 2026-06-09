---
description: Sprint 3 - Reconciliation Engine (Wedge → Plataforma)
---

# Sprint 3 — Reconciliation Engine

**Objetivo:** Pasar de detectar Voids individuales a reconciliar contradicciones entre fuentes. El Trial Balance como killer feature enterprise.

**KPI norte:** % de decisiones bloqueadas (fail-closed) que el usuario agradeció (NPS sobre el bloqueo).

## Cierra los gaps
G8 (Trial Balance / contradicciones), G9 (Conviction/Coverage + Fail-Closed).

## Entregables

### Multi-source Contradiction Detector
1. Comparar átomos del mismo concepto entre módulos (ej: revenue $62M vs $3M).
2. Detectar tipos de conflicto: order-of-magnitude mismatch, identity conflict, logical impossibility.
3. UI Trial Balance: tabla con concepto, átomos contribuyentes, status (`reconciled | unreconciled | single | abstained`), warrant.

### Fail-Closed Verdicts
4. El sistema **se niega** a dar veredicto si coverage < umbral configurable.
5. Banner "Fail-Closed Trigger" explicando por qué no se decide aún.

### Conviction Score
6. Honest Header: descompone en **Conviction** (net balance), **Trust** (warrant mix verified/inferred/unverified), **Coverage** (present/expected).
7. Conviction Score exportable como métrica única (estilo credit score para decisiones).

## Pasos
1. Modelar `Concept` que agrupa átomos del mismo significado canónico.
2. Implementar motor de reconciliación (reglas de conflicto) como funciones puras testeadas.
3. Construir UI Trial Balance + Honest Header.
4. Implementar lógica Fail-Closed con umbral configurable.
5. Tests sobre cada tipo de contradicción.

## Verificación
- Dos átomos en conflicto producen status `unreconciled` con warrant claro.
- Con coverage bajo umbral, el sistema bloquea el veredicto y lo explica.
- El Conviction Score es reproducible y exportable.
