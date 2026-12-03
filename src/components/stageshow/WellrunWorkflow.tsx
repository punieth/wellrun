import { MessageCircle, Store } from 'lucide-react'
import { Avatar, Bar, Chart, Collapse, Count, Fly, Spinner, Stage, States, Window, type Act, type Rect } from './kit'
import './wellrun.css'

// System story for Wellrun (no cursor): a WhatsApp customer enquiry arrives,
// Wellrun's workflow confirms & syncs it, the time-slot pill buds from the
// enquiry card into the shop's live queue & billing board, and the daily
// synced count rolls up. A second shop runs the same flow so the loop resets
// out of sight without rewinding data in view.

type Enquiry = {
  name: string
  service: string
  message: string
  slot: string
}

type Scene = {
  shop: string
  slug: string
  synced: number
  history: number[]
  enquiries: Enquiry[]
}

const SCENES: [Scene, Scene] = [
  {
    shop: 'CoolAir Repairs',
    slug: 'coolair-repairs',
    synced: 11,
    history: [5, 6, 6, 8, 7, 9, 10, 9, 10, 11],
    enquiries: [
      {
        name: 'Rohan Mehta',
        service: 'AC service',
        message: 'AC service tomorrow 11am?',
        slot: '11:00 AM',
      },
      {
        name: 'Priya Nair',
        service: 'Split AC',
        message: 'Gas refill & check at 3pm?',
        slot: '3:00 PM',
      },
    ],
  },
  {
    shop: 'Glow Salon',
    slug: 'glow-salon',
    synced: 8,
    history: [3, 4, 4, 5, 6, 5, 7, 6, 7, 8],
    enquiries: [
      {
        name: 'Meera Kapoor',
        service: 'Haircut',
        message: 'Haircut & color Friday 4pm?',
        slot: '4:00 PM',
      },
    ],
  },
]

type Pay = 'idle' | 'busy' | 'sent' | 'done'
type SceneIndex = 0 | 1
type S = {
  scene: SceneIndex
  open: [number, number]
  landed: [number, number]
  k: [number, number]
  pay: [Pay, Pay]
  fly: null | { scene: SceneIndex; i: number; from: Rect; to: Rect; go: boolean }
}

const START: S = {
  scene: 0,
  open: [0, 0],
  landed: [0, 0],
  k: [0, 0],
  pay: ['idle', 'idle'],
  fly: null,
}

const POSTER: S = {
  ...START,
  open: [2, 0],
  landed: [2, 0],
  k: [1, 0],
  pay: ['done', 'idle'],
}

const set2 = <T,>(pair: [T, T], i: SceneIndex, v: T): [T, T] => (i === 0 ? [v, pair[1]] : [pair[0], v])
const countFmt = (n: number) => String(Math.round(n))

async function syncEnquiry(a: Act<S>, sc: SceneIndex, i: number) {
  await a.set((s) => ({ pay: set2(s.pay, sc, 'busy') }))
  await a.wait(650)

  const list = a.rect(`list-${sc}`, { layout: true })
  const row = a.rect(`row-${sc}-${i}`, { layout: true })
  const pill = a.rect(`pill-${sc}-${i}`, { layout: true })
  const slot = a.rect(`slot-${sc}`, { layout: true })
  const from = { x: slot.x, y: slot.y, width: slot.width, height: slot.height }
  const to = { x: pill.x, y: list.y + pill.y - row.y, width: pill.width, height: pill.height }

  await a.set((s) => ({
    pay: set2(s.pay, sc, 'sent'),
    fly: { scene: sc, i, from, to, go: false },
  }))
  await a.wait(160)
  await a.set((s) => ({
    open: set2(s.open, sc, i + 1),
    fly: { ...s.fly!, go: true },
  }))
  await a.wait(880)
  await a.set((s) => ({
    fly: null,
    landed: set2(s.landed, sc, i + 1),
    pay: set2(s.pay, sc, 'done'),
  }))
}

async function script(a: Act<S>) {
  await a.wait(850)
  a.mark('first')
  await syncEnquiry(a, 0, 0)
  await a.wait(750)

  await a.set((s) => ({ pay: set2(s.pay, 0, 'idle'), k: set2(s.k, 0, 1) }))
  await a.wait(950)
  a.mark('second')
  await syncEnquiry(a, 0, 1)
  await a.wait(1900)

  a.mark('scene')
  await a.set({ scene: 1 })
  await a.wait(650)
  await a.snap((s) => ({
    open: set2(s.open, 0, 0),
    landed: set2(s.landed, 0, 0),
    k: set2(s.k, 0, 0),
    pay: set2(s.pay, 0, 'idle'),
  }))
  await a.wait(450)
  await syncEnquiry(a, 1, 0)
  await a.wait(1900)

  await a.set({ scene: 0 })
  await a.wait(650)
  await a.snap((s) => ({
    open: set2(s.open, 1, 0),
    landed: set2(s.landed, 1, 0),
    pay: set2(s.pay, 1, 'idle'),
  }))
  await a.wait(250)
}

function EnquiryCard({ sc, s }: { sc: SceneIndex; s: S }) {
  const scene = SCENES[sc]
  const active = s.k[sc]
  const flying = s.pay[sc] === 'sent'

  return (
    <section className="wr-card" data-in={s.scene === sc || undefined}>
      <div className="wr-card__head">
        <span className="wr-wa-badge" aria-hidden>
          <MessageCircle size={14} strokeWidth={2.2} />
        </span>
        <span className="wr-strong">WhatsApp enquiry</span>
      </div>

      <div className="wr-card__stack">
        {scene.enquiries.map((item, idx) => (
          <div
            key={item.name}
            className="wr-card__item"
            data-on={active === idx || undefined}
            aria-hidden={active !== idx || undefined}
          >
            <div className="wr-card__person">
              <span className="wr-card__name">{item.name}</span>
              <span
                className="wr-pill wr-pill--slot"
                data-target={active === idx ? `slot-${sc}` : undefined}
                data-hidden={(active === idx && (flying || s.pay[sc] === 'done')) || undefined}
              >
                {item.slot}
              </span>
            </div>
            <div className="wr-card__msg">{`“${item.message}”`}</div>
          </div>
        ))}
      </div>

      <div className="wr-btn" data-target={`act-${sc}`} data-state={s.pay[sc]}>
        <States
          value={s.pay[sc]}
          states={{
            idle: 'Confirm & sync',
            busy: <Spinner size={14} />,
            sent: <Spinner size={14} />,
            done: (
              <span className="wr-done">
                <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden>
                  <path
                    d="M3.5 8.5 6.5 11.5 12.5 5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Synced
              </span>
            ),
          }}
        />
      </div>
    </section>
  )
}

const EXISTING = [
  { name: 64, slot: 44 },
  { name: 78, slot: 40 },
  { name: 56, slot: 44 },
  { name: 70, slot: 40 },
]

function QueueWindow({ sc, s, compact }: { sc: SceneIndex; s: S; compact: boolean }) {
  const scene = SCENES[sc]
  const total = scene.synced + s.landed[sc]
  const data = [...scene.history.slice(0, -1), total]

  return (
    <div className="wr-scene" data-on={s.scene === sc || undefined} aria-hidden={s.scene !== sc || undefined}>
      <aside className="wr-side">
        <div className="wr-shop">
          <Store size={14} strokeWidth={2} className="wr-shop__icon" aria-hidden />
          <span className="wr-strong wr-shop__name">{scene.shop}</span>
        </div>
        {[52, 60, 44, 54].map((w, i) => (
          <div key={i} className="wr-nav" data-on={i === 0 || undefined}>
            <Bar w={10} h={10} r={3} tone={i === 0 ? 4 : 3} />
            <Bar w={w} h={5} tone={i === 0 ? 4 : 2} />
          </div>
        ))}
      </aside>

      <main className="wr-main">
        <div className="wr-head">
          <span className="wr-title">
            {compact ? scene.shop : 'Queue & billing'}
          </span>
          {compact ? (
            <span className="wr-head-tag">Queue</span>
          ) : (
            <Bar w={56} h={22} r={4} tone={2} />
          )}
        </div>

        <div className="wr-stat">
          <div className="wr-stat__text">
            <span className="wr-muted">Synced today</span>
            <Count className="wr-stat__value" value={total} duration={850} format={countFmt} />
          </div>
          <Chart data={data} width={compact ? 116 : 190} height={compact ? 36 : 50} className="wr-chart" />
        </div>

        <div className="wr-list" data-target={`list-${sc}`}>
          {scene.enquiries
            .map((item, i) => ({ item, i }))
            .reverse()
            .map(({ item, i }) => (
              <Collapse key={item.name} open={s.open[sc] > i} reveal="clip">
                <div
                  className="wr-row"
                  data-target={`row-${sc}-${i}`}
                  data-landed={s.landed[sc] > i || undefined}
                >
                  <Avatar
                    name={item.name}
                    size={22}
                    className="wr-av"
                    data-scene={sc}
                    data-i={i}
                    style={{ background: undefined, color: undefined }}
                  />
                  <span className="wr-name">{item.name}</span>
                  <span className="wr-service">{item.service}</span>
                  <span className="wr-pill" data-target={`pill-${sc}-${i}`}>
                    {item.slot}
                  </span>
                </div>
              </Collapse>
            ))}

          {EXISTING.map((r, i) => (
            <div key={i} className="wr-row wr-row--old">
              <Bar w={22} h={22} r={11} tone={2} />
              <Bar w={r.name} h={5} tone={3} />
              <Bar w={r.slot} h={5} tone={2} style={{ marginLeft: 'auto' }} />
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default function WellrunWorkflow() {
  return (
    <Stage<S>
      width={720}
      height={440}
      compact={{ below: 560, width: 358, height: 356 }}
      initial={START}
      poster={POSTER}
      script={script}
      className="wr"
    >
      {(s, _rect, layout) => (
        <>
          <div className="wr-wash" />
          <Window url={`app.wellrun.in/${SCENES[s.scene].slug}`} className="wr-window">
            <div className="wr-scenes">
              <QueueWindow sc={0} s={s} compact={layout === 'compact'} />
              <QueueWindow sc={1} s={s} compact={layout === 'compact'} />
            </div>
          </Window>
          <EnquiryCard sc={0} s={s} />
          <EnquiryCard sc={1} s={s} />
          {s.fly && (
            <Fly from={s.fly.from} to={s.fly.to} go={s.fly.go} held duration={880}>
              <span className="wr-pill wr-pill--chip">
                {SCENES[s.fly.scene].enquiries[s.fly.i]?.slot}
              </span>
            </Fly>
          )}
        </>
      )}
    </Stage>
  )
}
