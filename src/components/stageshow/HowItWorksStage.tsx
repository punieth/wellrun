import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { GitBranch, GitCommitHorizontal } from 'lucide-react'
import {
  Badge,
  Bar,
  Caret,
  Collapse,
  Prompt,
  Spinner,
  Stage,
  States,
  Window,
  type Act,
} from './kit'
import './how-it-works.css'

// Unboxed dark release console on the #17212D section ground, modeled on
// Stageshow's dark-hero: a new workflow release opens at the top of Production,
// deploys in 12s, and turns Live in Wellrun lime (#C9F36A) while a compact
// terminal satellite straddles the bottom-left sidebar margin.

type S = { open: boolean; ready: boolean; t: number }

const INITIAL: S = { open: false, ready: false, t: 0 }
const POSTER: S = { open: true, ready: true, t: 12 }

async function script(a: Act<S>) {
  await a.wait(900)
  a.put({ open: true })
  for (let i = 1; i <= 4; i++) {
    await a.wait(420)
    a.put({ t: i * 3 })
  }
  await a.wait(260)
  a.put({ ready: true, t: 12 })
  await a.wait(2400)
  a.put({ open: false })
  await a.wait(700)
  await a.snap({ ready: false, t: 0 })
}

const FILLER_WIDTHS = [160, 132, 178] as const

function Mark({ ready }: { ready: boolean }) {
  return (
    <span className="hw-mark" data-ready={ready || undefined}>
      <Spinner size={8} />
      <i className="hw-dot" />
    </span>
  )
}

function Label({ ready }: { ready: boolean }) {
  const words = useRef<HTMLSpanElement[]>([])
  const [w, setW] = useState<number[]>([])
  useLayoutEffect(() => setW(words.current.map((e) => e.offsetWidth)), [])
  const on = ready ? 1 : 0
  const shrink = w.length === 2 && (w[on] ?? 0) < (w[1 - on] ?? 0)
  return (
    <span
      className="hw-label"
      data-shrink={shrink || undefined}
      style={w.length ? { width: w[on] } : undefined}
    >
      {['Deploying', 'Live'].map((t, i) => (
        <span
          key={t}
          ref={(e) => {
            if (e) words.current[i] = e
          }}
          className="hw-word"
          data-on={i === on || undefined}
        >
          {t}
        </span>
      ))}
    </span>
  )
}

function ReleaseRow({
  lead,
  msg,
  hash,
  when,
  status,
  time,
  current,
}: {
  lead?: boolean
  msg: string
  hash: string
  when: string
  status: ReactNode
  time: string
  current: boolean
}) {
  return (
    <div className="hw-row" data-lead={lead || undefined}>
      <span className="hw-lines">
        <span className="hw-msg">
          <span>{msg}</span>
          <span className="hw-current" data-on={current || undefined}>
            Current
          </span>
        </span>
        <span className="hw-meta">
          <span className="hw-meta__item">
            <GitBranch size={12} strokeWidth={2} />
            prod
          </span>
          <span className="hw-meta__item">
            <GitCommitHorizontal size={12} strokeWidth={2} />
            {hash}
          </span>
          <span className="hw-when">{when}</span>
        </span>
      </span>
      {status}
      <span className="hw-time">{time}</span>
    </div>
  )
}

function Side() {
  return (
    <nav className="hw-side">
      {[56, 74, 46, 66, 52].map((w, i) => (
        <span key={i} className="hw-nav" data-active={i === 1 || undefined}>
          <Bar w={12} h={12} r={3} tone={i === 1 ? 4 : 2} />
          <Bar w={w} h={6} tone={i === 1 ? 4 : 2} />
        </span>
      ))}
    </nav>
  )
}

export default function HowItWorksStage() {
  return (
    <Stage<S>
      width={640}
      height={420}
      compact={{ below: 560, width: 358, height: 356 }}
      theme="dark"
      initial={INITIAL}
      poster={POSTER}
      script={script}
      className="hw-dh"
    >
      {(s, _rect, layout) => {
        const wide = layout === 'wide'
        return (
          <>
            <Window
              url="ops.wellrun.in/coolingtech/releases"
              className="hw-win"
              sidebarWidth={144}
              sidebar={wide ? <Side /> : undefined}
            >
              <div className="hw-body">
                <header className="hw-head">
                  <div className="hw-title">Production</div>
                  <span className="hw-proj">
                    <Bar w={12} h={12} r={3} tone={3} />
                    coolingtech-ops
                  </span>
                </header>

                <div className="hw-list">
                  <Collapse open={s.open} reveal="drop">
                    <ReleaseRow
                      lead
                      msg="ai-quote-agent"
                      hash="v1.4"
                      when="Just now"
                      status={
                        <Badge
                          tone={s.ready ? 'success' : 'neutral'}
                          className="hw-badge"
                          icon={<Mark ready={s.ready} />}
                        >
                          <Label ready={s.ready} />
                        </Badge>
                      }
                      time={`${s.t}s`}
                      current={s.ready}
                    />
                  </Collapse>

                  <ReleaseRow
                    msg="Stock & invoice sync"
                    hash="v1.3"
                    when="2d ago"
                    status={
                      <Badge
                        tone="neutral"
                        className="hw-badge hw-badge--old"
                        icon={<Mark ready />}
                      >
                        Live
                      </Badge>
                    }
                    time="14s"
                    current={!(s.open && s.ready)}
                  />

                  {FILLER_WIDTHS.map((w, i) => (
                    <div key={i} className="hw-row hw-row--filler">
                      <span className="hw-lines">
                        <Bar w={w} h={8} r={4} tone={2} />
                        <Bar w={96} h={7} r={3.5} tone={1} />
                      </span>
                      <Bar w={46} h={18} r={9} tone={1} />
                      <Bar w={26} h={7} r={3.5} tone={1} />
                    </div>
                  ))}
                </div>
              </div>
            </Window>

            {wide && (
              <Window chrome="terminal" title="wellrun — cli" className="hw-sat">
                <Prompt path="~/ops">wellrun ship</Prompt>
                <div className="hw-sat-out">
                  <States
                    value={s.ready ? 'live' : s.open ? 'build' : 'idle'}
                    align="start"
                    states={{
                      idle: <span className="hw-sat-dim">ready to deploy</span>,
                      build: <span className="hw-sat-dim">deploying v1.4…</span>,
                      live: <span className="hw-sat-ok">✓ v1.4 live (12s)</span>,
                    }}
                  />
                </div>
                <Prompt path="~/ops">
                  <Caret still={s.open && !s.ready} />
                </Prompt>
              </Window>
            )}
          </>
        )
      }}
    </Stage>
  )
}
