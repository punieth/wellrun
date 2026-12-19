import { useLayoutEffect, useRef, useState } from 'react';
import {
  Building2,
  Compass,
  FileText,
  MessageCircle,
  Package,
  Store,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import {
  Connector,
  Stage,
  Text,
  type Act,
  type Rect,
} from '../stageshow/kit';
import './visual-transformations.css';

type Beat = { step: number };
const S0: Beat = { step: 0 };
const S2: Beat = { step: 2 };

function makeLoop(leadMs: number) {
  return async (a: Act<Beat>) => {
    await a.wait(leadMs);
    await a.set({ step: 1 });
    await a.wait(950);
    await a.set({ step: 2 });
    await a.wait(2800);
    await a.set({ step: 0 });
    await a.wait(850);
  };
}

const runLoop = makeLoop(450);
const decideLoop = makeLoop(700);
const growLoop = makeLoop(950);

function useSlotWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(340);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setWidth(Math.max(240, Math.round(el.getBoundingClientRect().width)));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, width] as const;
}

/* ---------------- 1. RUN BETTER: Enter once -> flows everywhere ---------------- */

const SYNC_TARGETS = [
  { id: 'parts', label: 'Parts', delta: 'Updated', Icon: Package },
  { id: 'bill', label: 'Accounts', delta: 'Billed', Icon: FileText },
  { id: 'client', label: 'Customer', delta: 'Notified', Icon: MessageCircle },
] as const;

function RunBetterStage() {
  const [ref, width] = useSlotWidth();
  const compact = width < 400;

  return (
    <div ref={ref} className="vt-stage-wrap">
      <Stage<Beat>
        width={width}
        height={compact ? 236 : 210}
        initial={S0}
        poster={S2}
        play="loop"
        script={runLoop}
        className="vt-stage"
      >
        {(s, rect) => {
          const active = s.step >= 1;
          const right = (r: Rect) => ({ x: r.x + r.width, y: r.y + r.height / 2 });
          const left = (r: Rect) => ({ x: r.x, y: r.y + r.height / 2 });
          const bottom = (r: Rect) => ({ x: r.x + r.width / 2, y: r.y + r.height });
          const from = rect('run-src');

          return compact ? (
            <div className="vt-vflow">
              <div className="vt-vflow-top">
                <span className="vt-node vt-node--src" data-target="run-src" data-on={active || undefined}>
                  <span className="vt-code">#318</span>
                  <Text>Job logged once</Text>
                </span>
              </div>
              <div className="vt-vflow-stem" data-on={active || undefined} aria-hidden="true" />
              <div className="vt-vflow-list">
                {SYNC_TARGETS.map((t, i) => {
                  const done = s.step >= (i === 0 ? 1 : 2);
                  return (
                    <span key={t.id} className="vt-node vt-node--target" data-on={done || undefined}>
                      <t.Icon size={13} strokeWidth={2} className="vt-ico" aria-hidden />
                      <Text className="vt-node-label">{t.label}</Text>
                      <span className="vt-pill" data-on={done || undefined}>
                        {t.delta}
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>
          ) : (
            <>
              <span className="vt-node vt-node--src vt-pos-left" data-target="run-src" data-on={active || undefined}>
                <span className="vt-code">#318</span>
                <Text>Job logged</Text>
              </span>

              <div className="vt-col-right">
                {SYNC_TARGETS.map((t, i) => {
                  const done = s.step >= (i === 0 ? 1 : 2);
                  return (
                    <span
                      key={t.id}
                      className="vt-node vt-node--target"
                      data-target={`run-dst-${t.id}`}
                      data-on={done || undefined}
                    >
                      <t.Icon size={13} strokeWidth={2} className="vt-ico" aria-hidden />
                      <Text className="vt-node-label">{t.label}</Text>
                      <span className="vt-pill" data-on={done || undefined}>
                        {t.delta}
                      </span>
                    </span>
                  );
                })}
              </div>

              {from &&
                SYNC_TARGETS.map((t, i) => {
                  const to = rect(`run-dst-${t.id}`);
                  return to ? (
                    <Connector
                      key={t.id}
                      from={right(from)}
                      to={left(to)}
                      route="step"
                      show={active}
                      className={`vt-line vt-line--${i}`}
                    />
                  ) : null;
                })}
              {false && bottom}
            </>
          );
        }}
      </Stage>
    </div>
  );
}

/* ---------------- 2. DECIDE BETTER: Real sources -> Clear owner decision ---------------- */

const DATA_SOURCES = [
  { id: 'sales', label: 'Sales desk', Icon: Store },
  { id: 'stock', label: 'Warehouse', Icon: Package },
  { id: 'cash', label: 'Accounts', Icon: Wallet },
] as const;

function DecideBetterStage() {
  const [ref, width] = useSlotWidth();
  const compact = width < 400;

  return (
    <div ref={ref} className="vt-stage-wrap">
      <Stage<Beat>
        width={width}
        height={compact ? 248 : 210}
        initial={S0}
        poster={S2}
        play="loop"
        script={decideLoop}
        className="vt-stage"
      >
        {(s, rect) => {
          const active = s.step >= 1;
          const ready = s.step >= 2;
          const right = (r: Rect) => ({ x: r.x + r.width, y: r.y + r.height / 2 });
          const left = (r: Rect) => ({ x: r.x, y: r.y + r.height / 2 });
          const toCard = rect('dec-card');

          return compact ? (
            <div className="vt-vflow">
              <div className="vt-src-strip">
                {DATA_SOURCES.map((src) => (
                  <span key={src.id} className="vt-chip" data-on={active || undefined}>
                    <src.Icon size={12} strokeWidth={2} className="vt-ico" aria-hidden />
                    <Text>{src.label}</Text>
                  </span>
                ))}
              </div>
              <div className="vt-vflow-stem" data-on={active || undefined} aria-hidden="true" />
              <div className="vt-decision-card vt-decision-card--compact" data-ready={ready || undefined}>
                <div className="vt-dec-head">
                  <Text className="vt-dec-title">Today’s picture</Text>
                  <span className="vt-dec-badge" data-ready={ready || undefined}>
                    {ready ? 'Live' : 'Syncing'}
                  </span>
                </div>
                <div className="vt-dec-rows">
                  <div className="vt-dec-row">
                    <span>Stock to reorder</span>
                    <strong>2 items</strong>
                  </div>
                  <div className="vt-dec-row">
                    <span>Overdue &gt; 14 days</span>
                    <strong>₹42,000</strong>
                  </div>
                  <div className="vt-dec-row">
                    <span>Strongest margin</span>
                    <strong>Repeat orders</strong>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="vt-col-left">
                {DATA_SOURCES.map((src) => (
                  <span
                    key={src.id}
                    className="vt-node vt-node--small"
                    data-target={`dec-src-${src.id}`}
                    data-on={active || undefined}
                  >
                    <src.Icon size={13} strokeWidth={2} className="vt-ico" aria-hidden />
                    <Text className="vt-node-label">{src.label}</Text>
                  </span>
                ))}
              </div>

              <div
                className="vt-decision-card vt-pos-right"
                data-target="dec-card"
                data-ready={ready || undefined}
              >
                <div className="vt-dec-head">
                  <Text className="vt-dec-title">Today’s picture</Text>
                  <span className="vt-dec-badge" data-ready={ready || undefined}>
                    {ready ? 'Live' : 'Syncing'}
                  </span>
                </div>
                <div className="vt-dec-rows">
                  <div className="vt-dec-row">
                    <span>Stock to reorder</span>
                    <strong>2 items</strong>
                  </div>
                  <div className="vt-dec-row">
                    <span>Overdue &gt; 14 days</span>
                    <strong>₹42,000</strong>
                  </div>
                  <div className="vt-dec-row">
                    <span>Strongest margin</span>
                    <strong>Repeat orders</strong>
                  </div>
                </div>
              </div>

              {toCard &&
                DATA_SOURCES.map((src, i) => {
                  const from = rect(`dec-src-${src.id}`);
                  return from ? (
                    <Connector
                      key={src.id}
                      from={right(from)}
                      to={left(toCard)}
                      route="step"
                      show={active}
                      className={`vt-line vt-line--${i}`}
                    />
                  ) : null;
                })}
            </>
          );
        }}
      </Stage>
    </div>
  );
}

/* ---------------- 3. GROW BETTER: One strong operation -> Expansion & new hires ---------------- */

const GROWTH_OUTCOMES = [
  { id: 'branch', label: 'New branch', tag: 'Same routine', Icon: Building2, highlight: false },
  { id: 'hires', label: 'New hires', tag: 'Faster start', Icon: Users, highlight: false },
  { id: 'owner', label: 'Your focus', tag: 'New clients', Icon: Compass, highlight: true },
] as const;

function GrowBetterStage() {
  const [ref, width] = useSlotWidth();
  const compact = width < 400;

  return (
    <div ref={ref} className="vt-stage-wrap">
      <Stage<Beat>
        width={width}
        height={compact ? 236 : 210}
        initial={S0}
        poster={S2}
        play="loop"
        script={growLoop}
        className="vt-stage"
      >
        {(s, rect) => {
          const active = s.step >= 1;
          const right = (r: Rect) => ({ x: r.x + r.width, y: r.y + r.height / 2 });
          const left = (r: Rect) => ({ x: r.x, y: r.y + r.height / 2 });
          const from = rect('grow-src');

          return compact ? (
            <div className="vt-vflow">
              <div className="vt-vflow-top">
                <span className="vt-node vt-node--src" data-target="grow-src" data-on={active || undefined}>
                  <TrendingUp size={13} strokeWidth={2.2} className="vt-ico-src" aria-hidden />
                  <Text>Main unit · Clear routine</Text>
                </span>
              </div>
              <div className="vt-vflow-stem" data-on={active || undefined} aria-hidden="true" />
              <div className="vt-vflow-list">
                {GROWTH_OUTCOMES.map((item, i) => {
                  const done = s.step >= (i === 0 ? 1 : 2);
                  return (
                    <span
                      key={item.id}
                      className={`vt-node vt-node--target${item.highlight ? ' vt-node--ink' : ''}`}
                      data-on={done || undefined}
                    >
                      <item.Icon size={13} strokeWidth={2} className="vt-ico" aria-hidden />
                      <Text className="vt-node-label">{item.label}</Text>
                      <span
                        className={`vt-pill${item.highlight ? ' vt-pill--lime' : ''}`}
                        data-on={done || undefined}
                      >
                        {item.tag}
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>
          ) : (
            <>
              <span className="vt-node vt-node--src vt-pos-left" data-target="grow-src" data-on={active || undefined}>
                <TrendingUp size={13} strokeWidth={2.2} className="vt-ico-src" aria-hidden />
                <Text>Main unit</Text>
              </span>

              <div className="vt-col-right">
                {GROWTH_OUTCOMES.map((item, i) => {
                  const done = s.step >= (i === 0 ? 1 : 2);
                  return (
                    <span
                      key={item.id}
                      className={`vt-node vt-node--target${item.highlight ? ' vt-node--ink' : ''}`}
                      data-target={`grow-dst-${item.id}`}
                      data-on={done || undefined}
                    >
                      <item.Icon size={13} strokeWidth={2} className="vt-ico" aria-hidden />
                      <Text className="vt-node-label">{item.label}</Text>
                      <span
                        className={`vt-pill${item.highlight ? ' vt-pill--lime' : ''}`}
                        data-on={done || undefined}
                      >
                        {item.tag}
                      </span>
                    </span>
                  );
                })}
              </div>

              {from &&
                GROWTH_OUTCOMES.map((item, i) => {
                  const to = rect(`grow-dst-${item.id}`);
                  return to ? (
                    <Connector
                      key={item.id}
                      from={right(from)}
                      to={left(to)}
                      route="step"
                      show={active}
                      className={`vt-line vt-line--${i}`}
                    />
                  ) : null;
                })}
            </>
          );
        }}
      </Stage>
    </div>
  );
}

const STORIES = [
  {
    id: 'run',
    title: 'Enter it once. Everything stays updated.',
    summary:
      'Orders, stock, billing, and customer updates stay connected, so your team stops retyping the same details across WhatsApp, spreadsheets, and accounts.',
    Visual: RunBetterStage,
  },
  {
    id: 'decide',
    title: 'See the real numbers before you decide.',
    summary:
      'Sales, inventory, and overdue payments come together automatically, giving you a clear picture without chasing five people for updates.',
    Visual: DecideBetterStage,
  },
  {
    id: 'grow',
    title: 'Build a way of working that grows with you.',
    summary:
      'When your daily routines are clear and easy to follow, training new people or opening a second location stops depending on you being there every hour.',
    Visual: GrowBetterStage,
  },
] as const;

export default function VisualTransformations() {
  return (
    <div className="vt-list">
      {STORIES.map((story, idx) => (
        <article key={story.id} className="vt-row" data-flip={idx === 1 || undefined}>
          <div className="vt-copy">
            <h3 className="vt-title">{story.title}</h3>
            <p className="vt-summary">{story.summary}</p>
          </div>
          <div className="vt-visual">
            <story.Visual />
          </div>
        </article>
      ))}
      <p className="vt-note">
        Illustrative examples showing how connected tools and clear routines work in practice.
      </p>
    </div>
  );
}
