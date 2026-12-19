import { useEffect, useRef, useState } from 'react';

interface ShopStory {
  id: string;
  label: string;
  shortLabel: string;
  headline: string;
  detail: string;
  capabilities: string;
  /** Desktop pointer X center (%) aligned under each storefront on commercial-street.webp */
  desktopX: number;
  /** Mobile horizontal pan (%) for close-up camera framing on a 215%-wide street canvas */
  mobilePan: number;
}

const SHOPS: ShopStory[] = [
  {
    id: 'jewellery',
    label: 'Jewellery showroom',
    shortLabel: 'Jewellery',
    headline: 'Counter staff answer customers without calling the back office.',
    detail:
      'Billing, daily metal rates, and showroom stock stay connected across counters so your team checks availability and closes a sale in one conversation.',
    capabilities: 'Process cleanup · Connecting existing software · Live stock visibility',
    desktopX: 19,
    mobilePan: 0,
  },
  {
    id: 'clothing',
    label: 'Clothing retailer',
    shortLabel: 'Clothing',
    headline: 'Branches coordinate stock before fast-moving sizes run out.',
    detail:
      'Store sales, godown stock, and supplier reorders talk to each other automatically instead of relying on end-of-week phone calls and spreadsheets.',
    capabilities: 'Software integration · Automated reorder alerts · Multi-branch visibility',
    desktopX: 40,
    mobilePan: 18,
  },
  {
    id: 'salon',
    label: 'Salon & service team',
    shortLabel: 'Salon',
    headline: 'Routine bookings and client reminders run quietly in the background.',
    detail:
      'Practical AI handles repeat enquiries, appointment confirmations, and follow-ups so your front desk focuses on the client sitting in front of them.',
    capabilities: 'Practical AI · Automated communication · Better customer experience',
    desktopX: 60,
    mobilePan: 36,
  },
  {
    id: 'furniture',
    label: 'Furniture studio',
    shortLabel: 'Furniture',
    headline: 'Custom orders stay on schedule from quotation to delivery.',
    detail:
      'When off-the-shelf software does not fit made-to-order work, we build focused custom tools to track materials, workshop progress, and real order margins.',
    capabilities: 'Custom software · Process improvement · Clearer owner decisions',
    desktopX: 81,
    mobilePan: 54,
  },
];

const HEADER_OFFSET = 64;

export default function World2Street() {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;

    const syncFromScroll = () => {
      rafId = 0;
      const runway = runwayRef.current;
      const sticky = stickyRef.current;
      if (!runway || !sticky) return;

      const scrollable = runway.offsetHeight - sticky.offsetHeight;
      if (scrollable <= 16) return;

      const rect = runway.getBoundingClientRect();
      const scrolled = HEADER_OFFSET - rect.top;
      const progress = Math.min(1, Math.max(0, scrolled / scrollable));
      const nextIdx = Math.min(SHOPS.length - 1, Math.floor(progress * SHOPS.length));

      setActive((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncFromScroll);
      }
    };

    syncFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const current = SHOPS[active] ?? SHOPS[0]!;

  const selectShop = (idx: number) => {
    setActive(idx);

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const runway = runwayRef.current;
    const sticky = stickyRef.current;
    if (reduced || !runway || !sticky) return;

    const scrollable = runway.offsetHeight - sticky.offsetHeight;
    if (scrollable <= 16) return;

    const runwayTop = window.scrollY + runway.getBoundingClientRect().top;
    const targetProgress = (idx + 0.5) / SHOPS.length;
    const targetY = Math.max(0, runwayTop - HEADER_OFFSET + targetProgress * scrollable);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="capabilities"
      className="w2-street scroll-mt-16"
      aria-labelledby="w2-street-heading"
    >
      <div className="w2-wrap">
        <div className="w2-street-head">
          <div>
            <p className="w2-eyebrow">Understand the business first. Apply technology second.</p>
            <h2 id="w2-street-heading" className="w2-h2">
              What could work better in your business?
            </h2>
          </div>
          <p className="w2-lead">
            Every business has its own bottlenecks. We simplify the routine first, then connect
            existing tools, automate repetitive work, apply practical AI, or build custom software
            where standard products fall short.
          </p>
        </div>
      </div>

      {/* Sticky scroll-driven runway: scrolling smoothly advances through all 4 establishments */}
      <div ref={runwayRef} className="w2-street-runway">
        <div ref={stickyRef} className="w2-street-sticky">
          <div className="w2-wrap">
            {/* Visual centrepiece: full-brightness floating street on desktop, camera-panned close-up on mobile */}
            <div className="w2-street-stage" data-active-shop={current.id}>
              <div className="w2-street-media">
                <div className="w2-street-viewport">
                  <div
                    className="w2-street-track"
                    style={{ ['--mobile-pan' as string]: `-${current.mobilePan}%` }}
                  >
                    <img
                      src="/images/commercial-street.webp"
                      alt="Architectural scale model of an Indian commercial street showing a jewellery showroom, clothing boutique, salon, and furniture studio"
                      width="1251"
                      height="669"
                      loading="eager"
                      decoding="sync"
                      className="w2-street-img"
                    />
                  </div>
                </div>

                {/* Desktop subtle architectural pointer line aligned under the active storefront */}
                <div className="w2-street-rail" aria-hidden="true">
                  <div
                    className="w2-street-indicator"
                    style={{ left: `${current.desktopX}%` }}
                  />
                </div>
              </div>

              {/* Clean shop selector directly anchored beneath the street */}
              <div className="w2-shop-nav" role="tablist" aria-label="Example Indian businesses">
                {SHOPS.map((shop, idx) => {
                  const isSelected = idx === active;
                  return (
                    <button
                      key={shop.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      data-testid={`shop-tab-${shop.id}`}
                      onClick={() => selectShop(idx)}
                      className={`w2-shop-btn ${isSelected ? 'is-active' : ''}`}
                    >
                      <span className="w2-shop-full">{shop.label}</span>
                      <span className="w2-shop-short">{shop.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Focused single-story readout paired with the active storefront */}
            <div className="w2-street-story" role="tabpanel" aria-live="polite">
              <div className="w2-story-main">
                <h3 className="w2-story-title">{current.headline}</h3>
                <p className="w2-story-body">{current.detail}</p>
              </div>
              <div className="w2-story-meta">
                <span className="w2-story-meta-label">What we apply here</span>
                <p className="w2-story-meta-val">{current.capabilities}</p>
                <p className="w2-story-note">
                  The same capabilities apply across trading, manufacturing, retail, and service
                  businesses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
