import { useState } from 'react';
import './partner-messages.css';

type ExampleId = 'payments' | 'summary';

export default function PartnerMessageExamples() {
  const [active, setActive] = useState<ExampleId>('payments');
  const [matched, setMatched] = useState(false);

  return (
    <section
      id="see-it-work"
      className="pm-section scroll-mt-16"
      aria-label="Everyday business updates"
    >
      <div className="pm-wrap">
        <div className="pm-grid">
          {/* Left column: compact switch + owner question headline + 1-sentence improvement */}
          <div>
            <div role="tablist" aria-label="Everyday examples" className="pm-switch">
              <button
                type="button"
                role="tab"
                aria-selected={active === 'payments'}
                onClick={() => setActive('payments')}
                className="pm-tab"
              >
                Payments
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={active === 'summary'}
                onClick={() => setActive('summary')}
                className="pm-tab"
              >
                Daily summary
              </button>
            </div>

            {active === 'payments' ? (
              <>
                <h2 className="pm-heading">Has that invoice been paid?</h2>
                <p className="pm-explain">
                  When a bank credit matches an open invoice, the ledger updates and the scheduled
                  payment reminder cancels itself before anyone sends an awkward nudge.
                </p>
              </>
            ) : (
              <>
                <h2 className="pm-heading">How did we do today?</h2>
                <p className="pm-explain">
                  Instead of chasing registers and WhatsApp chats at 9 PM, one plain 7:00 PM
                  message gives you billing, collections, dispatches, and exceptions.
                </p>
              </>
            )}
          </div>

          {/* Right column: live high-contrast exchange */}
          {active === 'payments' ? (
            <div className="pm-panel" role="tabpanel" aria-live="polite" data-testid="payment-demo">
              {matched ? (
                <div className="pm-block pm-block--bank">
                  <div className="pm-kicker pm-kicker--bank">
                    <span>Bank credit matched</span>
                    <span>NEFT · Ref UTR88421</span>
                  </div>
                  <p className="pm-body">
                    ₹24,500 received in current account and matched to Invoice #418.
                  </p>
                </div>
              ) : null}

              <div
                className="pm-block pm-block--reminder"
                data-cancelled={matched ? 'true' : 'false'}
              >
                <div className="pm-kicker pm-kicker--light">
                  <span>Scheduled reminder · Tomorrow, 11:00 AM</span>
                  <span style={{ color: matched ? '#C9F36A' : '#FFFFFF' }}>
                    {matched ? 'Cancelled' : 'Queued'}
                  </span>
                </div>
                <p className={`pm-body${matched ? ' pm-body--muted-strike' : ''}`}>
                  Invoice #418 (₹24,500) due on 12 Dec. Invoice copy and UPI details attached.
                </p>
                {matched ? (
                  <div className="pm-result">
                    Invoice #418 marked paid. Scheduled reminder cancelled automatically.
                  </div>
                ) : null}
              </div>

              <button
                type="button"
                className="pm-action"
                data-matched={matched ? 'true' : 'false'}
                onClick={() => setMatched((v) => !v)}
                data-testid="match-payment-btn"
              >
                {matched ? 'Reset example' : 'Match payment'}
              </button>
            </div>
          ) : (
            <div className="pm-panel" role="tabpanel" data-testid="summary-demo">
              <div className="pm-block pm-block--brief">
                <div className="pm-kicker pm-kicker--lime">
                  <span>Daily summary · WhatsApp</span>
                  <span>7:00 PM</span>
                </div>

                <div className="pm-brief-grid">
                  <div>
                    <div className="pm-stat-val">₹1,84,200</div>
                    <div className="pm-stat-label">Billed today</div>
                  </div>
                  <div>
                    <div className="pm-stat-val pm-stat-val--lime">₹1,42,500</div>
                    <div className="pm-stat-label">Collected</div>
                  </div>
                  <div>
                    <div className="pm-stat-val">14 of 14</div>
                    <div className="pm-stat-label">Orders dispatched</div>
                  </div>
                </div>

                <div className="pm-brief-foot">
                  2 items below reorder level (18 mm plywood, 2-inch valves). 1 invoice overdue
                  past 14 days.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
