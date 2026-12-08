import { useLayoutEffect, useRef, useState } from 'react'
import { Avatar, Badge, Bar, Icon, Meter, Roll, Stage, States, Text, type Act } from './kit'
import './outcome-showcase.css'

type StepBeat = { step: number }
const START: StepBeat = { step: 0 }
const POSTER: StepBeat = { step: 2 }

function makeLoop(leadMs: number) {
  return async (a: Act<StepBeat>) => {
    await a.wait(leadMs)
    await a.set({ step: 1 })
    await a.wait(750)
    await a.set({ step: 2 })
    await a.wait(2600)
    await a.set({ step: 0 })
    await a.wait(1000)
  }
}

const repeatLoop = makeLoop(500)
const cashLoop = makeLoop(900)
const branchLoop = makeLoop(1300)

function useSlotWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(320)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setWidth(Math.max(1, Math.round(el.getBoundingClientRect().width)))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, width] as const
}

/* ---------------- Card 1: Sales & repeat business (Slow hours fill) ---------------- */

function RepeatHoursStage() {
  const [ref, width] = useSlotWidth()
  return (
    <div ref={ref} className="oc-stage-wrap">
      <Stage<StepBeat>
        width={width}
        height={176}
        initial={START}
        poster={POSTER}
        play="loop"
        script={repeatLoop}
        className="oc-stage"
      >
        {(s) => {
          const badgeTone = s.step === 2 ? 'success' : s.step === 1 ? 'accent' : 'neutral'
          const badgeText = s.step === 0 ? '1/3 booked' : s.step === 1 ? '2/3 booked' : '3/3 booked'
          return (
            <div className="oc-panel">
              <div className="oc-panel-head">
                <Text className="oc-panel-title">Afternoon slots</Text>
                <Badge tone={badgeTone}>{badgeText}</Badge>
              </div>
              <div className="oc-slots">
                <div className="oc-slot" data-filled="true">
                  <span className="oc-time">12:30 PM</span>
                  <span className="oc-booked">
                    <Avatar name="Neha" size={18} />
                    <Text className="oc-who">Neha · Regular</Text>
                  </span>
                </div>
                <div className="oc-slot" data-filled={s.step >= 1 || undefined}>
                  <span className="oc-time">2:00 PM</span>
                  <States
                    value={s.step >= 1 ? 'booked' : 'open'}
                    align="start"
                    states={{
                      open: <Bar w={78} h={5} tone={2} />,
                      booked: (
                        <span className="oc-booked">
                          <Avatar name="Arjun" size={18} />
                          <Text className="oc-who">Arjun · Follow-up</Text>
                        </span>
                      ),
                    }}
                  />
                </div>
                <div className="oc-slot" data-filled={s.step >= 2 || undefined}>
                  <span className="oc-time">3:30 PM</span>
                  <States
                    value={s.step >= 2 ? 'booked' : 'open'}
                    align="start"
                    states={{
                      open: <Bar w={64} h={5} tone={2} />,
                      booked: (
                        <span className="oc-booked">
                          <Avatar name="Kavita" size={18} />
                          <Text className="oc-who">Kavita · Repeat</Text>
                        </span>
                      ),
                    }}
                  />
                </div>
              </div>
            </div>
          )
        }}
      </Stage>
    </div>
  )
}

/* ---------------- Card 2: Cash & stock (Dues cleared) ---------------- */

function CashStockStage() {
  const [ref, width] = useSlotWidth()
  return (
    <div ref={ref} className="oc-stage-wrap">
      <Stage<StepBeat>
        width={width}
        height={176}
        initial={START}
        poster={POSTER}
        play="loop"
        script={cashLoop}
        className="oc-stage"
      >
        {(s) => (
          <div className="oc-panel">
            <div className="oc-panel-head">
              <Text className="oc-panel-title">Collected today</Text>
              <Roll className="oc-amount" variant="fade">
                {s.step >= 1 ? '₹18,400' : '₹12,000'}
              </Roll>
            </div>
            <div className="oc-slots">
              <div className="oc-dues-row" data-paid={s.step >= 1 || undefined}>
                <Text className="oc-who">Inv #412 · ₹6,400</Text>
                <States
                  value={s.step >= 1 ? 'paid' : 'due'}
                  align="end"
                  states={{
                    due: <Badge tone="warning">Overdue</Badge>,
                    paid: (
                      <Badge tone="success" icon={<Icon name="check" size={12} />}>
                        Paid
                      </Badge>
                    ),
                  }}
                />
              </div>
              <div className="oc-dues-row" data-paid={s.step >= 2 || undefined}>
                <Text className="oc-who">Slow stock alert</Text>
                <States
                  value={s.step >= 2 ? 'synced' : 'check'}
                  align="end"
                  states={{
                    check: <Badge tone="neutral">Manual count</Badge>,
                    synced: <Badge tone="accent">Auto-reorder</Badge>,
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </Stage>
    </div>
  )
}

/* ---------------- Card 3: Growth without burnout (Multi-branch sync) ---------------- */

function MultiBranchStage() {
  const [ref, width] = useSlotWidth()
  return (
    <div ref={ref} className="oc-stage-wrap">
      <Stage<StepBeat>
        width={width}
        height={176}
        initial={START}
        poster={POSTER}
        play="loop"
        script={branchLoop}
        className="oc-stage"
      >
        {(s) => (
          <div className="oc-panel">
            <div className="oc-panel-head">
              <Text className="oc-panel-title">Branch routines</Text>
              <Badge
                tone={s.step >= 2 ? 'success' : 'neutral'}
                icon={s.step >= 2 ? <Icon name="check" size={12} /> : undefined}
              >
                {s.step >= 2 ? 'All synced' : 'In progress'}
              </Badge>
            </div>
            <div className="oc-branches">
              <div className="oc-branch">
                <div className="oc-branch-top">
                  <Text className="oc-who">Main Shop</Text>
                  <span className="oc-branch-pct" data-done={s.step >= 1 || undefined}>
                    <Roll variant="fade">{s.step >= 1 ? '100%' : '82%'}</Roll>
                  </span>
                </div>
                <Meter value={s.step >= 1 ? 1 : 0.82} />
              </div>
              <div className="oc-branch">
                <div className="oc-branch-top">
                  <Text className="oc-who">Branch 2 · Indiranagar</Text>
                  <span className="oc-branch-pct" data-done={s.step >= 2 || undefined}>
                    <Roll variant="fade">{s.step >= 2 ? '100%' : '64%'}</Roll>
                  </span>
                </div>
                <Meter value={s.step >= 2 ? 1 : 0.64} />
              </div>
            </div>
          </div>
        )}
      </Stage>
    </div>
  )
}

const OUTCOMES = [
  {
    area: 'Sales & repeat business',
    title: 'Earn more from the customers and hours you already have',
    problem:
      'Enquiries go cold, past customers forget to come back, and slow hours sit empty, quietly costing you sales every week.',
    change:
      'We tighten how enquiries are handled, bring back repeat customers automatically, and help fill slow hours without adding rent or extra staff.',
    Visual: RepeatHoursStage,
  },
  {
    area: 'Cash & stock',
    title: 'Stop losing money to stuck stock, late bills, and unpaid dues',
    problem:
      'Cash gets tied up in slow-moving stock, delayed invoices, and forgotten payment follow-ups because buying, billing, and accounts do not stay in sync.',
    change:
      'We clean up how orders, stock, and bills move through the business, automate payment reminders, and give you a clear view of what is actually making money.',
    Visual: CashStockStage,
  },
  {
    area: 'Growth without burnout',
    title: 'Run a business that works even when you step away',
    problem:
      'Standards slip the moment you are not watching, new staff take months to learn the ropes, and opening a second branch feels too risky.',
    change:
      'We turn how your best people work into clear daily routines, clear ownership, and simple daily numbers, so you can grow without being pulled into every small decision.',
    Visual: MultiBranchStage,
  },
] as const

export default function OutcomeShowcase() {
  return (
    <div className="oc-list">
      {OUTCOMES.map((item, idx) => (
        <article key={item.area} className="oc-row">
          <div className="oc-row-copy">
            <div className="oc-row-meta">
              <span className="oc-index">{String(idx + 1).padStart(2, '0')}</span>
              <span className="oc-area">{item.area}</span>
            </div>
            <h3 className="oc-title">{item.title}</h3>
            <p className="oc-problem">{item.problem}</p>
            <p className="oc-change-text">
              <strong>What changes:</strong> {item.change}
            </p>
          </div>

          <div className="oc-row-visual">
            <item.Visual />
          </div>
        </article>
      ))}
    </div>
  )
}
