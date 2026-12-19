import { useState } from 'react';

type ViewId = 'factory' | 'trading';

const VIEWS: Record<
  ViewId,
  {
    tab: string;
    src: string;
    alt: string;
    captionTitle: string;
    captionText: string;
  }
> = {
  factory: {
    tab: 'Workshop & factory',
    src: '/explore/wellrun-manufacturing-miniature.jpg',
    alt: 'Isometric architectural cutaway of an Indian manufacturing workshop, office floor, dispatch racks, and upstairs owner cabin',
    captionTitle: 'Shopfloor, office, and dispatch working off the same picture',
    captionText:
      'Production, billing, and loading stay in sync without staff running up and down stairs to confirm what is ready.',
  },
  trading: {
    tab: 'Trading & distribution',
    src: '/explore/order-studio/desktop-wide.jpg',
    alt: 'Isometric architectural cutaway of an Indian trading counter, stocked godown racks, dispatch bay, and upstairs office',
    captionTitle: 'Counter, godown, and accounts moving together',
    captionText:
      'Enquiries at the front desk, stock on the racks, and dispatch at the bay stay connected without re-entering the same order three times.',
  },
};

export default function World1Operations() {
  const [active, setActive] = useState<ViewId>('factory');
  const current = VIEWS[active];

  return (
    <section id="operations" className="w1-ops scroll-mt-16" aria-labelledby="w1-ops-heading">
      <div className="w1-wrap">
        <div className="w1-ops-head">
          <div>
            <h2 id="w1-ops-heading" className="w1-h2">
              Understand the business first. Apply technology second.
            </h2>
            <p className="w1-lead">
              We sit with your counter staff, billing desk, and store room to see how work actually
              moves on a busy afternoon. Then we simplify the routine and bring in the right tools
              quietly behind it.
            </p>
          </div>

          <div role="tablist" aria-label="Business environments" className="w1-switch">
            {(['factory', 'trading'] as ViewId[]).map((id) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active === id}
                onClick={() => setActive(id)}
                className="w1-tab"
                data-testid={`ops-tab-${id}`}
              >
                {VIEWS[id].tab}
              </button>
            ))}
          </div>
        </div>

        <figure className="w1-ops-stage">
          <div className="w1-ops-media">
            {(['factory', 'trading'] as ViewId[]).map((id) => (
              <img
                key={id}
                src={VIEWS[id].src}
                alt={VIEWS[id].alt}
                width={1344}
                height={756}
                loading="eager"
                decoding="sync"
                className="w1-ops-img"
                data-active={active === id ? 'true' : 'false'}
              />
            ))}
          </div>
          <figcaption className="w1-ops-cap" aria-live="polite">
            <strong>{current.captionTitle}</strong>
            <span>{current.captionText}</span>
          </figcaption>
        </figure>

        <div className="w1-pillars">
          <div className="w1-pillar">
            <h3>Simplify existing routines</h3>
            <p>
              Often the sharpest improvement is removing a duplicate register or unnecessary
              approval your team stopped questioning years ago.
            </p>
          </div>
          <div className="w1-pillar">
            <h3>Connect tools, automate &amp; apply AI</h3>
            <p>
              We link the tools your staff already use, automate repetitive follow-ups, and build
              lightweight software only where standard tools fall short.
            </p>
          </div>
          <div className="w1-pillar">
            <h3>Build staff independence</h3>
            <p>
              Nothing is dropped from above. We work hands-on with your team on real daily orders
              until they run the cleaner routine comfortably without you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
