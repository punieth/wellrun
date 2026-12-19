import { useLayoutEffect, useRef, useState } from 'react';
import { Stage, Text, type Act } from '../stageshow/kit';
import './partnership-journey.css';

type JourneyBeat = { phase: number };
const J0: JourneyBeat = { phase: 0 };
const J2: JourneyBeat = { phase: 2 };

async function journeyScript(a: Act<JourneyBeat>) {
  await a.wait(650);
  await a.set({ phase: 1 });
  await a.wait(1350);
  await a.set({ phase: 2 });
  await a.wait(3000);
  await a.set({ phase: 0 });
  await a.wait(900);
}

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

const PHASES = [
  {
    tag: 'Start on the floor',
    title: 'Sit with your team',
    detail: 'See how orders, stock, and cash actually move before touching software.',
  },
  {
    tag: 'Make it stick',
    title: 'Build, connect & train',
    detail: 'Put practical tools in place and help your staff use them comfortably.',
  },
  {
    tag: 'Stay in your corner',
    title: 'Evolve as you grow',
    detail: 'Keep improving systems as you hire, add products, or open new units.',
  },
] as const;

export default function PartnershipJourneyStage() {
  const [ref, width] = useSlotWidth();
  const compact = width < 420;

  return (
    <div ref={ref} className="pj-wrap">
      <Stage<JourneyBeat>
        width={width}
        height={compact ? 356 : 292}
        initial={J0}
        poster={J2}
        play="loop"
        script={journeyScript}
        className="pj-stage"
      >
        {(s) => (
          <div className="pj-canvas">
            {/* Architectural progression SVG: same business evolving from tangled paths -> clear floor -> expansion */}
            <div className="pj-diagram" aria-hidden="true">
              <svg
                viewBox="0 0 460 112"
                fill="none"
                className="pj-svg"
                preserveAspectRatio="xMidYMid meet"
              >
                {/* Connecting baseline */}
                <line
                  x1="68"
                  y1="56"
                  x2="392"
                  y2="56"
                  stroke="rgba(245,247,252,0.16)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <line
                  x1="68"
                  y1="56"
                  x2={s.phase >= 2 ? '392' : s.phase === 1 ? '230' : '68'}
                  y2="56"
                  stroke="#C9F36A"
                  strokeWidth="2"
                  className="pj-line-progress"
                />

                {/* Stage 1: Single unit with tangled manual loops */}
                <g opacity={s.phase >= 0 ? 1 : 0.45}>
                  <rect
                    x="28"
                    y="22"
                    width="80"
                    height="68"
                    rx="4"
                    fill="#1D2A3A"
                    stroke={s.phase === 0 ? '#C9F36A' : 'rgba(245,247,252,0.28)'}
                    strokeWidth="1.5"
                  />
                  <path
                    d="M44 46 C58 32, 74 68, 92 44 M46 66 C64 52, 76 76, 92 64"
                    stroke="rgba(245,247,252,0.55)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle cx="68" cy="56" r="4.5" fill="#C9F36A" />
                </g>

                {/* Stage 2: Same unit, clean connected lanes + trained team */}
                <g opacity={s.phase >= 1 ? 1 : 0.42}>
                  <rect
                    x="186"
                    y="18"
                    width="88"
                    height="76"
                    rx="4"
                    fill="#1D2A3A"
                    stroke={s.phase === 1 ? '#C9F36A' : '#174BE8'}
                    strokeWidth="1.75"
                  />
                  <line x1="202" y1="40" x2="258" y2="40" stroke="#174BE8" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="202" y1="56" x2="258" y2="56" stroke="#C9F36A" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="202" y1="72" x2="244" y2="72" stroke="rgba(245,247,252,0.55)" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="202" cy="40" r="3" fill="#F5F7FC" />
                  <circle cx="202" cy="56" r="3" fill="#C9F36A" />
                  <circle cx="202" cy="72" r="3" fill="#F5F7FC" />
                </g>

                {/* Stage 3: Same business expanding cleanly into additional units */}
                <g opacity={s.phase >= 2 ? 1 : 0.35}>
                  <rect
                    x="348"
                    y="14"
                    width="44"
                    height="42"
                    rx="4"
                    fill="#174BE8"
                    stroke="#C9F36A"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="398"
                    y="14"
                    width="36"
                    height="42"
                    rx="4"
                    fill="#1D2A3A"
                    stroke="#C9F36A"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="348"
                    y="62"
                    width="86"
                    height="32"
                    rx="4"
                    fill="#1D2A3A"
                    stroke="rgba(201,243,106,0.55)"
                    strokeWidth="1.5"
                  />
                  <line x1="360" y1="78" x2="420" y2="78" stroke="#C9F36A" strokeWidth="2.2" strokeLinecap="round" />
                </g>
              </svg>
            </div>

            {/* Three lived phases of the relationship */}
            <div className="pj-phases">
              {PHASES.map((item, idx) => {
                const active = s.phase === idx;
                const reached = s.phase >= idx;
                return (
                  <div
                    key={item.tag}
                    className="pj-phase"
                    data-active={active || undefined}
                    data-reached={reached || undefined}
                  >
                    <span className="pj-tag">{item.tag}</span>
                    <Text className="pj-title">{item.title}</Text>
                    <p className="pj-detail">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Stage>
    </div>
  );
}
