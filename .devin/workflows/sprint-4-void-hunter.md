---
description: Sprint 4 - Autonomous Void Hunter (Moat de IA + Retención)
---

# Sprint 4 — Autonomous Void Hunter

**Objetivo:** El sistema detecta Voids solo, 24/7, antes de que el usuario pregunte. Crea recurrencia natural y justifica la suscripción.

**KPI norte:** Voids detectados proactivamente / sesión iniciada por el usuario (mayor = más sticky).

## Cierra los gaps
G2 (ingestión real de datos), G10 (monitoreo always-on + Void Decay).

## Entregables

### Always-on monitoring
1. Agentes/jobs que re-escanean fuentes en cron y disparan Voids nuevos.
2. Pipeline de ingestión real (reemplaza datos mock): conectores a fuentes.
3. Sistema de notificaciones (email/in-app) cuando aparece un Void nuevo.

### Void Decay
4. Los Voids/Moats "envejecen": un Moat verificado hace N meses se degrada a Void.
5. `decayPolicy` configurable por tipo de dato (TTL de confianza).
6. UI: indicador de frescura/edad del dato.

### Personalized GTM playbooks
7. El motor aprende qué `creativeFixes` funcionan para el perfil del usuario.
8. Priorización de fixes basada en historial de resoluciones.

## Pasos
1. Construir scheduler (cron/queue) para re-escaneos.
2. Implementar conectores de ingestión real (al menos 1-2 fuentes).
3. Sistema de notificaciones.
4. Implementar Void Decay con TTL por tipo.
5. Motor de personalización de playbooks (heurístico → ML opcional).
6. Tests de decay y de disparo de Voids.

## Verificación
- Un re-escaneo programado detecta y notifica un Void nuevo sin intervención.
- Un Moat antiguo se degrada a Void según su decayPolicy.
- Los fixes se reordenan según lo que funcionó antes para el usuario.
