import { useEffect, useRef, useState } from 'react';

export type MotionStudy = 'static' | 'fans' | 'monitors' | 'rickshaw' | 'combined';
export type ZoomPreset = 'hero' | 'fans' | 'monitors' | 'rickshaw';

interface LivingMiniatureStageProps {
  initialStudy?: MotionStudy;
  initialZoom?: ZoomPreset;
  ctaHref?: string;
  ctaExternal?: boolean;
}

type Pt = readonly [number, number];
type Quad = readonly [Pt, Pt, Pt, Pt];

interface MonitorSpec {
  name: string;
  quad: Quad;
  kind: 'list' | 'chart' | 'sheet';
  phase: number;
}

// Exact 1319x733 image-space coordinates measured from building-cutout.webp
const MONITORS: readonly MonitorSpec[] = [
  {
    name: 'Front-left desk',
    quad: [
      [535, 541],
      [560, 526],
      [560, 545],
      [535, 561],
    ],
    kind: 'list',
    phase: 0.0,
  },
  {
    name: 'Front-center desk',
    quad: [
      [586, 515],
      [610, 500],
      [610, 520],
      [586, 535],
    ],
    kind: 'chart',
    phase: 1.7,
  },
  {
    name: 'Mid-left desk',
    quad: [
      [600, 407],
      [623, 393],
      [623, 413],
      [600, 427],
    ],
    kind: 'sheet',
    phase: 3.1,
  },
  {
    name: 'Back-center desk',
    quad: [
      [672, 374],
      [693, 361],
      [693, 380],
      [672, 394],
    ],
    kind: 'list',
    phase: 4.5,
  },
  {
    name: 'Mid-right desk',
    quad: [
      [741, 472],
      [763, 459],
      [763, 477],
      [741, 491],
    ],
    kind: 'sheet',
    phase: 2.3,
  },
  {
    name: 'Far-right desk',
    quad: [
      [815, 436],
      [838, 423],
      [838, 442],
      [815, 456],
    ],
    kind: 'chart',
    phase: 5.4,
  },
  {
    name: "Owner's room laptop",
    quad: [
      [680, 141],
      [693, 134],
      [695, 147],
      [682, 154],
    ],
    kind: 'list',
    phase: 0.9,
  },
];

function bilerp(quad: Quad, u: number, v: number): [number, number] {
  const [tl, tr, br, bl] = quad;
  const topX = tl[0] + (tr[0] - tl[0]) * u;
  const topY = tl[1] + (tr[1] - tl[1]) * u;
  const botX = bl[0] + (br[0] - bl[0]) * u;
  const botY = bl[1] + (br[1] - bl[1]) * u;
  return [topX + (botX - topX) * v, topY + (botY - topY) * v];
}

function fillQuadSubrect(
  ctx: CanvasRenderingContext2D,
  quad: Quad,
  u0: number,
  v0: number,
  u1: number,
  v1: number,
  color: string
) {
  const p0 = bilerp(quad, u0, v0);
  const p1 = bilerp(quad, u1, v0);
  const p2 = bilerp(quad, u1, v1);
  const p3 = bilerp(quad, u0, v1);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(p0[0], p0[1]);
  ctx.lineTo(p1[0], p1[1]);
  ctx.lineTo(p2[0], p2[1]);
  ctx.lineTo(p3[0], p3[1]);
  ctx.closePath();
  ctx.fill();
}

function smoothstep(x: number): number {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
}

function computeRickshawState(elapsedSec: number): { progress: number; opacity: number } {
  const cycle = 16.0;
  const t = ((elapsedSec % cycle) + cycle) % cycle;
  if (t < 2.6) return { progress: 0, opacity: 1 };
  if (t < 6.8) {
    const p = smoothstep((t - 2.6) / 4.2);
    const fade = p > 0.72 ? 1 - smoothstep((p - 0.72) / 0.28) : 1;
    return { progress: p, opacity: fade };
  }
  if (t < 9.8) return { progress: 1, opacity: 0 };
  if (t < 14.2) {
    const p = 1 - smoothstep((t - 9.8) / 4.4);
    const fade = p > 0.72 ? 1 - smoothstep((p - 0.72) / 0.28) : 1;
    return { progress: p, opacity: fade };
  }
  return { progress: 0, opacity: 1 };
}

function drawFan(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  angleRad: number,
  rodTopY: number,
  bladeTone: 'light' | 'warm'
) {
  const squashY = 0.48;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1, squashY);
  const trailGrad = ctx.createRadialGradient(0, 0, radius * 0.25, 0, 0, radius);
  trailGrad.addColorStop(0, 'rgba(230, 228, 222, 0.0)');
  trailGrad.addColorStop(0.75, 'rgba(225, 222, 214, 0.11)');
  trailGrad.addColorStop(1, 'rgba(225, 222, 214, 0.0)');
  ctx.fillStyle = trailGrad;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  for (let i = 0; i < 4; i++) {
    const a = angleRad + (i * Math.PI) / 2;
    const cosA = Math.cos(a);
    const sinA = Math.sin(a);
    const px = -sinA;
    const py = cosA;

    const rInner = 4.2;
    const rOuter = radius;
    const wInner = 2.0;
    const wOuter = 3.1;

    const p0x = cx + (cosA * rInner + px * wInner);
    const p0y = cy + (sinA * rInner + py * wInner) * squashY;
    const p1x = cx + (cosA * rOuter + px * wOuter);
    const p1y = cy + (sinA * rOuter + py * wOuter) * squashY;
    const p2x = cx + (cosA * rOuter - px * wOuter);
    const p2y = cy + (sinA * rOuter - py * wOuter) * squashY;
    const p3x = cx + (cosA * rInner - px * wInner);
    const p3y = cy + (sinA * rInner - py * wInner) * squashY;

    const lightDot = -0.65 * cosA - 0.75 * sinA;
    const baseL = bladeTone === 'light' ? 214 : 196;
    const shade = Math.round(baseL + lightDot * 18);
    const r = Math.min(242, Math.max(150, shade + (bladeTone === 'warm' ? 4 : 1)));
    const g = Math.min(240, Math.max(148, shade + (bladeTone === 'warm' ? 1 : 0)));
    const b = Math.min(236, Math.max(142, shade - (bladeTone === 'warm' ? 5 : 2)));

    ctx.fillStyle = 'rgba(42, 46, 52, 0.24)';
    ctx.beginPath();
    ctx.moveTo(p0x, p0y + 1.3);
    ctx.lineTo(p1x, p1y + 1.3);
    ctx.lineTo(p2x, p2y + 1.3);
    ctx.lineTo(p3x, p3y + 1.3);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    ctx.beginPath();
    ctx.moveTo(p0x, p0y);
    ctx.lineTo(p1x, p1y);
    ctx.lineTo(p2x, p2y);
    ctx.lineTo(p3x, p3y);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 252, 0.28)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(p0x, p0y);
    ctx.lineTo(p1x, p1y);
    ctx.stroke();
  }

  ctx.fillStyle = bladeTone === 'light' ? '#9B9A96' : '#857F76';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 1.2, 5.2, 3.0, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = bladeTone === 'light' ? '#C7C6C1' : '#AFA9A0';
  ctx.beginPath();
  ctx.ellipse(cx, cy - 0.2, 4.6, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle =
    bladeTone === 'light' ? 'rgba(138, 136, 132, 0.85)' : 'rgba(116, 108, 98, 0.85)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(cx, rodTopY);
  ctx.lineTo(cx, cy - 1);
  ctx.stroke();
}

function drawMonitors(ctx: CanvasRenderingContext2D, elapsedSec: number) {
  for (const mon of MONITORS) {
    const t = elapsedSec + mon.phase;
    fillQuadSubrect(ctx, mon.quad, 0.04, 0.06, 0.96, 0.94, 'rgba(229, 232, 236, 0.78)');
    fillQuadSubrect(ctx, mon.quad, 0.04, 0.06, 0.96, 0.19, 'rgba(198, 204, 214, 0.82)');

    if (mon.kind === 'list') {
      const activeRow = Math.floor((t * 0.45) % 4);
      for (let r = 0; r < 4; r++) {
        const v0 = 0.27 + r * 0.16;
        const v1 = v0 + 0.09;
        const isActive = r === activeRow;
        fillQuadSubrect(
          ctx,
          mon.quad,
          0.1,
          v0,
          isActive ? 0.86 : 0.72,
          v1,
          isActive ? 'rgba(72, 118, 218, 0.56)' : 'rgba(132, 140, 152, 0.42)'
        );
      }
    } else if (mon.kind === 'sheet') {
      const step = Math.floor((t * 0.65) % 6);
      const col = step % 3;
      const row = Math.floor(step / 3);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const u0 = 0.1 + c * 0.27;
          const u1 = u0 + 0.22;
          const v0 = 0.28 + r * 0.2;
          const v1 = v0 + 0.13;
          const sel = r === row && c === col;
          fillQuadSubrect(
            ctx,
            mon.quad,
            u0,
            v0,
            u1,
            v1,
            sel ? 'rgba(104, 168, 76, 0.56)' : 'rgba(146, 152, 162, 0.36)'
          );
        }
      }
    } else {
      const heights = [0.32, 0.58, 0.42, 0.66] as const;
      for (let b = 0; b < 4; b++) {
        const pulse = 0.12 * Math.sin(t * 1.1 + b * 1.4);
        const baseH = heights[b] ?? 0.4;
        const h = Math.max(0.16, Math.min(0.7, baseH + pulse));
        const u0 = 0.12 + b * 0.2;
        const u1 = u0 + 0.13;
        fillQuadSubrect(
          ctx,
          mon.quad,
          u0,
          0.88 - h,
          u1,
          0.88,
          b === 2 ? 'rgba(56, 108, 224, 0.58)' : 'rgba(124, 134, 150, 0.46)'
        );
      }
    }
  }
}

export default function LivingMiniatureStage({
  initialStudy = 'combined',
  initialZoom = 'hero',
  ctaHref = '/#contact',
  ctaExternal = false,
}: LivingMiniatureStageProps) {
  const [study, setStudy] = useState<MotionStudy>(initialStudy);
  const [zoom, setZoom] = useState<ZoomPreset>(initialZoom);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(true);
  const [fps, setFps] = useState(60);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rickshawElRef = useRef<HTMLImageElement | null>(null);
  const rickshawShadowElRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const s = params.get('study') as MotionStudy | null;
      const z = params.get('zoom') as ZoomPreset | null;
      if (s && ['static', 'fans', 'monitors', 'rickshaw', 'combined'].includes(s)) {
        setStudy(s);
      }
      if (z && ['hero', 'fans', 'monitors', 'rickshaw'].includes(z)) {
        setZoom(z);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [zoom]);

  const showFans = study === 'fans' || study === 'combined';
  const showMonitors = study === 'monitors' || study === 'combined';
  const showRickshaw = study === 'rickshaw' || study === 'combined';
  const isAnimating = study !== 'static' && !paused && !reducedMotion && inView;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const startTs = performance.now();
    let frameCount = 0;
    let fpsTimer = startTs;

    const renderFrame = (now: number) => {
      const elapsedSec = (now - startTs) / 1000;
      ctx.clearRect(0, 0, 1319, 733);

      if (showFans) {
        drawFan(ctx, 655, 72, 36, elapsedSec * 5.0, 44, 'light');
        drawFan(ctx, 255, 275, 31, elapsedSec * 4.4 + 0.9, 232, 'warm');
      }

      if (showMonitors) {
        drawMonitors(ctx, elapsedSec);
      }

      if (showRickshaw && rickshawElRef.current && rickshawShadowElRef.current) {
        const { progress, opacity } = computeRickshawState(elapsedSec);
        const dxPct = ((progress * 112) / 112) * 100;
        const dyPct = ((progress * 56) / 128) * 100;
        rickshawElRef.current.style.transform = `translate3d(${dxPct.toFixed(2)}%, ${dyPct.toFixed(2)}%, 0)`;
        rickshawElRef.current.style.opacity = opacity.toFixed(3);
        rickshawShadowElRef.current.style.transform = `translate3d(${dxPct.toFixed(2)}%, ${dyPct.toFixed(2)}%, 0)`;
        rickshawShadowElRef.current.style.opacity = (opacity * 0.72).toFixed(3);
      }

      frameCount++;
      if (now - fpsTimer >= 800) {
        setFps(Math.round((frameCount * 1000) / (now - fpsTimer)));
        frameCount = 0;
        fpsTimer = now;
      }

      if (isAnimating) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    if (isAnimating) {
      rafId = requestAnimationFrame(renderFrame);
    } else {
      ctx.clearRect(0, 0, 1319, 733);
      if (showFans) {
        drawFan(ctx, 655, 72, 36, 0.35, 44, 'light');
        drawFan(ctx, 255, 275, 31, 0.85, 232, 'warm');
      }
      if (showMonitors) {
        drawMonitors(ctx, 0);
      }
      if (showRickshaw && rickshawElRef.current && rickshawShadowElRef.current) {
        rickshawElRef.current.style.transform = 'translate3d(0%, 0%, 0)';
        rickshawElRef.current.style.opacity = '1';
        rickshawShadowElRef.current.style.transform = 'translate3d(0%, 0%, 0)';
        rickshawShadowElRef.current.style.opacity = '0.72';
      }
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isAnimating, showFans, showMonitors, showRickshaw, zoom]);

  const zoomStyle: React.CSSProperties =
    zoom === 'fans'
      ? { transform: 'scale(2.7)', transformOrigin: '49% 11%' }
      : zoom === 'monitors'
        ? { transform: 'scale(2.55)', transformOrigin: '52% 65%' }
        : zoom === 'rickshaw'
          ? { transform: 'scale(2.85)', transformOrigin: '93% 68%' }
          : { transform: 'scale(1)', transformOrigin: '50% 50%' };

  const activeExtraKb = (showFans ? 2.47 : 0) + (showRickshaw ? 6.79 : 0);

  const miniatureFigure = (
    <div
      ref={stageRef}
      className={
        zoom !== 'hero'
          ? 'mx-auto w-full max-w-[920px] overflow-hidden rounded-[12px] border border-[#17212D]/20 bg-[#F2F2EA] shadow-2xl'
          : 'relative w-full'
      }
    >
      <div
        className="relative aspect-[1319/733] w-full transition-transform duration-300 ease-out"
        style={zoomStyle}
      >
        <img
          src="/explore/bridge/building-shadow.webp"
          width={1319}
          height={733}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-contain mix-blend-multiply select-none"
          style={{
            opacity: 0.96,
            clipPath: zoom === 'hero' ? 'inset(58% 0 0 0)' : undefined,
          }}
        />

        <img
          src="/explore/bridge/building-cutout.webp"
          width={1319}
          height={733}
          alt="Living architectural miniature of an Indian business"
          className="pointer-events-none absolute inset-0 z-[1] h-full w-full object-contain select-none"
          style={
            showRickshaw
              ? {
                  maskImage: 'url(/explore/bridge-motion/rickshaw-cutout-mask.webp)',
                  WebkitMaskImage: 'url(/explore/bridge-motion/rickshaw-cutout-mask.webp)',
                  maskSize: '100% 100%',
                  WebkitMaskSize: '100% 100%',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                }
              : undefined
          }
        />

        {showFans ? (
          <>
            <img
              src="/explore/bridge-motion/fan-upstairs-clean.webp"
              width={80}
              height={42}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute z-[2] select-none"
              style={{
                left: `${(616 / 1319) * 100}%`,
                top: `${(52 / 733) * 100}%`,
                width: `${(80 / 1319) * 100}%`,
                height: `${(42 / 733) * 100}%`,
              }}
            />
            <img
              src="/explore/bridge-motion/fan-front-clean.webp"
              width={64}
              height={36}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute z-[2] select-none"
              style={{
                left: `${(224 / 1319) * 100}%`,
                top: `${(258 / 733) * 100}%`,
                width: `${(64 / 1319) * 100}%`,
                height: `${(36 / 733) * 100}%`,
              }}
            />
          </>
        ) : null}

        {showRickshaw ? (
          <>
            <img
              src="/explore/bridge-motion/rickshaw-bg-patch.webp"
              width={112}
              height={128}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute z-[2] select-none"
              style={{
                left: `${(1156 / 1319) * 100}%`,
                top: `${(406 / 733) * 100}%`,
                width: `${(112 / 1319) * 100}%`,
                height: `${(128 / 733) * 100}%`,
              }}
            />
            <div
              ref={rickshawShadowElRef}
              aria-hidden="true"
              className="pointer-events-none absolute z-[3] will-change-transform"
              style={{
                left: `${(1156 / 1319) * 100}%`,
                top: `${(406 / 733) * 100}%`,
                width: `${(112 / 1319) * 100}%`,
                height: `${(128 / 733) * 100}%`,
                opacity: 0.72,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '16%',
                  top: '72%',
                  width: '82%',
                  height: '24%',
                  borderRadius: '999px',
                  background:
                    'radial-gradient(ellipse at center, rgba(23,33,45,0.42) 0%, rgba(23,33,45,0.16) 55%, rgba(23,33,45,0) 78%)',
                  transform: 'rotate(22deg)',
                }}
              />
            </div>
            <img
              ref={rickshawElRef}
              src="/explore/bridge-motion/rickshaw-sprite.webp"
              width={112}
              height={128}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute z-[4] select-none will-change-transform"
              style={{
                left: `${(1156 / 1319) * 100}%`,
                top: `${(406 / 733) * 100}%`,
                width: `${(112 / 1319) * 100}%`,
                height: `${(128 / 733) * 100}%`,
              }}
            />
          </>
        ) : null}

        <canvas
          ref={canvasRef}
          width={1319}
          height={733}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
        />
      </div>
    </div>
  );

  return (
    <div>
      {/* Dedicated Top R&D Review Bar (NEVER overlaps headline; exists only on /explore/bridge-motion) */}
      <div className="border-b border-[#F5F7FC]/15 bg-[#0F1E4A] text-[#F5F7FC]">
        <div
          className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-2.5 px-5 py-2.5 text-[12.5px] sm:px-8 lg:px-12"
          data-testid="motion-review-bar"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[11px] tracking-wider text-[#C9F36A] uppercase">
              Study
            </span>
            {(
              [
                ['static', 'Static Baseline'],
                ['fans', '1. Ceiling Fans'],
                ['monitors', '2. Desk Monitors'],
                ['rickshaw', '3. Auto-Rickshaw'],
                ['combined', 'Combined Living'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setStudy(id)}
                className={`rounded-[6px] px-2.5 py-1 font-medium transition-colors ${
                  study === id
                    ? 'bg-[#C9F36A] text-[#17212D]'
                    : 'bg-[#F5F7FC]/10 text-[#F5F7FC]/88 hover:bg-[#F5F7FC]/20'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[11px] tracking-wider text-[#F5F7FC]/70 uppercase">
              Inspect
            </span>
            {(
              [
                ['hero', 'Hero View'],
                ['fans', 'Zoom: Fans'],
                ['monitors', 'Zoom: Monitors'],
                ['rickshaw', 'Zoom: Rickshaw'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setZoom(id)}
                className={`rounded-[6px] px-2.5 py-1 font-medium transition-colors ${
                  zoom === id
                    ? 'bg-[#F5F7FC] text-[#17212D]'
                    : 'bg-[#F5F7FC]/10 text-[#F5F7FC]/82 hover:bg-[#F5F7FC]/20'
                }`}
              >
                {label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="ml-1 rounded-[6px] border border-[#F5F7FC]/30 px-2.5 py-1 font-medium text-[#F5F7FC] hover:bg-[#F5F7FC]/12"
            >
              {paused ? 'Resume' : 'Pause'}
            </button>

            <span className="ml-2 hidden font-mono text-[11px] text-[#F5F7FC]/75 xl:inline">
              +{activeExtraKb.toFixed(1)} KB · {isAnimating ? `${fps} fps` : 'paused'} ·{' '}
              {reducedMotion ? 'reduced-motion' : inView ? 'in-view' : 'offscreen-paused'}
            </span>
          </div>
        </div>
      </div>

      {zoom === 'hero' ? (
        /* Full Direction A Hero Composition */
        <section className="relative overflow-x-clip bg-[#F2F2EA]" aria-label="Living Miniature Hero">
          <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
            <div className="absolute inset-x-0 top-0 h-[495px] bg-[#174BE8] lg:h-[490px]" />
            <div className="absolute inset-x-0 top-[495px] bottom-0 bg-[#F2F2EA] lg:top-[490px]" />
          </div>

          <div className="relative z-[1] mx-auto grid w-full max-w-[1360px] grid-cols-1 items-start px-5 pt-8 pb-12 sm:px-8 lg:px-12 lg:pt-[58px] lg:pb-[84px]">
            <div className="relative z-[3] max-w-[680px] lg:col-start-1 lg:row-start-1 lg:pt-2">
              <h1
                className="font-extrabold text-[#F5F7FC]"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.9rem, 3.25vw, 3.35rem)',
                  lineHeight: 1.11,
                  letterSpacing: '-0.018em',
                  wordSpacing: '0.015em',
                }}
              >
                <span className="block">Spend less time</span>
                <span className="block">running your business.</span>
                <span className="block">
                  Spend more time <span className="whitespace-nowrap text-[#C9F36A]">growing it.</span>
                </span>
              </h1>

              <p
                className="mt-5 max-w-[38ch] text-[#F5F7FC]/91"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(0.96rem, 1.08vw, 1.07rem)',
                  lineHeight: 1.62,
                }}
              >
                Your technology partner for simpler operations, more productive teams and better
                business&nbsp;decisions.
              </p>

              <div className="mt-7">
                <a
                  href={ctaHref}
                  target={ctaExternal ? '_blank' : undefined}
                  rel={ctaExternal ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[7px] bg-[#C9F36A] px-[26px] py-3 text-[15px] font-semibold text-[#17212D] transition-[background-color,transform] duration-150 hover:bg-[#B8E74F] active:scale-[0.98] sm:w-auto"
                >
                  Talk about your business
                </a>
              </div>
            </div>

            <div className="relative z-[2] mt-8 w-full lg:col-start-1 lg:row-start-1 lg:mt-[126px] lg:mr-[-24px] lg:w-[clamp(660px,63vw,950px)] lg:justify-self-end">
              {miniatureFigure}
            </div>
          </div>
        </section>
      ) : (
        /* Enlarged Inspection Loupe View — fills viewport cleanly for frame-by-frame motion evaluation */
        <section className="min-h-[calc(100dvh-120px)] bg-[#141D29] px-5 py-7">
          {miniatureFigure}
        </section>
      )}
    </div>
  );
}
