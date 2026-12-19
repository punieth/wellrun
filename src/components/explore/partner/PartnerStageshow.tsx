import { useState } from 'react';
import {
  Badge,
  Bubble,
  Collapse,
  Icon,
  LockScreen,
  Notification,
  Phone,
  Receipt,
  Spinner,
  Stage,
  Stamp,
  States,
  Thread,
  WALLPAPER,
  Window,
  type Act,
} from '../../stageshow/kit';
import './partner-stageshow.css';

type DemoId = 'quote' | 'payment' | 'brief';

/* ---------------- DEMO 1: ENQUIRY -> STOCK CHECK -> QUOTE ---------------- */
type QuoteState = {
  asked: boolean;
  checking: boolean;
  stockReady: boolean;
  replied: boolean;
};

const QUOTE_INIT: QuoteState = {
  asked: true,
  checking: false,
  stockReady: false,
  replied: false,
};

const QUOTE_POSTER: QuoteState = {
  asked: true,
  checking: false,
  stockReady: true,
  replied: true,
};

async function quoteScript(a: Act<QuoteState>) {
  await a.wait(700);
  a.put({ checking: true });
  await a.wait(1100);
  a.put({ checking: false, stockReady: true });
  await a.wait(750);
  a.put({ replied: true });
  await a.wait(2800);
  await a.snap(QUOTE_INIT);
}

function QuoteDemo({ runKey }: { runKey: number }) {
  return (
    <Stage<QuoteState>
      key={`quote-${runKey}`}
      width={860}
      height={468}
      compact={{ below: 760, width: 356, height: 670 }}
      theme="dark"
      initial={QUOTE_INIT}
      poster={QUOTE_POSTER}
      script={quoteScript}
      className="ps-stage"
    >
      {(s, _rect, layout) => {
        const compact = layout === 'compact';
        return (
          <div className={`ps-scene${compact ? ' ps-scene--compact' : ''}`}>
            <Phone width={compact ? 196 : 210} frame="pro" dark={false}>
              <div className="ps-chat-shell">
                <div className="ps-chat-head">
                  <div>
                    <div>Mehta Hardware</div>
                    <div className="ps-chat-sub">Customer WhatsApp</div>
                  </div>
                  <Badge tone={s.replied ? 'success' : 'neutral'}>
                    {s.replied ? 'Quoted' : 'Enquiry'}
                  </Badge>
                </div>
                <div className="ps-chat-body">
                  <Thread app="sms">
                    <Stamp>10:14 AM</Stamp>
                    <Bubble from="them">
                      Need 25 boxes of 2-inch valves by Thursday. Best rate?
                    </Bubble>
                    {s.checking && <Bubble from="me" typing />}
                    {s.replied && (
                      <Bubble from="me">
                        In stock (42 boxes ready). 25 boxes = ₹18,750 + GST. Can dispatch tomorrow
                        morning.
                      </Bubble>
                    )}
                    <Receipt show={s.replied}>Sent in 18 sec</Receipt>
                  </Thread>
                </div>
              </div>
            </Phone>

            <Window url="ops.wellrun.in/quotes" className="ps-win">
              <div className="ps-win-body">
                <div className="ps-win-top">
                  <span className="ps-win-title">Enquiry to Quote</span>
                  <States
                    value={s.replied ? 'sent' : s.stockReady ? 'ready' : s.checking ? 'check' : 'new'}
                    align="end"
                    states={{
                      new: <Badge tone="neutral">New enquiry</Badge>,
                      check: (
                        <span className="ps-step-pill">
                          <Spinner size={10} /> Checking stock
                        </span>
                      ),
                      ready: <Badge tone="success">Stock confirmed</Badge>,
                      sent: <Badge tone="success">Quote sent</Badge>,
                    }}
                  />
                </div>

                <div className="ps-kv-row">
                  <span className="ps-kv-label">Item requested</span>
                  <span className="ps-kv-val">2-inch brass valve x 25</span>
                </div>

                <Collapse open={s.checking || s.stockReady} reveal="drop">
                  <div className="ps-kv-row" data-highlight={s.stockReady || undefined}>
                    <span className="ps-kv-label">Godown count</span>
                    <span className="ps-kv-val ps-kv-val--lime">
                      {s.stockReady ? '42 boxes available' : 'Checking ledger...'}
                    </span>
                  </div>
                </Collapse>

                <Collapse open={s.stockReady} reveal="drop">
                  <div className="ps-kv-row" data-highlight={s.replied || undefined}>
                    <span className="ps-kv-label">Standard rate card</span>
                    <span className="ps-kv-val">₹750 / box (₹18,750 + GST)</span>
                  </div>
                </Collapse>

                <Collapse open={s.replied} reveal="drop">
                  <div className="ps-kv-row" data-highlight="true">
                    <span className="ps-kv-label">Next step</span>
                    <span className="ps-kv-val ps-kv-val--lime">
                      Logged for 2-hr follow-up if silent
                    </span>
                  </div>
                </Collapse>
              </div>
            </Window>
          </div>
        );
      }}
    </Stage>
  );
}

/* ---------------- DEMO 2: OVERDUE PAYMENT FOLLOW-UP ---------------- */
type PayState = {
  reminded: boolean;
  paid: boolean;
};

const PAY_INIT: PayState = { reminded: false, paid: false };
const PAY_POSTER: PayState = { reminded: true, paid: true };

async function payScript(a: Act<PayState>) {
  await a.wait(850);
  a.put({ reminded: true });
  await a.wait(1500);
  a.put({ paid: true });
  await a.wait(2800);
  await a.snap(PAY_INIT);
}

function PaymentDemo({ runKey }: { runKey: number }) {
  return (
    <Stage<PayState>
      key={`pay-${runKey}`}
      width={860}
      height={468}
      compact={{ below: 760, width: 356, height: 670 }}
      theme="dark"
      initial={PAY_INIT}
      poster={PAY_POSTER}
      script={payScript}
      className="ps-stage"
    >
      {(s, _rect, layout) => {
        const compact = layout === 'compact';
        return (
          <div className={`ps-scene${compact ? ' ps-scene--compact' : ''}`}>
            <Window url="ops.wellrun.in/collections" className="ps-win">
              <div className="ps-win-body">
                <div className="ps-win-top">
                  <span className="ps-win-title">Receivables Watch</span>
                  <States
                    value={s.paid ? 'paid' : s.reminded ? 'sent' : 'due'}
                    align="end"
                    states={{
                      due: <Badge tone="warning">7 days overdue</Badge>,
                      sent: <Badge tone="neutral">Reminder sent</Badge>,
                      paid: <Badge tone="success">Collected</Badge>,
                    }}
                  />
                </div>

                <div className="ps-kv-row" data-highlight={s.paid || undefined}>
                  <span className="ps-kv-label">Inv #418 · Sunrise Electricals</span>
                  <span className={`ps-kv-val${s.paid ? ' ps-kv-val--lime' : ''}`}>
                    {s.paid ? '₹24,500 · Paid' : '₹24,500 · Due 12 Dec'}
                  </span>
                </div>

                <Collapse open={s.reminded} reveal="drop">
                  <div className="ps-kv-row">
                    <span className="ps-kv-label">Scheduled nudge</span>
                    <span className="ps-kv-val">WhatsApp + PDF invoice + UPI link</span>
                  </div>
                </Collapse>

                <Collapse open={s.paid} reveal="drop">
                  <div className="ps-kv-row" data-highlight="true">
                    <span className="ps-kv-label">Owner involvement</span>
                    <span className="ps-kv-val ps-kv-val--lime">Zero manual chasing needed</span>
                  </div>
                </Collapse>
              </div>
            </Window>

            <Phone width={compact ? 196 : 210} frame="pro" dark={false}>
              <div className="ps-chat-shell">
                <div className="ps-chat-head">
                  <div>
                    <div>Sunrise Electricals</div>
                    <div className="ps-chat-sub">Scheduled reminder</div>
                  </div>
                  <Badge tone={s.paid ? 'success' : 'neutral'}>{s.paid ? 'Paid' : 'Pending'}</Badge>
                </div>
                <div className="ps-chat-body">
                  <Thread app="sms">
                    <Stamp>11:00 AM</Stamp>
                    {s.reminded && (
                      <Bubble from="me">
                        Namaste Rajesh ji, gentle reminder for Inv #418 (₹24,500) due on 12 Dec.
                        Invoice PDF and UPI details attached.
                      </Bubble>
                    )}
                    {s.paid && (
                      <Bubble from="them">
                        Done, transferred ₹24,500 via NEFT just now. Ref #88421.
                      </Bubble>
                    )}
                    <Receipt show={s.paid}>Ledger updated automatically</Receipt>
                  </Thread>
                </div>
              </div>
            </Phone>
          </div>
        );
      }}
    </Stage>
  );
}

/* ---------------- DEMO 3: DAILY OWNER BRIEF ---------------- */
type BriefState = {
  opened: boolean;
  details: boolean;
};

const BRIEF_INIT: BriefState = { opened: false, details: false };
const BRIEF_POSTER: BriefState = { opened: true, details: true };

async function briefScript(a: Act<BriefState>) {
  await a.wait(1100);
  a.put({ opened: true });
  await a.wait(700);
  a.put({ details: true });
  await a.wait(3000);
  await a.snap(BRIEF_INIT);
}

function BriefDemo({ runKey }: { runKey: number }) {
  return (
    <Stage<BriefState>
      key={`brief-${runKey}`}
      width={860}
      height={468}
      compact={{ below: 760, width: 356, height: 670 }}
      theme="dark"
      initial={BRIEF_INIT}
      poster={BRIEF_POSTER}
      script={briefScript}
      className="ps-stage"
    >
      {(s, _rect, layout) => {
        const compact = layout === 'compact';
        return (
          <div className={`ps-scene${compact ? ' ps-scene--compact' : ''}`}>
            <Phone width={compact ? 196 : 210} frame="pro" dark wallpaper={WALLPAPER}>
              {!s.opened ? (
                <LockScreen size="satellite" stack="top" time="7:00" date="Tuesday">
                  <Notification
                    icon={<Icon name="bolt" filled size={18} />}
                    title="Daily Owner Brief"
                    body="₹1.84L billed · 14/14 dispatched · 2 low stock"
                    time="now"
                  />
                </LockScreen>
              ) : (
                <div className="ps-brief-screen">
                  <div className="ps-brief-head">
                    <span className="ps-brief-title">Evening Brief</span>
                    <span className="ps-brief-time">7:00 PM</span>
                  </div>

                  <div className="ps-brief-card">
                    <div className="ps-brief-line">
                      <span>Today&rsquo;s billing</span>
                      <strong>₹1,84,200</strong>
                    </div>
                    <div className="ps-brief-line">
                      <span>Cash collected</span>
                      <strong className="ps-ok">₹1,42,500</strong>
                    </div>
                    <div className="ps-brief-line">
                      <span>Dispatches sent</span>
                      <strong>14 of 14</strong>
                    </div>
                  </div>

                  <Collapse open={s.details} reveal="drop">
                    <div className="ps-brief-card">
                      <div className="ps-brief-line">
                        <span>Low stock alerts</span>
                        <strong>2 items to reorder</strong>
                      </div>
                      <div className="ps-brief-line">
                        <span>Quotes followed up</span>
                        <strong className="ps-ok">6 of 6 on time</strong>
                      </div>
                      <div className="ps-brief-line">
                        <span>Needs your eye</span>
                        <strong>1 overdue (14d)</strong>
                      </div>
                    </div>
                  </Collapse>
                </div>
              )}
            </Phone>

            <Window url="ops.wellrun.in/daily-brief" className="ps-win">
              <div className="ps-win-body">
                <div className="ps-win-top">
                  <span className="ps-win-title">One 30-second evening summary</span>
                  <Badge tone="success">No manual sheet</Badge>
                </div>

                <div className="ps-kv-row">
                  <span className="ps-kv-label">Pulled automatically from</span>
                  <span className="ps-kv-val">Billing, godown &amp; WhatsApp</span>
                </div>

                <div className="ps-kv-row" data-highlight={s.opened || undefined}>
                  <span className="ps-kv-label">Sent every evening</span>
                  <span className="ps-kv-val ps-kv-val--lime">7:00 PM on WhatsApp</span>
                </div>

                <div className="ps-kv-row" data-highlight={s.details || undefined}>
                  <span className="ps-kv-label">Only escalates exceptions</span>
                  <span className="ps-kv-val">Low stock &amp; stuck dues only</span>
                </div>
              </div>
            </Window>
          </div>
        );
      }}
    </Stage>
  );
}

const DEMO_META: Record<DemoId, { label: string; summary: string; outcome: string }> = {
  quote: {
    label: '1. Enquiry to quote',
    summary: 'A customer asks for rates on WhatsApp. Stock is checked and a clean quote goes out automatically.',
    outcome: 'Faster replies without chasing the godown',
  },
  payment: {
    label: '2. Overdue follow-up',
    summary: 'When an invoice crosses its due date, a polite reminder goes out with the invoice and payment details.',
    outcome: 'Steadier collections without awkward chasing',
  },
  brief: {
    label: '3. Daily owner brief',
    summary: 'At 7:00 PM, billing, collections, dispatches, and exceptions arrive in one concise message.',
    outcome: 'Full visibility without 9 PM reconciliation',
  },
};

export default function PartnerStageshow() {
  const [active, setActive] = useState<DemoId>('quote');
  const [runKey, setRunKey] = useState(0);

  const meta = DEMO_META[active];

  return (
    <div className="ps-wrap" data-testid="partner-stageshow">
      <div className="ps-toolbar">
        <div role="tablist" aria-label="Illustrative workflow demos" className="ps-tabs">
          {(['quote', 'payment', 'brief'] as const).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active === id}
              onClick={() => {
                setActive(id);
                setRunKey((k) => k + 1);
              }}
              className="ps-tab"
            >
              {DEMO_META[id].label}
            </button>
          ))}
        </div>

        <div className="ps-meta-bar">
          <span className="ps-illustrative">Illustrative example</span>
          <button
            type="button"
            onClick={() => setRunKey((k) => k + 1)}
            className="ps-replay"
          >
            Replay
          </button>
        </div>
      </div>

      <div className="ps-stage-shell">
        {active === 'quote' ? (
          <QuoteDemo runKey={runKey} />
        ) : active === 'payment' ? (
          <PaymentDemo runKey={runKey} />
        ) : (
          <BriefDemo runKey={runKey} />
        )}
      </div>

      <div className="ps-caption-row" aria-live="polite">
        <span>{meta.summary}</span>
        <span className="ps-caption-outcome">{meta.outcome}</span>
      </div>
    </div>
  );
}
