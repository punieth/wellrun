import { useEffect, useRef, useState } from 'react';

interface GrowthStage {
  id: string;
  label: string;
  title: string;
  body: string;
}

const STAGES: GrowthStage[] = [
  {
    id: 'stage-1',
    label: 'Single store',
    title: 'We start with one real bottleneck on your floor.',
    body: 'Before changing any software, we sit with your team, watch how daily orders and enquiries move, and simplify the one routine slowing everyone down.',
  },
  {
    id: 'stage-2',
    label: 'Growing team',
    title: 'Your systems adapt as more people share the work.',
    body: 'When new staff join and responsibilities split across counters or an upstairs office, we adjust your tools and workflows so daily work stays organised without coming back to you.',
  },
  {
    id: 'stage-3',
    label: 'Second location',
    title: 'New branches plug into the same reliable foundation.',
    body: 'Whether you add a second showroom, a new product line, or a larger workshop, we stay alongside you to connect locations and give you clear visibility across the whole business.',
  },
];

const HEADER_OFFSET = 64;

export default function World2Evolution() {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setStage(2);
      return;
    }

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
      const nextStage = Math.min(STAGES.length - 1, Math.floor(progress * STAGES.length));

      setStage((prev) => (prev === nextStage ? prev : nextStage));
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

  const current = STAGES[stage] ?? STAGES[0]!;

  const selectStage = (idx: number) => {
    setStage(idx);

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const runway = runwayRef.current;
    const sticky = stickyRef.current;
    if (reduced || !runway || !sticky) return;

    const scrollable = runway.offsetHeight - sticky.offsetHeight;
    if (scrollable <= 16) return;

    const runwayTop = window.scrollY + runway.getBoundingClientRect().top;
    const targetProgress = (idx + 0.5) / STAGES.length;
    const targetY = Math.max(0, runwayTop - HEADER_OFFSET + targetProgress * scrollable);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="partnership"
      className="w2-evo scroll-mt-16"
      aria-labelledby="w2-evo-heading"
    >
      {/* Sticky scroll-driven runway: scrolling evolves the corner business from Stage 1 to Stage 3 */}
      <div ref={runwayRef} className="w2-evo-runway">
        <div ref={stickyRef} className="w2-evo-sticky">
          <div className="w2-wrap">
            <div className="w2-evo-grid">
              {/* Left: Pixel-locked architectural growth canvas (single building evolving in place) */}
              <div className="w2-evo-visual" data-stage={stage + 1}>
                <div className="w2-evo-canvas">
                  {/* Stage 1 base: original brick-and-teak corner shopfront (always anchored) */}
                  <img
                    src="/images/evo-stage-1.webp"
                    alt="Single-storey Indian corner business with brick and teak storefront"
                    width="594"
                    height="385"
                    loading="eager"
                    decoding="sync"
                    className="w2-evo-layer w2-evo-s1"
                  />
                  {/* Stage 2 layer: vertical architectural rise revealing the glass upstairs office */}
                  <img
                    src="/images/evo-stage-2.webp"
                    alt="The same corner business expanded vertically with a bright glass upstairs office"
                    width="594"
                    height="385"
                    loading="eager"
                    decoding="sync"
                    aria-hidden={stage < 1}
                    className={`w2-evo-layer w2-evo-s2 ${stage >= 1 ? 'is-revealed' : ''}`}
                  />
                  {/* Stage 3 layer: horizontal architectural extension revealing the skybridge and second showroom */}
                  <img
                    src="/images/evo-stage-3.webp"
                    alt="The same business connected by a glass bridge to a neighbouring second showroom"
                    width="594"
                    height="385"
                    loading="eager"
                    decoding="sync"
                    aria-hidden={stage < 2}
                    className={`w2-evo-layer w2-evo-s3 ${stage >= 2 ? 'is-revealed' : ''}`}
                  />
                </div>

                {/* Quiet chapter controls directly beneath the building */}
                <div className="w2-evo-controls" role="tablist" aria-label="Stages of business growth">
                  {STAGES.map((item, idx) => {
                    const isSelected = idx === stage;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        data-testid={`evo-tab-${idx + 1}`}
                        onClick={() => selectStage(idx)}
                        className={`w2-evo-btn ${isSelected ? 'is-active' : ''}`}
                      >
                        <span className="w2-evo-dot" aria-hidden="true" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Editorial partnership copy evolving cleanly with the building */}
              <div className="w2-evo-copy">
                <p className="w2-eyebrow">Long-term partnership</p>
                <h2 id="w2-evo-heading" className="w2-h2">
                  As your business grows, we grow with you.
                </h2>
                <p className="w2-lead">
                  Technology is not a one-time installation. We stay alongside you as your team
                  expands, your routines change, and new locations open.
                </p>

                <div className="w2-evo-readout" role="tabpanel" aria-live="polite">
                  <div className="w2-evo-stage-tag">{current.label}</div>
                  <h3 className="w2-evo-stage-title">{current.title}</h3>
                  <p className="w2-evo-stage-body">{current.body}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
