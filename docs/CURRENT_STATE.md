# Current State — V0 Void Detector

> Baseline auditable del repo `void-detector` al 2026-06-09. Refleja 1:1 lo que existe en código. **Todo es estático/mock — no hay backend, persistencia ni API.**

## 1. Estructura del repo

```
void-detector/
├── .gitignore
├── README.md
├── index.html              # Entry HTML, carga fuentes Inter + JetBrains Mono
├── package.json            # Deps y scripts
├── package-lock.json
├── postcss.config.js       # Tailwind + autoprefixer
├── tailwind.config.js      # Theme custom (canvas, surface, brand, etc.)
├── tsconfig.json           # TS strict, bundler resolution
├── vite.config.ts          # Plugin React
├── docs/                   # (esta documentación)
└── src/
    ├── main.tsx            # ReactDOM.createRoot → <App/>
    ├── index.css           # @tailwind directives + body dark
    └── App.tsx             # TODA la lógica y UI (componente único)
```

## 2. Stack y dependencias

| Tipo | Paquete | Versión |
|------|---------|---------|
| Runtime | `react` / `react-dom` | ^19.1.0 |
| Iconos | `lucide-react` | ^0.460.0 |
| Build | `vite` | ^6.3.5 |
| Plugin | `@vitejs/plugin-react` | ^4.4.1 |
| Estilos | `tailwindcss` | ^3.4.17 |
| | `postcss` / `autoprefixer` | ^8.5.3 / ^10.4.21 |
| Tipos | `typescript` | ^5.8.3 |

**Scripts:** `dev` (vite), `build` (tsc && vite build), `preview`.
**Dev server:** http://localhost:5173

## 3. Modelo de datos (interfaces en `src/App.tsx`)

### `SystemCapability`
```ts
interface SystemCapability {
  id: string
  module: string
  measures: string[]
  inputRequired: string[]
  maturity: 'production' | 'beta' | 'experimental'
  confidenceCeiling: number   // 0..1
}
```

### `VoidItem`
```ts
interface VoidItem {
  concept: string
  type: 'moat' | 'void'
  value: string | null
  isZeroNotMissing: boolean   // distingue "cero medido" de "falta el dato"
  note: string
  creativeFixes?: Array<{
    action: string
    usingModule: string        // referencia a un SystemCapability.id
    rationale: string          // justificación con contexto de venta solopreneur
    estimatedConfidence: number // 0..1
    effort: 'low' | 'medium' | 'high'
  }>
}
```

## 4. Catálogo de módulos GTM (`SYSTEM_CAPABILITIES`, 9 módulos)

| Módulo | Maturity | Ceiling | Measures (primeras) | Inputs |
|--------|----------|---------|---------------------|--------|
| `gtm.founder_sales.v1` | production | 90% | dm_response_rate, call_booking_rate | LinkedIn/Twitter, 50 perfiles, 2h/día |
| `gtm.content_led.v1` | production | 85% | organic_reach, saves_per_post | Teléfono + 30 min/día |
| `gtm.pricing_probe.v1` | production | 92% | willingness_to_pay, tier_split | Landing + Stripe/PayPal |
| `gtm.jtbd_discovery.v1` | production | 88% | pain_severity_score | Zoom/Calendly, 5 prospects |
| `gtm.concierge_mvp.v1` | production | 85% | retention_after_2wks | Notion/Airtable, 3 users, 2 semanas |
| `gtm.icp_triage.v1` | production | 82% | profile_pattern_match | LinkedIn Sales Nav, spreadsheet |
| `gtm.community_seed.v1` | beta | 78% | active_rate, co_creation_signals | WhatsApp/Discord, 10 invites |
| `gtm.pmfit_probe.v1` | production | 88% | 40_pct_disappointed | Typeform, 10+ users |
| `gtm.activation_probe.v1` | experimental | 70% | time_to_second_value | 5 users, Loom, 1 semana |

## 5. Datos mock (`MOCK_VOIDS`: 2 moats + 4 voids)

**Moats (datos verificados, sin acción):**
- `TikTok Organic Reach` = 1.2M impressions (verified vía TikTok API)
- `Brand Search Volume` = 0% YoY growth (cero medido, no faltante)

**Voids (datos faltantes, con creative fixes):**
- `Meta Ad Spend (2025 Q4)` → 2 fixes (founder_sales, content_led)
- `Customer LTV` → 3 fixes (pricing_probe, jtbd_discovery, concierge_mvp)
- `ICP Definition` → 2 fixes (icp_triage, community_seed)
- `Product-Market Fit Signal` → 2 fixes (pmfit_probe, activation_probe)

## 6. Features UI vivas hoy

- **Header**: título + contador dinámico (moats / voids / capabilities).
- **System Capabilities Map**: sección colapsable (`useState expandedCap`), grid de 9 tarjetas con badge de maturity (color por estado), ceiling %, measures y inputs.
- **Moats & Voids grid**: tarjetas con borde verde (moat) o ámbar (void); muestra valor o "Not Detected".
- **Indicador Zero-as-Missing**: punto verde ("Measured Zero") vs ámbar ("Zero-as-Missing (Potential Bug)").
- **Creative Fix Suggestions**: por cada void, lista de fixes con acción, módulo usado, effort, rationale, barra de confianza estimada y botón **"Build GTM Plan"**.
- **Moat footer**: "Verified by production module · No action required".

## 7. Honestidad: mock vs funcional

| Elemento | Estado |
|----------|--------|
| UI / render | ✅ Funcional |
| Datos (capabilities, voids) | ⚠️ Hardcoded en `App.tsx` |
| Botón "Build GTM Plan" | ❌ Sin handler / sin destino |
| Persistencia | ❌ No existe |
| Backend / API | ❌ No existe |
| Auth | ❌ No existe |
| Pagos | ❌ No existe |
| Monitoreo / ingestión real | ❌ No existe |

Ver `GAPS.md` para el detalle de lo que falta.
