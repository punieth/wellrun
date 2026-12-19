import { useEffect, useRef, useState } from 'react';
import './hardware-counter.css';

const INITIAL_STOCK = 24;
const PRICE_PER_SHEET = 1200;

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

type CounterPhase = 'idle' | 'allocating' | 'billed' | 'replied';

// Varied natural ply edge shades so the stack reads as real stacked 8x4 plywood sheets
const LEFT_TONES = ['#C89A64', '#BA8B56', '#CFA26C', '#B48450', '#C3945E', '#BD8E58'];
const RIGHT_TONES = ['#8F6439', '#835931', '#976B40', '#7D542D', '#8B6036', '#855A32'];

function PlySheet8x4({
  y,
  isTop,
  index,
}: {
  y: number;
  isTop: boolean;
  index: number;
}) {
  // Rectangular 8x4 (2:1) isometric plywood proportions:
  // Long edge (8ft): (36, 134) -> (316, 224)  [dx=280, dy=90]
  // Short edge (4ft): (316, 224) -> (474, 152) [dx=158, dy=-72]
  // Back corner: (194, 62)
  const h = 6.2;
  const leftFill = LEFT_TONES[index % LEFT_TONES.length];
  const rightFill = RIGHT_TONES[index % RIGHT_TONES.length];

  return (
    <g transform={`translate(0, ${y})`}>
      {/* Long 8ft front-left laminated edge */}
      <polygon
        points={`36,134 316,224 316,${224 + h} 36,${134 + h}`}
        fill={leftFill}
        stroke="#6E4B2A"
        strokeWidth="0.5"
      />
      {/* Fine veneer glue line */}
      <line
        x1="36"
        y1={134 + 3.1}
        x2="316"
        y2={224 + 3.1}
        stroke="#4E3219"
        strokeOpacity="0.46"
        strokeWidth="0.65"
      />

      {/* Short 4ft front-right laminated edge (shaded) */}
      <polygon
        points={`316,224 474,152 474,${152 + h} 316,${224 + h}`}
        fill={rightFill}
        stroke="#593B20"
        strokeWidth="0.5"
      />
      <line
        x1="316"
        y1={224 + 3.1}
        x2="474"
        y2={152 + 3.1}
        stroke="#3E2612"
        strokeOpacity="0.5"
        strokeWidth="0.65"
      />

      {/* Top 8x4 wood-grain veneer face */}
      {isTop ? (
        <>
          <polygon
            points="194,62 474,152 316,224 36,134"
            fill="url(#ply8x4Top)"
            stroke="#946940"
            strokeWidth="0.75"
          />
          {/* Fine irregular wood grain running along the 8ft length */}
          <g stroke="#7E532B" fill="none" strokeLinecap="round">
            <path d="M68,125 C140,148 212,174 302,202" strokeOpacity="0.22" strokeWidth="1.0" />
            <path d="M90,115 C166,138 238,165 328,192" strokeOpacity="0.18" strokeWidth="0.85" />
            <path d="M114,104 C184,126 268,153 354,180" strokeOpacity="0.24" strokeWidth="1.1" />
            <path d="M138,93 C214,118 292,140 378,169" strokeOpacity="0.16" strokeWidth="0.8" />
            <path d="M162,82 C238,105 316,132 404,158" strokeOpacity="0.22" strokeWidth="1.0" />
            <path d="M184,72 C264,97 344,122 432,149" strokeOpacity="0.17" strokeWidth="0.9" />
            {/* Subtle natural wood knot oval */}
            <ellipse
              cx="262"
              cy="146"
              rx="13"
              ry="4.2"
              transform="rotate(17.8 262 146)"
              strokeOpacity="0.24"
              strokeWidth="0.9"
            />
          </g>
          {/* Crisp top edge catch-light */}
          <line
            x1="36"
            y1="134"
            x2="316"
            y2="224"
            stroke="#FFF8EC"
            strokeOpacity="0.48"
            strokeWidth="1.1"
          />
          <line
            x1="316"
            y1="224"
            x2="474"
            y2="152"
            stroke="#FFF4E0"
            strokeOpacity="0.26"
            strokeWidth="0.9"
          />
        </>
      ) : null}
    </g>
  );
}

export default function HardwareCounterDemo() {
  const [qty, setQty] = useState(6);
  const [phase, setPhase] = useState<CounterPhase>('idle');
  const [displayStock, setDisplayStock] = useState(INITIAL_STOCK);
  const [reducedMotion, setReducedMotion] = useState(false);

  const runIdRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  const totalAmount = qty * PRICE_PER_SHEET;
  const isStarted = phase !== 'idle';
  const isBilled = phase === 'billed' || phase === 'replied';
  const isReplied = phase === 'replied';
  const sheetWord = qty === 1 ? 'sheet' : 'sheets';

  const clearScheduled = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
      clearScheduled();
    };
  }, []);

  const schedule = (fn: () => void, delayMs: number, runId: number) => {
    const id = window.setTimeout(() => {
      if (runIdRef.current !== runId) return;
      fn();
    }, delayMs);
    timersRef.current.push(id);
  };

  const runConfirmSequence = (targetQty: number, resetFirst: boolean) => {
    clearScheduled();
    const runId = ++runIdRef.current;
    const targetStock = INITIAL_STOCK - targetQty;

    if (reducedMotion) {
      if (resetFirst) {
        setPhase('idle');
        setDisplayStock(INITIAL_STOCK);
      } else {
        setDisplayStock(targetStock);
        setPhase('replied');
      }
      return;
    }

    const startOffset = resetFirst ? 140 : 0;

    if (resetFirst) {
      setPhase('idle');
      setDisplayStock(INITIAL_STOCK);
    }

    // Step 1: Allocate stock sheet-by-sheet (~360ms total so every sheet lowers visibly)
    const allocDuration = 360;
    const stepMs = Math.max(28, Math.round(allocDuration / targetQty));

    schedule(() => {
      setPhase('allocating');
    }, startOffset, runId);

    for (let i = 1; i <= targetQty; i += 1) {
      schedule(() => {
        setDisplayStock(INITIAL_STOCK - i);
      }, startOffset + i * stepMs, runId);
    }

    const stockDoneAt = startOffset + targetQty * stepMs;

    // Step 2: Bill appears right after stock settles
    schedule(() => {
      setPhase('billed');
    }, stockDoneAt + 80, runId);

    // Step 3: Outgoing WhatsApp reply transitions cleanly in quick succession (total < 1s)
    schedule(() => {
      setPhase('replied');
    }, stockDoneAt + 240, runId);
  };

  const handleQtyChange = (delta: number) => {
    const next = Math.max(2, Math.min(12, qty + delta));
    if (next === qty) return;
    clearScheduled();
    runIdRef.current += 1;
    setQty(next);
    setPhase('idle');
    setDisplayStock(INITIAL_STOCK);
  };

  const handleMainButton = () => {
    if (!isStarted) {
      runConfirmSequence(qty, false);
    } else {
      runConfirmSequence(qty, true);
    }
  };

  // Every sheet decremented visibly lowers the grounded 8x4 stack by 1 ply layer (zero floating ghost)
  const visibleLayers = Math.max(6, displayStock - 6);
  const layerStep = 5.6;
  const baseY = 96;

  return (
    <section
      id="how-we-help"
      className="hc-section scroll-mt-16"
      aria-labelledby="hc-heading"
    >
      <div className="hc-wrap">
        <div className="hc-head">
          <h2 id="hc-heading" className="hc-title">
            How many times does your team enter the same order?
          </h2>
          <p className="hc-lead">Try changing the quantity, then confirm the order.</p>
        </div>

        <div className="hc-studio" data-testid="hardware-counter-demo">
          {/* Grounded 8x4 Plywood Stack + Overlapping Physical Digital Stock Readout */}
          <div className="hc-physical">
            <svg
              viewBox="0 10 510 326"
              className="hc-ply-svg"
              role="img"
              aria-label={`Grounded stack of 8 by 4 foot 18 mm plywood sheets with ${displayStock} sheets in stock`}
            >
              <defs>
                <linearGradient id="ply8x4Top" x1="8%" y1="12%" x2="92%" y2="88%">
                  <stop offset="0%" stopColor="#E6C596" />
                  <stop offset="52%" stopColor="#D6AC76" />
                  <stop offset="100%" stopColor="#C1915B" />
                </linearGradient>
                <radialGradient id="plyFloorShadow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#17212D" stopOpacity="0.28" />
                  <stop offset="68%" stopColor="#17212D" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#17212D" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Grounded optical floor shadow */}
              <ellipse cx="262" cy="254" rx="228" ry="48" fill="url(#plyFloorShadow)" />
              <polygon
                points="34,236 316,328 478,254 194,164"
                fill="#17212D"
                fillOpacity="0.11"
              />

              {/* Grounded stack of 8x4 plywood sheets — lowers 1 layer per sheet allocated, zero ghost layers */}
              {Array.from({ length: visibleLayers }).map((_, i) => {
                const y = baseY - i * layerStep;
                return (
                  <PlySheet8x4
                    key={i}
                    y={y}
                    index={i}
                    isTop={i === visibleLayers - 1}
                  />
                );
              })}
            </svg>

            {/* Small freestanding physical digital stock readout overlapping lower edge */}
            <div className="hc-readout" aria-live="polite">
              <span className="hc-readout-label">
                In
                <br />
                stock
              </span>
              <span
                className="hc-readout-num"
                data-allocated={isStarted ? 'true' : 'false'}
                data-testid="stock-count"
              >
                {displayStock}
              </span>
              <span
                className="hc-readout-delta"
                data-visible={isStarted ? 'true' : 'false'}
                aria-hidden={!isStarted}
              >
                -{qty}
              </span>
            </div>
          </div>

          {/* Inline Order Line + Single Action + Full-Contrast Estimate/Bill + Incoming/Outgoing WhatsApp */}
          <div className="hc-counter">
            <div className="hc-order-row">
              <span className="hc-order-item">18 mm plywood · ₹1,200 a sheet</span>
              <div className="hc-stepper" aria-label="Order quantity">
                <button
                  type="button"
                  className="hc-step-btn"
                  onClick={() => handleQtyChange(-1)}
                  disabled={qty <= 2}
                  aria-label="Decrease sheets"
                >
                  -
                </button>
                <span className="hc-step-val" data-testid="qty-value">
                  {qty}
                </span>
                <button
                  type="button"
                  className="hc-step-btn"
                  onClick={() => handleQtyChange(1)}
                  disabled={qty >= 12}
                  aria-label="Increase sheets"
                >
                  +
                </button>
              </div>
            </div>

            <div className="hc-action-bill">
              <button
                type="button"
                className="hc-main-btn"
                data-confirmed={isStarted ? 'true' : 'false'}
                onClick={handleMainButton}
                data-testid="confirm-order-btn"
              >
                {isStarted ? 'Replay order' : 'Confirm order'}
              </button>

              <div className="hc-bill-type" data-billed={isBilled ? 'true' : 'false'}>
                <div className="hc-bill-caption" data-testid="bill-caption">
                  {isBilled ? `Bill · ${qty} x ₹1,200` : `Estimate · ${qty} x ₹1,200`}
                </div>
                <div className="hc-bill-total" data-testid="bill-total">
                  {formatINR(totalAmount)}
                </div>
              </div>
            </div>

            {/* Single stable-height WhatsApp bubble slot: warm white incoming -> green outgoing */}
            <div className="hc-wa-slot" aria-live="polite" data-testid="wa-message">
              <div
                className="hc-wa-bubble hc-wa-bubble--in"
                data-active={!isReplied ? 'true' : 'false'}
                aria-hidden={isReplied}
              >
                <div className="hc-wa-label hc-wa-label--in">Customer · WhatsApp</div>
                <p className="hc-wa-text">
                  Can you send {qty} {sheetWord} of 18 mm ply today?
                </p>
              </div>

              <div
                className="hc-wa-bubble hc-wa-bubble--out"
                data-active={isReplied ? 'true' : 'false'}
                aria-hidden={!isReplied}
              >
                <div className="hc-wa-label hc-wa-label--out">WhatsApp confirmation</div>
                <p className="hc-wa-text">
                  Order confirmed: {qty} {sheetWord} of 18 mm plywood ({formatINR(totalAmount)}).
                  Ready for dispatch today.
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="hc-closing">
          Your team enters it once. Nobody has to copy it into three places.
        </p>
      </div>
    </section>
  );
}
