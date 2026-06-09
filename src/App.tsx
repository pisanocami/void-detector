import { useState } from 'react'
import {
  ShieldCheck,
  AlertTriangle,
  Eye,
  Brain,
  Lightbulb,
  Terminal,
  Sparkles,
  Rocket,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'

/* ─── Types ────────────────────────────────────────────── */
interface SystemCapability {
  id: string
  module: string
  measures: string[]
  inputRequired: string[]
  maturity: 'production' | 'beta' | 'experimental'
  confidenceCeiling: number
}

interface VoidItem {
  concept: string
  type: 'moat' | 'void'
  value: string | null
  isZeroNotMissing: boolean
  note: string
  creativeFixes?: Array<{
    action: string
    usingModule: string
    rationale: string
    estimatedConfidence: number
    effort: 'low' | 'medium' | 'high'
  }>
}

/* ─── Solopreneur GTM Capabilities ────────────────────── */
const SYSTEM_CAPABILITIES: SystemCapability[] = [
  {
    id: 'gtm.founder_sales.v1',
    module: 'gtm.founder_sales.v1',
    measures: ['dm_response_rate', 'call_booking_rate', 'first_deal_velocity'],
    inputRequired: ['LinkedIn/Twitter account', '50 target profiles', '2 hours/day'],
    maturity: 'production',
    confidenceCeiling: 0.90,
  },
  {
    id: 'gtm.content_led.v1',
    module: 'gtm.content_led.v1',
    measures: ['organic_reach', 'saves_per_post', 'inbound_lead_rate'],
    inputRequired: ['Phone + 30 min/day', 'problem-story script', 'consistent posting'],
    maturity: 'production',
    confidenceCeiling: 0.85,
  },
  {
    id: 'gtm.pricing_probe.v1',
    module: 'gtm.pricing_probe.v1',
    measures: ['willingness_to_pay', 'price_anchor_resistance', 'tier_split'],
    inputRequired: ['Landing page builder', 'Stripe/PayPal', 'waitlist copy'],
    maturity: 'production',
    confidenceCeiling: 0.92,
  },
  {
    id: 'gtm.jtbd_discovery.v1',
    module: 'gtm.jtbd_discovery.v1',
    measures: ['pain_severity_score', 'current_workaround_cost', 'switch_trigger_freq'],
    inputRequired: ['Zoom/Calendly', '5 prospects', 'Notion for coding'],
    maturity: 'production',
    confidenceCeiling: 0.88,
  },
  {
    id: 'gtm.concierge_mvp.v1',
    module: 'gtm.concierge_mvp.v1',
    measures: ['retention_after_2wks', 'manual_delivery_time', 'feature_requests'],
    inputRequired: ['Notion/Airtable', '3 early users', '2 weeks'],
    maturity: 'production',
    confidenceCeiling: 0.85,
  },
  {
    id: 'gtm.icp_triage.v1',
    module: 'gtm.icp_triage.v1',
    measures: ['profile_pattern_match', 'title_density', 'company_stage_fit'],
    inputRequired: ['LinkedIn Sales Nav (free trial)', 'Spreadsheet', '2 hours'],
    maturity: 'production',
    confidenceCeiling: 0.82,
  },
  {
    id: 'gtm.community_seed.v1',
    module: 'gtm.community_seed.v1',
    measures: ['active_rate', 'co_creation_signals', 'referral_velocity'],
    inputRequired: ['WhatsApp/Discord free', '10 invites', 'daily presence'],
    maturity: 'beta',
    confidenceCeiling: 0.78,
  },
  {
    id: 'gtm.pmfit_probe.v1',
    module: 'gtm.pmfit_probe.v1',
    measures: ['40_pct_disappointed', 'alternatives_listed', 'word_of_mouth_index'],
    inputRequired: ['Typeform free', '10+ users', '2-week usage window'],
    maturity: 'production',
    confidenceCeiling: 0.88,
  },
  {
    id: 'gtm.activation_probe.v1',
    module: 'gtm.activation_probe.v1',
    measures: ['time_to_second_value', 'onboarding_dropoff', 'aha_moment_rate'],
    inputRequired: ['5 users willing to be watched', 'Screen recording (Loom)', '1 week'],
    maturity: 'experimental',
    confidenceCeiling: 0.70,
  },
]

/* ─── Voids & Moats ──────────────────────────────────── */
const MOCK_VOIDS: VoidItem[] = [
  {
    concept: 'TikTok Organic Reach',
    type: 'moat',
    value: '1.2M impressions',
    isZeroNotMissing: true,
    note: 'Verified via TikTok API partnership.',
  },
  {
    concept: 'Meta Ad Spend (2025 Q4)',
    type: 'void',
    value: null,
    isZeroNotMissing: false,
    note: 'Ad library API does not expose historical spend. Treating as missing, not zero.',
    creativeFixes: [
      {
        action: 'Validate demand with 20 manual LinkedIn/Twitter DM conversations before spending $1 on ads',
        usingModule: 'gtm.founder_sales.v1',
        rationale: 'As a solopreneur, your edge is speed, not budget. Manual outreach proves pain exists and generates first testimonials for free.',
        estimatedConfidence: 0.85,
        effort: 'low',
      },
      {
        action: 'Post 5 organic TikTok/Reels exposing the problem your idea solves; measure saves/shares as intent signal',
        usingModule: 'gtm.content_led.v1',
        rationale: 'Content-led validation costs $0 and builds an audience simultaneously. High saves = product-market fit signal before product exists.',
        estimatedConfidence: 0.70,
        effort: 'low',
      },
    ],
  },
  {
    concept: 'Brand Search Volume',
    type: 'moat',
    value: '0% YoY growth',
    isZeroNotMissing: true,
    note: 'Measured zero via Google Trends API (actual decline).',
  },
  {
    concept: 'Customer LTV',
    type: 'void',
    value: null,
    isZeroNotMissing: false,
    note: 'No first-party data ingestion configured. Not a measured zero.',
    creativeFixes: [
      {
        action: 'Run a paid waitlist with price anchoring ($29/mo vs $99/mo tiers) to measure willingness-to-pay',
        usingModule: 'gtm.pricing_probe.v1',
        rationale: 'Fake-door pricing is the fastest way to know if anyone will pay. As a solo founder, this beats building for 3 months and discovering no one buys.',
        estimatedConfidence: 0.88,
        effort: 'low',
      },
      {
        action: 'Conduct 5 Jobs-to-be-Done interviews via Zoom; code responses in a Notion DB for pattern extraction',
        usingModule: 'gtm.jtbd_discovery.v1',
        rationale: '5 deep interviews beat 500 survey responses. You will hear the exact words prospects use to describe value — copy-paste into landing page headlines.',
        estimatedConfidence: 0.82,
        effort: 'medium',
      },
      {
        action: 'Ship a concierge MVP (manual delivery via Notion/Airtable) to 3 early users for 2 weeks',
        usingModule: 'gtm.concierge_mvp.v1',
        rationale: 'The "Wizard of Oz" approach lets you test retention before writing code. If they do not ask to keep it, you saved months of dev time.',
        estimatedConfidence: 0.90,
        effort: 'medium',
      },
    ],
  },
  {
    concept: 'ICP Definition',
    type: 'void',
    value: null,
    isZeroNotMissing: false,
    note: 'Ideal Customer Profile is based on assumptions, not validated segments.',
    creativeFixes: [
      {
        action: 'Scrape 50 LinkedIn profiles of suspected ICP; code 5 attributes manually in a spreadsheet',
        usingModule: 'gtm.icp_triage.v1',
        rationale: 'Pattern recognition over 50 data points reveals the real buyer faster than any persona workshop. Takes 2 hours, costs $0.',
        estimatedConfidence: 0.75,
        effort: 'low',
      },
      {
        action: 'Launch a micro-community (WhatsApp/Discord, 10 people max) around the problem space',
        usingModule: 'gtm.community_seed.v1',
        rationale: 'A community of 10 engaged prospects is worth more than 1,000 newsletter subscribers. They co-create the product and become your first case studies.',
        estimatedConfidence: 0.80,
        effort: 'medium',
      },
    ],
  },
  {
    concept: 'Product-Market Fit Signal',
    type: 'void',
    value: null,
    isZeroNotMissing: false,
    note: 'No quantitative retention or NPS data. Cannot claim product-market fit.',
    creativeFixes: [
      {
        action: 'Track the "40% very disappointed" metric manually via Typeform after 2 weeks of usage',
        usingModule: 'gtm.pmfit_probe.v1',
        rationale: "Sean Ellis' famous question works at any scale. If >40% say they'd be very disappointed without your product, you have PM-fit signal.",
        estimatedConfidence: 0.85,
        effort: 'low',
      },
      {
        action: 'Measure "time-to-second-value" manually: observe how long until a user gets their second win',
        usingModule: 'gtm.activation_probe.v1',
        rationale: "Second-value timing predicts churn better than NPS. As a solo founder, watch 5 users closely and you'll know if your onboarding works.",
        estimatedConfidence: 0.78,
        effort: 'medium',
      },
    ],
  },
]

/* ─── Component ────────────────────────────────────────── */
export default function App() {
  const [expandedCap, setExpandedCap] = useState(false)

  const moatCount = MOCK_VOIDS.filter(v => v.type === 'moat').length
  const voidCount = MOCK_VOIDS.filter(v => v.type === 'void').length

  return (
    <div className="min-h-screen bg-canvas text-text-primary">
      {/* Header */}
      <div className="border-b border-border-subtle bg-surface">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3">
            <Eye size={24} className="text-brand" />
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight">
                V0 Void Detector
              </h1>
              <p className="text-text-muted text-sm font-mono mt-0.5">
                Solopreneur GTM Intelligence · {moatCount} moats · {voidCount} voids · {SYSTEM_CAPABILITIES.length} capabilities
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">

        {/* System Capabilities Map */}
        <section className="bg-surface border border-border-subtle rounded-xl p-6">
          <button
            onClick={() => setExpandedCap(!expandedCap)}
            className="w-full flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <Brain size={18} className="text-brand" />
              <h2 className="font-display text-lg font-bold tracking-tight">System Capabilities Map</h2>
              <span className="ml-2 font-mono text-[10px] text-text-muted">
                {SYSTEM_CAPABILITIES.length} GTM modules · zero-budget playbook
              </span>
            </div>
            {expandedCap ? <ChevronUp size={18} className="text-text-muted" /> : <ChevronDown size={18} className="text-text-muted" />}
          </button>

          {expandedCap && (
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
              {SYSTEM_CAPABILITIES.map((cap) => (
                <div key={cap.id} className="border border-border-subtle rounded-lg p-3 bg-surface-light">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] text-brand font-bold truncate">{cap.module}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wide ${
                      cap.maturity === 'production' ? 'bg-success/10 text-success' :
                      cap.maturity === 'beta' ? 'bg-warning/10 text-warning' :
                      'bg-info/10 text-info'
                    }`}>
                      {cap.maturity}
                    </span>
                  </div>
                  <div className="text-[10px] text-text-muted font-mono mb-1">
                    Ceiling: {(cap.confidenceCeiling * 100).toFixed(0)}%
                  </div>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {cap.measures.slice(0, 2).map((m) => (
                      <span key={m} className="px-1.5 py-0.5 rounded bg-surface-elevated text-[9px] font-mono text-text-secondary">
                        {m}
                      </span>
                    ))}
                    {cap.measures.length > 2 && (
                      <span className="px-1.5 py-0.5 rounded bg-surface-elevated text-[9px] font-mono text-text-muted">
                        +{cap.measures.length - 2}
                      </span>
                    )}
                  </div>
                  <div className="text-[9px] text-text-muted font-mono">
                    Needs: {cap.inputRequired.join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Moats & Voids */}
        <section>
          <div className="flex items-center gap-2 mb-5">
            <AlertTriangle size={18} className="text-warning" />
            <h2 className="font-display text-lg font-bold tracking-tight">Moats & Voids</h2>
            <span className="ml-auto font-mono text-xs text-text-muted">
              Distinguishes established facts from missing data
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MOCK_VOIDS.map((v, i) => (
              <div
                key={i}
                className={`border rounded-xl overflow-hidden ${
                  v.type === 'moat'
                    ? 'border-success/30 bg-success/5'
                    : 'border-warning/30 bg-warning/5'
                }`}
              >
                {/* Card Header */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs text-text-muted uppercase tracking-wider">
                      {v.concept}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wide ${
                      v.type === 'moat' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                    }`}>
                      {v.type}
                    </span>
                  </div>

                  <div className="text-lg font-display font-bold text-text-primary mb-1">
                    {v.value === null ? (
                      <span className="text-text-muted italic font-mono text-sm">Not Detected</span>
                    ) : (
                      v.value
                    )}
                  </div>

                  {v.value !== null && (
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className={`w-2 h-2 rounded-full ${v.isZeroNotMissing ? 'bg-success' : 'bg-warning'}`} />
                      <span className="font-mono text-[10px] text-text-muted uppercase">
                        {v.isZeroNotMissing ? 'Measured Zero' : 'Zero-as-Missing (Potential Bug)'}
                      </span>
                    </div>
                  )}

                  <div className="text-xs text-text-secondary font-mono mt-2">
                    {v.note}
                  </div>
                </div>

                {/* Creative Fixes (only for voids) */}
                {v.type === 'void' && v.creativeFixes && v.creativeFixes.length > 0 && (
                  <div className="border-t border-warning/20 px-4 py-4 bg-warning/5">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles size={14} className="text-warning" />
                      <span className="font-mono text-[10px] text-warning uppercase tracking-wider font-bold">
                        Creative Fix Suggestions
                      </span>
                      <span className="ml-auto font-mono text-[10px] text-text-muted">
                        {v.creativeFixes.length} paths available
                      </span>
                    </div>
                    <div className="space-y-3">
                      {v.creativeFixes.map((fix, fi) => (
                        <div key={fi} className="border border-border-subtle rounded-lg p-3 bg-surface">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <Lightbulb size={12} className="text-brand shrink-0" />
                                <span className="text-sm text-text-primary font-medium">{fix.action}</span>
                              </div>
                              <div className="flex items-center gap-2 text-[10px] text-text-muted font-mono mb-1.5">
                                <Terminal size={10} />
                                via <span className="text-brand">{fix.usingModule}</span>
                                <span className="px-1.5 py-0.5 rounded text-[9px] font-mono uppercase tracking-wide bg-surface-elevated">
                                  {fix.effort} effort
                                </span>
                              </div>
                              <div className="text-xs text-text-secondary leading-relaxed">
                                {fix.rationale}
                              </div>
                              <button className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-md bg-brand/10 text-brand hover:bg-brand/20 transition-colors">
                                <Rocket size={10} />
                                Build GTM Plan
                              </button>
                            </div>
                            <div className="shrink-0 text-right">
                              <div className="font-mono text-xs text-text-primary font-bold">
                                {(fix.estimatedConfidence * 100).toFixed(0)}%
                              </div>
                              <div className="font-mono text-[9px] text-text-muted">est. confidence</div>
                              <div className="mt-1 w-16 h-1.5 bg-surface-light rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-brand rounded-full"
                                  style={{ width: `${fix.estimatedConfidence * 100}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* For moats */}
                {v.type === 'moat' && (
                  <div className="border-t border-success/20 px-4 py-3 bg-success/5">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-success">
                      <ShieldCheck size={12} />
                      Verified by production module · No action required
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <div className="text-center pb-8">
          <p className="text-text-muted text-xs font-mono">
            Deterministic Trust Architecture · Every void has a path to become a moat · Built for solopreneurs
          </p>
        </div>
      </div>
    </div>
  )
}
