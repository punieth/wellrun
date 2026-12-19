import { useLayoutEffect, useRef, useState } from 'react';
import { Badge, Check, Meter, Stage, Text, type Act } from '../stageshow/kit';
import './partnership-arc.css';

type ArcState = { phase: number };
const START: ArcState = { phase: 0 };
const POSTER: ArcState = { phase: 4 };

async function arcScript(a: Act<ArcState>) {
  await a.wait(650);
  await a.set({ phase: 1 });
  await a.wait(950);
  await a.set({ phase: 2 });
  await a.wait(950);
  await a.set({ phase: 3 });
  await a.wait(950);
  await a.set({ phase: 4 });
  await a.wait(3200);
  await a.set({ phase: 1 });
  await a.wait(800);
}

const LAYERS = [
  {
    code: '01',
    title: 'Understand & simplify the routine',
    detail: 'Map how daily work actually moves and remove duplicate handoffs.',
    tag: 'Business first',
  },
  {
    code: '02',
    title: 'Put practical technology in place',
    detail: 'Connect existing tools, add automation or AI where useful, or build what is missing.',
    tag: 'Right-sized tech',
  },
  {
    code: '03',
    title: 'Train employees until adoption sticks',
    detail: 'Hands-on walkthroughs so your team owns everyday work with confidence.',
    tag: 'Team adoption',
  },
  {
    code: '04',
    title: 'Stay on as your technology partner',
    detail: 'Refine systems as you hire, add lines, or open new locations.',
    tag: 'Ongoing support',
  },
] as const;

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

export default function PartnershipArcStage() {
  const [ref, width] = useSlotWidth();
  const compact = width < 420;

  return (
    <div ref={ref} className="pa-wrap">
      <Stage<ArcState>
        width={width}
        height={compact ? 392 : 386}
        theme="dark"
        initial={START}
        poster={POSTER}
        play="loop"
        script={arcScript}
        className="pa-stage"
      >
        {(s) => {
          const capacity = s.phase === 0 ? 0.2 : s.phase === 1 ? 0.42 : s.phase === 2 ? 0.66 : s.phase === 3 ? 0.86 : 1;
          return (
            <div className="pa-board">
              <div className="pa-head">
                <div className="pa-head-left">
                  <span className="pa-dot" aria-hidden="true" />
                  <Text className="pa-title">How improvements accumulate</Text>
                </div>
                <Badge tone={s.phase >= 4 ? 'success' : 'neutral'} className="pa-badge">
                  {s.phase >= 4 ? 'Compounding' : 'Step by step'}
                </Badge>
              </div>

              <div className="pa-rows">
                {LAYERS.map((layer, idx) => {
                  const active = s.phase > idx;
                  const current = s.phase === idx;
                  return (
                    <div
                      key={layer.code}
                      className="pa-row"
                      data-active={active || undefined}
                      data-current={current || undefined}
                    >
                      <Check
                        on={active}
                        pending={current}
                        size={15}
                        className="pa-check"
                      />
                      <div className="pa-row-copy">
                        <div className="pa-row-top">
                          <Text className="pa-row-title">{layer.title}</Text>
                          {!compact && <span className="pa-row-tag">{layer.tag}</span>}
                        </div>
                        <p className="pa-row-detail">{layer.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pa-meter-foot">
                <div className="pa-meter-head">
                  <Text className="pa-meter-label">Owner capacity freed for growth</Text>
                  <span className="pa-meter-state">
                    {s.phase >= 4 ? 'Team-led · Owner in control' : 'Building steadily'}
                  </span>
                </div>
                <Meter value={capacity} className="pa-meter" />
              </div>
            </div>
          );
        }}
      </Stage>
    </div>
  );
}
