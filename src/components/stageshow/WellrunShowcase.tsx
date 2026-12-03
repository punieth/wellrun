import { useState } from 'react'
import { Bell, Cpu, LayoutDashboard, RotateCcw, Store } from 'lucide-react'
import {
  Avatar,
  Badge,
  Bar,
  Check,
  Icon,
  LockScreen,
  Notification,
  Phone,
  Spinner,
  Stage,
  States,
  Stream,
  Text,
  WALLPAPER,
  Window,
  type Act,
} from './kit'
import './wellrun-showcase.css'

/* ---------------- Tab 1: AI Agents ---------------- */

const AI_REPLY =
  'Hi Rajesh — 20 units are in stock for Thursday delivery. Total comes to ₹68,000 incl. GST. Confirm to dispatch?'
const AI_WORDS = AI_REPLY.split(' ').length

type AgentS = {
  step: number
  words: number
}

const AGENT_START: AgentS = { step: 0, words: 0 }
const AGENT_POSTER: AgentS = { step: 4, words: AI_WORDS }

async function agentScript(a: Act<AgentS>) {
  await a.wait(450)
  await a.set({ step: 1 })
  await a.wait(550)
  await a.set({ step: 2 })
  await a.wait(500)
  await a.set({ step: 3 })
  for (let w = 2; w <= AI_WORDS; w += 2) {
    await a.set({ words: w })
    await a.wait(55)
  }
  await a.set({ words: AI_WORDS })
  await a.wait(300)
  await a.set({ step: 4 })
}

function AiAgentStage() {
  return (
    <Stage<AgentS>
      width={720}
      height={440}
      compact={{ below: 560, width: 358, height: 430 }}
      initial={AGENT_START}
      poster={AGENT_POSTER}
      play="once"
      script={agentScript}
      className="ws-agent"
    >
      {(s, _rect, layout) => {
        const compact = layout === 'compact'
        return (
          <>
            <div className="ws-wash" />
            <Window url="ops.wellrun.in/ai-agent" className="ws-agent-window">
              <div className="ws-scene">
                {!compact && (
                  <aside className="ws-side">
                    <div className="ws-shop">
                      <Store size={14} strokeWidth={2} className="ws-shop-icon" aria-hidden />
                      <span className="ws-strong">CoolingTech</span>
                    </div>
                    {[54, 62, 46, 56].map((w, i) => (
                      <div key={i} className="ws-nav" data-on={i === 0 || undefined}>
                        <Bar w={10} h={10} r={3} tone={i === 0 ? 4 : 3} />
                        <Bar w={w} h={5} tone={i === 0 ? 4 : 2} />
                      </div>
                    ))}
                  </aside>
                )}

                <main className="ws-agent-main">
                  <div className="ws-head">
                    <span className="ws-title">AI Intake Agent</span>
                    <Badge tone={s.step >= 4 ? 'success' : 'accent'}>
                      {s.step >= 4 ? 'Sent · 4.2s' : 'Running'}
                    </Badge>
                  </div>

                  {compact && (
                    <div className="ws-agent-compact-msg">
                      <span className="ws-strong">Rajesh Kumar:</span>{' '}
                      <span>“Need 20 units of 1.5T copper coils by Thursday — best price?”</span>
                    </div>
                  )}

                  <div className="ws-checks">
                    <div className="ws-check-row" data-on={s.step >= 1 || undefined}>
                      <Check on={s.step >= 1} pending={s.step === 0} size={15} />
                      <Text className="ws-check-label">Warehouse DB</Text>
                      <span className="ws-check-val">34 in stock · Bay B</span>
                    </div>
                    <div className="ws-check-row" data-on={s.step >= 2 || undefined}>
                      <Check on={s.step >= 2} pending={s.step === 1} size={15} />
                      <Text className="ws-check-label">Pricing rules</Text>
                      <span className="ws-check-val">₹3,400/unit · ₹68,000</span>
                    </div>
                  </div>

                  <div className="ws-reply-box" data-on={s.step >= 3 || undefined}>
                    <div className="ws-reply-head">
                      <Text className="ws-reply-tag">Drafted reply</Text>
                      <span className="ws-reply-meta">Lead #1042</span>
                    </div>
                    <p className="ws-reply-text">
                      <Stream text={AI_REPLY} count={s.words} />
                    </p>
                  </div>

                  <div className="ws-agent-foot" data-done={s.step >= 4 || undefined}>
                    <Text className="ws-agent-foot-text">
                      {s.step >= 4
                        ? 'Lead #1042 created · Quote sent in 4.2s'
                        : 'Preparing quote from live inventory…'}
                    </Text>
                  </div>
                </main>
              </div>
            </Window>

            {!compact && (
              <section className="ws-enquiry-card">
                <div className="ws-enquiry-head">
                  <Avatar name="Rajesh Kumar" size={24} />
                  <div className="ws-enquiry-who">
                    <Text className="ws-card-name">Rajesh Kumar</Text>
                    <span className="ws-muted">CoolingTech · 11:14 AM</span>
                  </div>
                </div>
                <p className="ws-enquiry-msg">
                  “Need 20 units of 1.5T copper coils by Thursday — best price?”
                </p>
                <div className="ws-enquiry-foot">
                  <Badge tone={s.step >= 4 ? 'success' : 'neutral'}>
                    {s.step >= 4 ? 'Quote delivered' : 'Incoming enquiry'}
                  </Badge>
                </div>
              </section>
            )}
          </>
        )
      }}
    </Stage>
  )
}

/* ---------------- Tab 2: Custom Dashboards (with real Cursor) ---------------- */

type DashState = 'idle' | 'sending' | 'sent'
type DashS = { state: DashState }

const DASH_START: DashS = { state: 'idle' }
const DASH_POSTER: DashS = { state: 'sent' }

async function dashScript(a: Act<DashS>) {
  await a.wait(600)
  await a.click({ at: 'remind-btn', x: 0.84, y: 0.58 })
  await a.set({ state: 'sending' })
  await a.wait(650)
  await a.set({ state: 'sent' })
  await a.move({ x: 520, y: 396 })
}

const INVOICES = [
  { client: 'Apex Electricals', amount: '₹18,200', due: 'Overdue · 9d' },
  { client: 'Metro HVAC', amount: '₹12,600', due: 'Overdue · 7d' },
  { client: 'Surya Traders', amount: '₹7,600', due: 'Overdue · 5d' },
] as const

function CustomDashboardStage() {
  return (
    <Stage<DashS>
      width={720}
      height={440}
      compact={{ below: 560, width: 358, height: 392 }}
      initial={DASH_START}
      poster={DASH_POSTER}
      play="once"
      cursor={{ at: { wide: { x: 470, y: 270 }, compact: { x: 240, y: 245 } }, style: 'real' }}
      script={dashScript}
      className="ws-dash"
    >
      {(s, _rect, layout) => {
        const compact = layout === 'compact'
        return (
          <>
            <div className="ws-wash" />
            <Window url="ops.wellrun.in/dashboard" className="ws-dash-window">
              <div className="ws-scene">
                {!compact && (
                  <aside className="ws-side">
                    <div className="ws-shop">
                      <Store size={14} strokeWidth={2} className="ws-shop-icon" aria-hidden />
                      <span className="ws-strong">CoolingTech</span>
                    </div>
                    {[52, 60, 44, 54].map((w, i) => (
                      <div key={i} className="ws-nav" data-on={i === 1 || undefined}>
                        <Bar w={10} h={10} r={3} tone={i === 1 ? 4 : 3} />
                        <Bar w={w} h={5} tone={i === 1 ? 4 : 2} />
                      </div>
                    ))}
                  </aside>
                )}

                <main className="ws-dash-main">
                  <div className="ws-head">
                    <span className="ws-title">Owner overview</span>
                    <Badge tone="neutral">Live</Badge>
                  </div>

                  <div className="ws-dash-kpis">
                    <div className="ws-kpi">
                      <span className="ws-muted">Today&apos;s revenue</span>
                      <span className="ws-kpi-val">₹1,42,800</span>
                    </div>
                    <div className="ws-kpi">
                      <span className="ws-muted">Overdue dues</span>
                      <div className="ws-kpi-row">
                        <span className="ws-kpi-val">₹38,400</span>
                        <span className="ws-kpi-note" data-sent={s.state === 'sent' || undefined}>
                          {s.state === 'sent' ? '4 reminded' : '4 pending'}
                        </span>
                      </div>
                    </div>
                    {!compact && (
                      <div className="ws-kpi">
                        <span className="ws-muted">Low stock</span>
                        <span className="ws-kpi-val">2 SKUs</span>
                      </div>
                    )}
                  </div>

                  <div className="ws-action-bar">
                    <Text className="ws-action-title">Overdue invoices</Text>
                    <div
                      className="ws-dash-btn"
                      data-target="remind-btn"
                      data-cursor="pointer"
                      data-state={s.state}
                    >
                      <States
                        value={s.state}
                        states={{
                          idle: 'Send 4 reminders',
                          sending: <Spinner size={13} />,
                          sent: (
                            <span className="ws-done">
                              <Icon name="check" size={14} /> 4 reminders sent
                            </span>
                          ),
                        }}
                      />
                    </div>
                  </div>

                  <div className="ws-inv-list">
                    {INVOICES.map((inv) => (
                      <div key={inv.client} className="ws-inv-row">
                        <Avatar name={inv.client} size={22} />
                        <Text className="ws-row-name">{inv.client}</Text>
                        <span className="ws-inv-amt">{inv.amount}</span>
                        <span className="ws-inv-status">
                          <States
                            value={s.state === 'sent' ? 'sent' : 'due'}
                            align="end"
                            states={{
                              due: <Badge tone="warning">{inv.due}</Badge>,
                              sent: (
                                <Badge tone="success" icon={<Icon name="check" size={12} />}>
                                  Reminded
                                </Badge>
                              ),
                            }}
                          />
                        </span>
                      </div>
                    ))}
                  </div>
                </main>
              </div>
            </Window>
          </>
        )
      }}
    </Stage>
  )
}

/* ---------------- Tab 3: Automated Workflows (Device Pair) ---------------- */

type BriefS = { step: number }
const BRIEF_START: BriefS = { step: 0 }
const BRIEF_POSTER: BriefS = { step: 2 }

async function briefScript(a: Act<BriefS>) {
  await a.wait(600)
  await a.set({ step: 1 })
  await a.wait(700)
  await a.set({ step: 2 })
}

const BRIEF_ROWS = [
  { name: 72, val: 42 },
  { name: 58, val: 38 },
  { name: 80, val: 44 },
  { name: 64, val: 36 },
]

function OwnerBriefStage() {
  return (
    <Stage<BriefS>
      width={720}
      height={440}
      compact={{ below: 560, width: 358, height: 372 }}
      initial={BRIEF_START}
      poster={BRIEF_POSTER}
      play="once"
      script={briefScript}
      className="ws-brief"
    >
      {(s, _rect, layout) => {
        const compact = layout === 'compact'
        return (
          <>
            <div className="ws-wash" />
            <Window url="ops.wellrun.in/daily-brief" className="ws-brief-window">
              <div className="ws-brief-body">
                {!compact && (
                  <aside className="ws-side">
                    <div className="ws-shop">
                      <Store size={14} strokeWidth={2} className="ws-shop-icon" aria-hidden />
                      <span className="ws-strong">CoolingTech</span>
                    </div>
                    {[48, 62, 42, 56].map((w, i) => (
                      <div key={i} className="ws-nav" data-on={i === 2 || undefined}>
                        <Bar w={10} h={10} r={3} tone={i === 2 ? 4 : 3} />
                        <Bar w={w} h={5} tone={i === 2 ? 4 : 2} />
                      </div>
                    ))}
                  </aside>
                )}

                <main className="ws-brief-main">
                  <div className="ws-head">
                    <span className="ws-title">End-of-day summary</span>
                    <Badge tone={s.step >= 1 ? 'success' : 'neutral'}>
                      {s.step >= 1 ? '7:00 PM' : 'Drafting'}
                    </Badge>
                  </div>

                  <div className="ws-brief-cards">
                    <div className="ws-brief-stat">
                      <span className="ws-muted">Billed today</span>
                      <span className="ws-kpi-val">₹1.42L</span>
                    </div>
                    <div className="ws-brief-stat">
                      <span className="ws-muted">Dues reminded</span>
                      <span className="ws-kpi-val">4</span>
                    </div>
                  </div>

                  <div className="ws-brief-list">
                    {BRIEF_ROWS.map((r, i) => (
                      <div key={i} className="ws-row ws-row--old">
                        <Bar w={18} h={18} r={5} tone={2} />
                        <Bar w={r.name} h={5} tone={3} />
                        <Bar w={r.val} h={5} tone={2} style={{ marginLeft: 'auto' }} />
                      </div>
                    ))}
                  </div>
                </main>
              </div>
            </Window>

            <div className="ws-phone-pos" data-step={s.step}>
              <Phone
                width={compact ? 216 : 238}
                frame="pro"
                dark
                wallpaper={WALLPAPER}
                className="ws-phone"
              >
                <LockScreen
                  size="satellite"
                  stack="top"
                  time={s.step >= 1 ? '7:00' : '6:59'}
                  date="Tuesday, Nov 24"
                >
                  <div className="ws-notif-slot" data-on={s.step >= 2 || undefined}>
                    <Notification
                      icon={<Icon name="bolt" filled size={18} />}
                      title="wellrun · Daily Brief"
                      body="₹1.42L billed today · 4 dues reminded · 2 low-stock alerts."
                      time="now"
                    />
                  </div>
                </LockScreen>
              </Phone>
            </div>
          </>
        )
      }}
    </Stage>
  )
}

/* ---------------- Host Showcase with Switcher + Replay ---------------- */

const SCENARIOS = [
  {
    id: 'agents',
    label: 'AI Agents',
    Icon: Cpu,
    caption: 'AI intake agent checks live stock, calculates pricing, and drafts a ready reply',
  },
  {
    id: 'dashboards',
    label: 'Custom Dashboards',
    Icon: LayoutDashboard,
    caption: 'Live owner dashboard with one-click actions across revenue, dues, and stock',
  },
  {
    id: 'workflows',
    label: 'Automated Workflows',
    Icon: Bell,
    caption: 'Scheduled 7:00 PM executive brief lands on your phone without chasing staff',
  },
] as const

type ScenarioId = (typeof SCENARIOS)[number]['id']

export default function WellrunShowcase() {
  const [scenario, setScenario] = useState<ScenarioId>('agents')
  const [run, setRun] = useState(0)

  const current = SCENARIOS.find((s) => s.id === scenario) ?? SCENARIOS[0]

  return (
    <div className="ws-host">
      <div className="ws-controls">
        <div className="ws-tabs" role="tablist" aria-label="Workflow examples">
          {SCENARIOS.map((item) => {
            const active = item.id === scenario
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                className="ws-tab"
                data-active={active || undefined}
                onClick={() => {
                  setScenario(item.id)
                  setRun((n) => n + 1)
                }}
              >
                <item.Icon size={14} strokeWidth={2} aria-hidden />
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          className="ws-replay"
          onClick={() => setRun((n) => n + 1)}
          aria-label={`Replay ${current.label} workflow`}
        >
          <RotateCcw size={13} strokeWidth={2.2} aria-hidden />
          <span>Replay</span>
        </button>
      </div>

      <p className="ws-caption">{current.caption}</p>

      <div className="ws-frame">
        {scenario === 'agents' && <AiAgentStage key={`ag-${run}`} />}
        {scenario === 'dashboards' && <CustomDashboardStage key={`dash-${run}`} />}
        {scenario === 'workflows' && <OwnerBriefStage key={`wf-${run}`} />}
      </div>
    </div>
  )
}
