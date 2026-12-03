import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { FileText, MessageCircle, Package } from 'lucide-react'
import {
  Avatar,
  Badge,
  Check,
  Connector,
  Icon,
  LockScreen,
  Notification,
  Phone,
  Stage,
  States,
  Text,
  WALLPAPER,
  Window,
  type Act,
  type Rect,
} from './kit'
import './problems-bento.css'

// Five-tile Bento designed from scratch for Wellrun (custom software, AI agents, workflows):
//   Tile         Span   Kind         The one thing
//   IntakeAgent  2 × 1  Hero UI      AI agent reads enquiry, checks stock, quotes ₹68,000, logs Lead #1042
//   AgentLog     1 × 1  Dark Log     Scheduled agents execute 09:00, 14:30, 19:00 runs automatically
//   OwnerBrief   1 × 1  Device       Executive daily brief notification on owner's iPhone
//   OrderStage   1 × 1  Component    Custom order tracker advances Order #204 from In Progress -> Dispatched
//   LiveSync     1 × 1  Diagram      Order #884 wires real updates into Stock (-6), Invoice (#884), Customer (Notified)

type StepBeat = { step: number }
const S0: StepBeat = { step: 0 }
const S3: StepBeat = { step: 3 }

const multiBeat = (lead: number) => async (a: Act<StepBeat>) => {
  await a.wait(lead)
  await a.set({ step: 1 })
  await a.wait(480)
  await a.set({ step: 2 })
  await a.wait(480)
  await a.set({ step: 3 })
}

type BoolBeat = { on: boolean }
const OFF: BoolBeat = { on: false }
const ON: BoolBeat = { on: true }

const singleBeat = (lead: number) => async (a: Act<BoolBeat>) => {
  await a.wait(lead)
  await a.set({ on: true })
}

function usePictureWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(340)
  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return
    const measure = () => setWidth(Math.max(1, Math.round(node.getBoundingClientRect().width)))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(node)
    return () => ro.disconnect()
  }, [])
  return [ref, width] as const
}

function Tile({
  area,
  title,
  children,
  picture,
  dark,
}: {
  area: string
  title: ReactNode
  children?: ReactNode
  picture?: ReactNode
  dark?: boolean
}) {
  return (
    <section className={`wb-tile wb-tile--${area}`} data-dark={dark || undefined} data-crop="">
      {title && (
        <p className="wb-copy">
          {title} {children}
        </p>
      )}
      {picture}
    </section>
  )
}

/* ---------------- 1. AI Intake Agent (Hero UI) ---------------- */

function IntakeAgentTile() {
  const [picture, width] = usePictureWidth()
  const compact = width < 540
  return (
    <Tile
      area="hero"
      title={<b>Enquiries never go cold.</b>}
      picture={
        <div ref={picture} className="wb-picture wb-picture--full">
          <Stage<StepBeat>
            width={width}
            height={compact ? 296 : 272}
            initial={S0}
            poster={S3}
            play="once"
            script={multiBeat(350)}
            className="wb-stage"
          >
            {(s) => (
              <Window
                title="AI Intake Agent"
                className={compact ? 'wb-window wb-window--compact' : 'wb-window'}
                body={{ 'data-crop': '' }}
              >
                <div className="wb-agent-body">
                  <div className="wb-enquiry-box">
                    <div className="wb-enquiry-top">
                      <Avatar name="Rajesh" size={22} />
                      <Text className="wb-enquiry-name">Rajesh Kumar</Text>
                      <span className="wb-enquiry-time">11:14 AM</span>
                    </div>
                    <p className="wb-enquiry-msg">
                      “Need 20 units of 1.5T copper coils by Thursday — best price?”
                    </p>
                  </div>

                  <div className="wb-agent-steps">
                    <div className="wb-agent-row" data-on={s.step >= 1 || undefined}>
                      <Check on={s.step >= 1} pending={s.step === 0} size={15} />
                      <Text className="wb-agent-label">Checked warehouse stock</Text>
                      <span className="wb-agent-val">34 in stock</span>
                    </div>
                    <div className="wb-agent-row" data-on={s.step >= 2 || undefined}>
                      <Check on={s.step >= 2} pending={s.step === 1} size={15} />
                      <Text className="wb-agent-label">Calculated wholesale quote</Text>
                      <span className="wb-agent-val">₹68,000</span>
                    </div>
                    <div className="wb-agent-row" data-on={s.step >= 3 || undefined}>
                      <Check on={s.step >= 3} pending={s.step === 2} size={15} />
                      <Text className="wb-agent-label">Logged Lead #1042 &amp; sent reply</Text>
                      <Badge tone={s.step >= 3 ? 'success' : 'neutral'}>
                        {s.step >= 3 ? 'Replied · 4s' : 'Drafting'}
                      </Badge>
                    </div>
                  </div>
                </div>
              </Window>
            )}
          </Stage>
        </div>
      }
    >
      An AI agent reads incoming requests, checks live stock and pricing, and sends a quote in seconds.
    </Tile>
  )
}

/* ---------------- 2. Scheduled Agents Log (Dark Tile) ---------------- */

const RUNS = [
  { time: '09:00', task: '12 appointment reminders', status: 'Sent' },
  { time: '14:30', task: '4 overdue invoice nudges', status: 'Sent' },
  { time: '19:00', task: 'Owner daily P&L brief', status: 'Delivered' },
] as const

function AgentLogTile() {
  const [picture, width] = usePictureWidth()
  return (
    <Tile
      area="log"
      dark
      title={<b>Routine work runs itself.</b>}
      picture={
        <div ref={picture} className="wb-picture wb-picture--full">
          <Stage<StepBeat>
            width={width}
            height={230}
            theme="dark"
            initial={S0}
            poster={S3}
            play="once"
            script={multiBeat(500)}
            className="wb-stage wb-stage--dark"
          >
            {(s) => (
              <div className="wb-log-panel">
                <div className="wb-log-head">
                  <span className="wb-log-dot" aria-hidden />
                  <Text className="wb-log-title">Scheduled agents</Text>
                  <span className="wb-log-tag">Active</span>
                </div>
                <div className="wb-log-list">
                  {RUNS.map((r, i) => {
                    const done = s.step > i
                    const active = s.step === i
                    return (
                      <div key={r.time} className="wb-log-row" data-done={done || undefined}>
                        <span className="wb-log-time">{r.time}</span>
                        <Text className="wb-log-task">{r.task}</Text>
                        <Check on={done} pending={active} size={14} className="wb-log-check" />
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </Stage>
        </div>
      }
    >
      Scheduled agents handle follow-ups, billing nudges, and daily reports automatically.
    </Tile>
  )
}

/* ---------------- 3. Owner Command Brief (Phone Notification) ---------------- */

function BriefTile() {
  const [picture, width] = usePictureWidth()
  return (
    <Tile
      area="brief"
      title={<b>Daily clarity without chasing.</b>}
      picture={
        <div ref={picture} className="wb-picture wb-picture--full">
          <Stage<BoolBeat>
            width={width}
            height={212}
            initial={OFF}
            poster={ON}
            play="once"
            script={singleBeat(620)}
            className="wb-stage"
          >
            {(s) => (
              <div className="wb-phone-wrap" data-on={s.on || undefined}>
                <Phone width={248} frame="pro" dark wallpaper={WALLPAPER} className="wb-phone">
                  <LockScreen size="satellite" stack="top" time="7:00" date="Today">
                    <Notification
                      icon={<Icon name="bolt" filled size={18} />}
                      title="Daily Brief"
                      body="₹1.42L billed · 2 low-stock alerts · 1 approval needed"
                      time="now"
                    />
                  </LockScreen>
                </Phone>
              </div>
            )}
          </Stage>
        </div>
      }
    >
      Get one live executive brief on your phone instead of calling staff for updates.
    </Tile>
  )
}

/* ---------------- 4. Custom Order Pipeline (Component) ---------------- */

const STAGES = ['Queued', 'In Progress', 'Dispatched'] as const

function OrderPipelineTile() {
  const [picture, width] = usePictureWidth()
  return (
    <Tile
      area="status"
      title={<b>Every order tracked live.</b>}
      picture={
        <div ref={picture} className="wb-picture wb-picture--full">
          <Stage<BoolBeat>
            width={width}
            height={212}
            initial={OFF}
            poster={ON}
            play="once"
            script={singleBeat(740)}
            className="wb-stage"
          >
            {(s) => {
              const current = s.on ? 2 : 1
              return (
                <div className="wb-job">
                  <div className="wb-job-who">
                    <Avatar name="Deepak" size={32} tone="accent" />
                    <span className="wb-job-text">
                      <Text className="wb-job-name">Order #204 · 12V Battery</Text>
                      <Text className="wb-job-sub">Owner: Deepak · Bay 2</Text>
                    </span>
                  </div>

                  <div className="wb-stepper" role="list" aria-label="Order progress">
                    {STAGES.map((label, idx) => {
                      const reached = idx <= current
                      const active = idx === current
                      return (
                        <div
                          key={label}
                          className="wb-step-node"
                          data-reached={reached || undefined}
                          data-active={active || undefined}
                        >
                          <span className="wb-step-dot" />
                          <span className="wb-step-label">{label}</span>
                        </div>
                      )
                    })}
                  </div>

                  <div className="wb-job-foot">
                    <span className="wb-job-meta">Updated 4:30 PM</span>
                    <States
                      value={s.on ? 'done' : 'prog'}
                      align="end"
                      states={{
                        prog: <Badge tone="accent">In Progress</Badge>,
                        done: (
                          <Badge tone="success" icon={<Icon name="check" size={12} />}>
                            Dispatched
                          </Badge>
                        ),
                      }}
                    />
                  </div>
                </div>
              )
            }}
          </Stage>
        </div>
      }
    >
      Custom status boards track every job, order, and handoff from intake to dispatch.
    </Tile>
  )
}

/* ---------------- 5. Live Workflow Sync (Connector Diagram) ---------------- */

const SYNC_TARGETS = [
  { id: 'stock', label: 'Stock', delta: '-6 units', Icon: Package },
  { id: 'bill', label: 'Invoice', delta: '#884 sent', Icon: FileText },
  { id: 'cust', label: 'Customer', delta: 'Notified', Icon: MessageCircle },
] as const

function SyncTile() {
  const [picture, width] = usePictureWidth()
  return (
    <Tile
      area="sync"
      title={<b>Entered once, synced everywhere.</b>}
      picture={
        <div ref={picture} className="wb-picture wb-picture--full">
          <Stage<BoolBeat>
            width={width}
            height={212}
            initial={OFF}
            poster={ON}
            play="once"
            script={singleBeat(860)}
            className="wb-stage"
          >
            {(s, rect) => {
              const right = (r: Rect) => ({ x: r.x + r.width, y: r.y + r.height / 2 })
              const left = (r: Rect) => ({ x: r.x, y: r.y + r.height / 2 })
              const from = rect('src-order')
              return (
                <>
                  <span className="wb-order" data-target="src-order" data-on={s.on || undefined}>
                    <span className="wb-order-code">#884</span>
                    <Text>Confirmed</Text>
                  </span>
                  <div className="wb-targets">
                    {SYNC_TARGETS.map((t) => (
                      <span
                        key={t.id}
                        className="wb-target"
                        data-target={`dest-${t.id}`}
                        data-on={s.on || undefined}
                      >
                        <t.Icon size={13} strokeWidth={2} className="wb-target-icon" aria-hidden />
                        <Text className="wb-target-label">{t.label}</Text>
                        <span className="wb-target-delta">{t.delta}</span>
                      </span>
                    ))}
                  </div>
                  {from &&
                    SYNC_TARGETS.map((t, i) => {
                      const to = rect(`dest-${t.id}`)
                      return to ? (
                        <Connector
                          key={t.id}
                          from={right(from)}
                          to={left(to)}
                          route="step"
                          show={s.on}
                          className={`wb-line wb-line--${i}`}
                        />
                      ) : null
                    })}
                </>
              )
            }}
          </Stage>
        </div>
      }
    >
      One update in your custom system flows straight into stock, billing, and customer alerts.
    </Tile>
  )
}

export default function ProblemsBento() {
  return (
    <div id="problems-bento" className="wellrun-bento">
      <div className="wb-grid">
        <IntakeAgentTile />
        <AgentLogTile />
        <BriefTile />
        <OrderPipelineTile />
        <SyncTile />
      </div>
    </div>
  )
}
