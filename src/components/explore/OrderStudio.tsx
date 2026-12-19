import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Minus, Plus, Check } from 'lucide-react';
import './order-studio.css';

const UNIT_PRICE = 3400;
const INITIAL_STOCK = 12;
const DEFAULT_QTY = 3;
const MIN_QTY = 1;
const MAX_QTY = 8;

type BeatId = 0 | 1 | 2 | 3 | 4 | 5;

interface BeatMeta {
  id: BeatId;
  label: string;
  caption: (qty: number, remaining: number, subtotal: string) => string;
}

const BEATS: BeatMeta[] = [
  {
    id: 0,
    label: 'Distributor',
    caption: () => 'Sunlit electrical distributor. Counter below, owner in a meeting upstairs.',
  },
  {
    id: 1,
    label: 'Counter',
    caption: (qty) =>
      `Employee confirms ${qty} copper ${qty === 1 ? 'coil' : 'coils'} once.`,
  },
  {
    id: 2,
    label: 'Cobalt rack',
    caption: (qty, remaining) =>
      `Availability updates from ${INITIAL_STOCK} to ${remaining}, with ${qty} reserved.`,
  },
  {
    id: 3,
    label: 'Billing',
    caption: (qty, _rem, subtotal) =>
      `Billing drafts ${qty} × ₹3,400 = ${subtotal} subtotal.`,
  },
  {
    id: 4,
    label: 'Customer',
    caption: (qty) =>
      `Customer phone receives "${qty} ${qty === 1 ? 'coil' : 'coils'} confirmed. Pickup at 4 pm."`,
  },
  {
    id: 5,
    label: 'Upstairs',
    caption: () => 'Owner carries on upstairs, uninterrupted.',
  },
];

function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function OrderStudio() {
  const [qty, setQty] = useState<number>(DEFAULT_QTY);
  const [beat, setBeat] = useState<BeatId>(0);
  const [counterConfirmed, setCounterConfirmed] = useState<boolean>(false);
  const [rackUpdated, setRackUpdated] = useState<boolean>(false);
  const [phoneArrived, setPhoneArrived] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [runCount, setRunCount] = useState<number>(0);

  const timersRef = useRef<number[]>([]);

  const remaining = INITIAL_STOCK - qty;
  const subtotal = formatINR(qty * UNIT_PRICE);
  const coilWord = qty === 1 ? 'coil' : 'coils';

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      const isReduced = mq.matches;
      setReducedMotion(isReduced);
      if (isReduced) {
        clearTimers();
        setIsPlaying(false);
        setBeat(5);
        setCounterConfirmed(true);
        setRackUpdated(true);
        setPhoneArrived(true);
      }
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    clearTimers();
    setIsPlaying(true);
    setBeat(0);
    setCounterConfirmed(false);
    setRackUpdated(false);
    setPhoneArrived(false);

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timersRef.current.push(id);
    };

    schedule(() => setBeat(1), 1200);
    schedule(() => setCounterConfirmed(true), 2150);

    schedule(() => setBeat(2), 3400);
    schedule(() => setRackUpdated(true), 4100);

    schedule(() => setBeat(3), 5800);

    schedule(() => setBeat(4), 8000);
    schedule(() => setPhoneArrived(true), 8450);

    schedule(() => {
      setBeat(5);
      setIsPlaying(false);
    }, 10600);

    return () => clearTimers();
  }, [runCount, reducedMotion]);

  const handleReplay = () => {
    if (reducedMotion) return;
    setRunCount((c) => c + 1);
  };

  const handleSelectBeat = (target: BeatId) => {
    clearTimers();
    setIsPlaying(false);
    setBeat(target);
    setCounterConfirmed(target >= 1);
    setRackUpdated(target >= 2);
    setPhoneArrived(target >= 4);
  };

  const handleChangeQty = (next: number) => {
    const clamped = Math.max(MIN_QTY, Math.min(MAX_QTY, next));
    if (clamped === qty) return;
    setQty(clamped);
    if (!isPlaying) {
      setCounterConfirmed(true);
      setRackUpdated(true);
      setPhoneArrived(true);
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    (window as unknown as Record<string, unknown>).__orderStudioJump = (targetBeat: BeatId) => {
      handleSelectBeat(targetBeat);
    };
    return () => {
      delete (window as unknown as Record<string, unknown>).__orderStudioJump;
    };
  });

  const activeCaption = (BEATS[beat] ?? BEATS[0]!).caption(qty, remaining, subtotal);

  if (reducedMotion) {
    return (
      <div className="os-shell" data-testid="order-studio-root" data-reduced-motion="true">
        <div className="mx-auto flex w-full max-w-[1260px] flex-1 flex-col justify-center px-4 py-5 sm:px-8 sm:py-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-display text-lg font-extrabold tracking-[-0.025em] text-ink sm:text-xl">
                One confirmation. Every station updated.
              </h1>
              <p className="text-xs text-ink-muted sm:text-sm">
                Reduced motion view: live order state shown across all physical locations.
              </p>
            </div>
            <QuantityControl qty={qty} onChange={handleChangeQty} />
          </div>

          <div className="os-stage mb-4">
            <picture>
              <source media="(max-width: 767px)" srcSet="/explore/order-studio/mobile-wide.jpg" />
              <img
                src="/explore/order-studio/desktop-wide.jpg"
                alt="Sunlit miniature Indian electrical distributor showing sales counter, copper wire coils in cobalt racking, and owner in an uninterrupted meeting upstairs."
                className="os-plate"
              />
            </picture>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <figure>
              <div className="os-rm-frame">
                <img
                  src="/explore/order-studio/closeup-rack.jpg"
                  alt="Copper wire coils in cobalt racking with live digital shelf display."
                  className="os-plate"
                />
                <div className="os-rack-glow is-lit" aria-hidden="true" />
                <div className="os-screen-rack" data-testid="rm-rack-screen">
                  <div className="os-screen-rack-inner">
                    <div className="os-rack-sku">
                      <span className="os-rack-code">BAY B · COPPER</span>
                      <span className="os-rack-name">Wire Coils</span>
                    </div>
                    <div className="os-rack-metrics">
                      <div className="os-rack-stat">
                        <span className="os-rack-num os-rack-num--muted">{INITIAL_STOCK}</span>
                        <span className="os-rack-num">{remaining}</span>
                        <span className="os-rack-unit">avail</span>
                      </div>
                      <div className="os-rack-stat">
                        <span className="os-rack-num os-rack-num--lime">{qty}</span>
                        <span className="os-rack-unit os-rack-unit--lime">res</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <figcaption className="mt-1.5 text-xs font-medium text-ink-muted">
                Cobalt rack: {INITIAL_STOCK} to {remaining} available, {qty} reserved.
              </figcaption>
            </figure>

            <figure>
              <div className="os-rm-frame">
                <img
                  src="/explore/order-studio/closeup-counter.jpg"
                  alt="Counter billing monitor displaying the live draft subtotal."
                  className="os-plate"
                />
                <div className="os-screen-counter" data-testid="rm-billing-screen">
                  <div className="os-screen-counter-inner">
                    <div className="os-counter-kicker">
                      <span>
                        <span className="os-counter-dot" />
                        Draft bill
                      </span>
                      <span>Counter</span>
                    </div>
                    <div>
                      <div className="os-counter-title">Copper Wire Coils</div>
                      <div className="os-bill-math mt-1">{qty} × ₹3,400</div>
                    </div>
                    <div className="os-bill-total-row">
                      <span className="os-bill-label">Subtotal</span>
                      <span className="os-bill-total">{subtotal}</span>
                    </div>
                  </div>
                </div>
              </div>
              <figcaption className="mt-1.5 text-xs font-medium text-ink-muted">
                Billing: {qty} × ₹3,400 = {subtotal} subtotal.
              </figcaption>
            </figure>

            <figure>
              <div className="os-rm-frame">
                <img
                  src="/explore/order-studio/closeup-phone.jpg"
                  alt="Customer smartphone on counter displaying pickup confirmation message."
                  className="os-plate"
                />
                <div className="os-screen-phone" data-testid="rm-phone-screen">
                  <div className="os-screen-phone-inner">
                    <div className="os-phone-time-wrap">
                      <div className="os-phone-clock">11:42</div>
                      <div className="os-phone-date">Saturday</div>
                    </div>
                    <div className="os-phone-msg is-arrived">
                      <div className="os-phone-sender">
                        <span>Counter</span>
                        <span>Now</span>
                      </div>
                      <div className="os-phone-body">
                        {qty} {coilWord} confirmed. Pickup at 4 pm.
                      </div>
                    </div>
                    <div className="os-phone-bar" aria-hidden="true" />
                  </div>
                </div>
              </div>
              <figcaption className="mt-1.5 text-xs font-medium text-ink-muted">
                Customer phone: &ldquo;{qty} {coilWord} confirmed. Pickup at 4 pm.&rdquo;
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    );
  }

  const isWide = beat === 0 || beat === 5;
  const isCounter = beat === 1 || beat === 3;
  const isRack = beat === 2;
  const isPhone = beat === 4;

  return (
    <div
      className="os-shell"
      data-testid="order-studio-root"
      data-beat={beat}
      data-qty={qty}
      data-playing={isPlaying ? 'true' : 'false'}
    >
      <div className="mx-auto flex w-full max-w-[1260px] flex-1 flex-col justify-center px-3.5 py-4 sm:px-7 sm:py-6">
        <header className="mb-3 flex items-center justify-between gap-2 sm:mb-4">
          <div className="flex items-baseline gap-2.5 whitespace-nowrap">
            <span className="font-display text-lg font-extrabold tracking-[-0.04em] text-brand sm:text-xl">
              wellrun
            </span>
            <span className="hidden text-xs font-medium text-ink-muted sm:inline">
              Order studio
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <QuantityControl qty={qty} onChange={handleChangeQty} />
            <button
              type="button"
              onClick={handleReplay}
              data-testid="replay-btn"
              className="inline-flex h-9 items-center gap-1.5 rounded-[4px] bg-ink px-3 text-xs font-semibold text-cloud transition-colors duration-150 hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Replay</span>
            </button>
          </div>
        </header>

        <section aria-label="Order sequence visual stage" className="os-stage" data-testid="os-stage">
          <div className={`os-shot ${isWide ? 'is-active' : ''} ${beat === 5 ? 'is-settled' : ''}`}>
            <picture>
              <source media="(max-width: 767px)" srcSet="/explore/order-studio/mobile-wide.jpg" />
              <img
                src="/explore/order-studio/desktop-wide.jpg"
                width={1344}
                height={756}
                alt="Sunlit miniature Indian electrical distributor with sales counter in the foreground, copper wire coils in cobalt racking, and the owner upstairs in an uninterrupted meeting."
                className="os-plate"
              />
            </picture>
            <div className="os-upstairs-focus" aria-hidden="true" />
          </div>

          <div className={`os-shot ${isCounter ? 'is-active' : ''}`}>
            <div className="os-camera os-camera--macro os-camera--counter">
              <img
                src="/explore/order-studio/closeup-counter.jpg"
                width={1344}
                height={756}
                alt="Close-up of the oak counter terminal with a copper wire sample beside the employee's hand."
                className="os-plate"
              />

              <div className="os-screen-counter" data-testid="counter-screen">
                <div className="os-screen-counter-inner">
                  {beat === 3 ? (
                    <>
                      <div className="os-counter-kicker">
                        <span>
                          <span className="os-counter-dot" />
                          Draft bill
                        </span>
                        <span>GST ready</span>
                      </div>
                      <div>
                        <div className="os-counter-title">Copper Wire Coils</div>
                        <div className="os-bill-math mt-1" data-testid="billing-math">
                          {qty} × ₹3,400
                        </div>
                      </div>
                      <div className="os-bill-total-row">
                        <span className="os-bill-label">Subtotal</span>
                        <span className="os-bill-total" data-testid="billing-subtotal">
                          {subtotal}
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="os-counter-kicker">
                        <span>Counter order</span>
                        <span>{counterConfirmed ? 'Done' : 'Ready'}</span>
                      </div>
                      <div>
                        <div className="os-counter-title">Copper Wire Coils</div>
                        <div className="os-counter-meta mt-1" data-testid="counter-qty">
                          Qty {qty} · ₹3,400 / coil
                        </div>
                      </div>
                      <div
                        className={`os-counter-btn ${counterConfirmed ? 'is-confirmed' : ''}`}
                        data-testid="counter-confirm-state"
                      >
                        {counterConfirmed ? (
                          <>
                            <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                            <span>Confirmed</span>
                          </>
                        ) : (
                          <span>
                            Confirm {qty} {coilWord}
                          </span>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className={`os-shot ${isRack ? 'is-active' : ''}`}>
            <div className="os-camera os-camera--macro os-camera--rack">
              <img
                src="/explore/order-studio/closeup-rack.jpg"
                width={1344}
                height={756}
                alt="Close-up of copper wire coils in cobalt steel warehouse racking with a digital shelf-edge display strip."
                className="os-plate"
              />
              <div className={`os-rack-glow ${rackUpdated ? 'is-lit' : ''}`} aria-hidden="true" />

              <div className="os-screen-rack" data-testid="rack-screen">
                <div className="os-screen-rack-inner">
                  <div className="os-rack-sku">
                    <span className="os-rack-code">BAY B · COPPER</span>
                    <span className="os-rack-name">Wire Coils</span>
                  </div>
                  <div className="os-rack-metrics">
                    <div className="os-rack-stat">
                      {rackUpdated && (
                        <span className="os-rack-num os-rack-num--muted">{INITIAL_STOCK}</span>
                      )}
                      <span className="os-rack-num" data-testid="rack-available">
                        {rackUpdated ? remaining : INITIAL_STOCK}
                      </span>
                      <span className="os-rack-unit">avail</span>
                    </div>
                    <div className="os-rack-stat">
                      <span
                        className={`os-rack-num ${rackUpdated ? 'os-rack-num--lime' : ''}`}
                        data-testid="rack-reserved"
                      >
                        {rackUpdated ? qty : 0}
                      </span>
                      <span
                        className={`os-rack-unit ${rackUpdated ? 'os-rack-unit--lime' : ''}`}
                      >
                        reserved
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={`os-shot ${isPhone ? 'is-active' : ''}`}>
            <div className="os-camera os-camera--macro os-camera--phone">
              <img
                src="/explore/order-studio/closeup-phone.jpg"
                width={1344}
                height={756}
                alt="Close-up of the customer's smartphone on the oak counter with copper wire racks behind it."
                className="os-plate"
              />

              <div className="os-screen-phone" data-testid="phone-screen">
                <div className="os-screen-phone-inner">
                  <div className="os-phone-time-wrap">
                    <div className="os-phone-clock">11:42</div>
                    <div className="os-phone-date">Saturday</div>
                  </div>

                  <div
                    className={`os-phone-msg ${phoneArrived ? 'is-arrived' : ''}`}
                    data-testid="phone-message"
                  >
                    <div className="os-phone-sender">
                      <span>Counter</span>
                      <span>Now</span>
                    </div>
                    <div className="os-phone-body">
                      {qty} {coilWord} confirmed. Pickup at 4 pm.
                    </div>
                  </div>

                  <div className="os-phone-bar" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-3 flex flex-col gap-3 sm:mt-4">
          <p
            className="font-display text-base font-bold tracking-[-0.02em] text-ink sm:text-lg"
            aria-live="polite"
            data-testid="live-caption"
          >
            {activeCaption}
          </p>

          <nav
            aria-label="Order stations"
            className="grid grid-cols-2 gap-1.5 sm:grid-cols-5 sm:gap-2"
          >
            {[
              {
                id: 1 as BeatId,
                title: '1. Counter',
                detail: `${qty} ${coilWord} confirmed`,
              },
              {
                id: 2 as BeatId,
                title: '2. Cobalt rack',
                detail: `${INITIAL_STOCK} → ${remaining} avail · ${qty} res`,
              },
              {
                id: 3 as BeatId,
                title: '3. Billing',
                detail: `${subtotal} subtotal`,
              },
              {
                id: 4 as BeatId,
                title: '4. Customer',
                detail: 'Pickup at 4 pm',
              },
              {
                id: 5 as BeatId,
                title: '5. Upstairs',
                detail: 'Meeting continues',
              },
            ].map((station) => {
              const isCurrent = beat === station.id;
              const isPast = beat > station.id;
              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => handleSelectBeat(station.id)}
                  data-testid={`station-btn-${station.id}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`os-beat-btn ${isCurrent ? 'is-current' : ''} ${
                    isPast ? 'is-past' : ''
                  } ${station.id === 5 ? 'col-span-2 sm:col-span-1' : ''}`}
                >
                  <span className="block font-display text-xs font-bold text-ink">
                    {station.title}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] text-ink-muted tabular-nums">
                    {station.detail}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}

function QuantityControl({
  qty,
  onChange,
}: {
  qty: number;
  onChange: (next: number) => void;
}) {
  return (
    <div
      className="inline-flex h-9 items-center rounded-[4px] border border-ink/15 bg-white/80 px-1 text-xs font-semibold text-ink"
      role="group"
      aria-label="Order quantity"
    >
      <button
        type="button"
        onClick={() => onChange(qty - 1)}
        disabled={qty <= MIN_QTY}
        aria-label="Decrease copper coils"
        data-testid="qty-dec"
        className="inline-flex h-7 w-7 items-center justify-center rounded-[3px] text-ink transition-colors hover:bg-ink/8 disabled:opacity-30 cursor-pointer disabled:cursor-default"
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <span
        className="min-w-[4.4rem] px-1.5 text-center font-display text-xs font-bold tabular-nums"
        data-testid="qty-value"
      >
        {qty} {qty === 1 ? 'coil' : 'coils'}
      </span>
      <button
        type="button"
        onClick={() => onChange(qty + 1)}
        disabled={qty >= MAX_QTY}
        aria-label="Increase copper coils"
        data-testid="qty-inc"
        className="inline-flex h-7 w-7 items-center justify-center rounded-[3px] text-ink transition-colors hover:bg-ink/8 disabled:opacity-30 cursor-pointer disabled:cursor-default"
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
