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
  /** Mobile horizontal pan (%) for close-up camera framing on a 220%-wide street canvas */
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

export default function World2Street() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  const [userLocked, setUserLocked] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setInView(true);
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || userLocked) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SHOPS.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [inView, userLocked]);

  const current = SHOPS[active] ?? SHOPS[0]!;

  const selectShop = (idx: number) => {
    setActive(idx);
    setUserLocked(true);
  };

  return (
    <section
      ref={sectionRef}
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

        {/* Visual centrepiece: full-brightness floating street on desktop, camera-panned close-up on mobile */}
        <div className="w2-street-stage" data-active-shop={current.id}>
          <div className="w2-street-viewport">
            <div
              className="w2-street-track"
              style={{ ['--mobile-pan' as string]: `-${current.mobilePan}%` }}
            >
              <img
                src="/explore/world-2/commercial-street.webp"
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
    </section>
  );
}
