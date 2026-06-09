# Architecture — Deterministic Trust

> Principios de la **Deterministic Trust Architecture** aplicados al V0 Void Detector. Origen conceptual: `module-lab/docs/DETERMINISTIC_TRUST_ARCHITECTURE.md`.

## La tesis

En un mundo de respuestas generadas por IA (slop probabilístico), el moat defensible es la **honestidad auditable**: cada afirmación traza a un dato irreducible, y lo que NO se sabe se declara explícitamente en vez de inventarse.

> **El Void es el SKU.** Detectas un hueco de información → ofreces el módulo que lo cierra → cobras por el salto de certeza.

## Primitivas

### Atom
Unidad irreducible de dato con metadata: identidad del sujeto, módulo fuente, status (`verified | inferred | unverified`), confianza, derivation path, run ID, plausibility bounds. Todo claim del sistema descompone en átomos.

### Moat
Dato **establecido y verificado** por un módulo de producción. No requiere acción. Es un activo defensible (ej: "TikTok Organic Reach = 1.2M, verificado vía API").

### Void
**Ausencia de dato**. No es un cero, es un hueco. Cada Void lleva `creativeFixes`: caminos accionables para convertirlo en Moat, rankeados por confianza estimada y effort.

### Zero-as-Missing (el bug que se evita)
Distinción crítica: un valor `0` puede significar dos cosas opuestas:
- **Measured Zero** → realmente medimos cero (ej: 0% YoY growth = declive real).
- **Zero-as-Missing** → no hay dato y se reporta como `0` por error (bug peligroso que infla falsamente la confianza).

El campo `isZeroNotMissing` marca esta diferencia de forma explícita en la UI.

## Componentes de la arquitectura completa (Module Lab)

Este repo implementa **solo el V0 Void Detector**. El blueprint completo incluye:

| Componente | Rol | En este repo |
|------------|-----|--------------|
| Observation Ledger | Repositorio de átomos | ❌ (vive en module-lab) |
| **V0 Void Detector** | Moats vs Voids + creative fixes | ✅ |
| Trial Balance | Reconcilia contradicciones entre módulos | ❌ (Sprint 3) |
| Honest Header | Conviction + Trust + Coverage | ❌ (Sprint 3) |
| Membrane Strategy | Complejidad interna vs claridad externa | ❌ |

## Flujo de valor (objetivo)

```
Escaneo de fuentes
   → genera Átomos (verified/inferred/unverified)
   → V0 Void Detector clasifica: Moat (verificado) | Void (faltante)
   → cada Void propone creativeFixes (con módulo, confianza, effort)
   → [Sprint 1] cada fix tiene precio → ejecutar = convertir Void en Moat
   → [Sprint 3] Trial Balance bloquea veredictos si hay contradicción
```

## Por qué importa para el solopreneur

El sistema no dice "tu negocio vale X" (caja negra). Dice: "esto lo sé y lo verifiqué (moats), esto NO lo sé (voids), y aquí está el plan de $0 para cerrarlo". La honestidad sobre la ignorancia ES el producto.
