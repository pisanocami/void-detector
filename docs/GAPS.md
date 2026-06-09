# Gaps — El "Void" del propio producto

> Aplicando nuestra propia medicina: ¿qué NO sabemos / qué NO existe en el producto hoy? Cada gap es un Void con su path para volverse Moat (sprint que lo cierra).

## Gaps actuales

| # | Gap (Void) | Tipo | Cierra en |
|---|-----------|------|-----------|
| G1 | Sin backend / API — todo vive en frontend estático | Infra | Sprint 1 |
| G2 | Datos hardcoded — no hay ingestión real de fuentes | Datos | Sprint 4 |
| G3 | Botón "Build GTM Plan" sin destino ni handler | UX | Sprint 1 |
| G4 | Sin persistencia — nada se guarda entre sesiones | Infra | Sprint 1 |
| G5 | Sin auth / multi-usuario | Infra | Sprint 1 |
| G6 | Sin pagos — no se puede monetizar un Void | Negocio | Sprint 1 |
| G7 | Sin Trust Ledger exportable / firmado | Defensibilidad | Sprint 2 |
| G8 | Sin detección de contradicciones (Trial Balance) | Motor | Sprint 3 |
| G9 | Sin Conviction/Coverage score ni Fail-Closed | Motor | Sprint 3 |
| G10 | Sin monitoreo always-on ni Void Decay | Retención | Sprint 4 |
| G11 | Sin benchmark / efecto red entre usuarios | Escala | Sprint 5 |
| G12 | Sin tests (unit/e2e) | Calidad | Transversal |

## Riesgos / honestidad

- **Datos mock pueden engañar**: la demo se ve "completa" pero ningún número es real. Riesgo de sobre-prometer en pitch.
- **Confidence Ceilings inventados**: los `confidenceCeiling` de los 9 módulos son supuestos, no calibrados con datos reales.
- **El bug Zero-as-Missing está representado en UI pero no validado** contra una fuente real.

## Definición de "Moat" para el producto

El producto deja de ser demo y se vuelve defensible cuando:
1. Un Void real detectado de datos reales (no mock). → cierra G2
2. Un usuario paga por cerrar un Void. → cierra G6
3. El Ledger es exportable y verificable por un tercero. → cierra G7

Esos 3 hitos = transición de prototipo a producto con moat.
