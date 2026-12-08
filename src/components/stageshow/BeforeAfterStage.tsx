import { useState } from 'react';
import {
  Badge,
  Bar,
  Chart,
  Icon,
  LockScreen,
  Notification,
  Phone,
  Stage,
  Text,
  WALLPAPER,
  Window,
} from './kit';
import './before-after-stage.css';

type ViewMode = 'before' | 'after';

const REVENUE = [24, 28, 26, 34, 38, 42, 46, 52, 58, 64, 71, 78];

const FILLER_ROWS = [
  { name: 88, amount: 44 },
  { name: 72, amount: 38 },
  { name: 96, amount: 42 },
];

export default function BeforeAfterStage() {
  const [mode, setMode] = useState<ViewMode>('before');
  const isAfter = mode === 'after';

  return (
    <div className="ba-wrap">
      {/* Minimal switch bar — zero paragraphs */}
      <div className="ba-bar">
        <div
          role="group"
          aria-label="Compare before and after wellrun"
          className="ba-switch"
        >
          <button
            type="button"
            aria-pressed={!isAfter}
            onClick={() => setMode('before')}
            className="ba-btn"
            data-active={!isAfter || undefined}
          >
            Without wellrun
          </button>
          <button
            type="button"
            aria-pressed={isAfter}
            onClick={() => setMode('after')}
            className="ba-btn ba-btn--after"
            data-active={isAfter || undefined}
          >
            With wellrun
          </button>
        </div>

        <span aria-live="polite" className="ba-caption" data-after={isAfter || undefined}>
          {isAfter ? 'One workspace · 1 brief at 7:00 PM' : 'Scattered tools · Still chasing at 9:45 PM'}
        </span>
      </div>

      {/* Pure visual Stageshow canvas */}
      <div
        className="ba-frame"
        data-mode={mode}
        onClick={() => setMode(isAfter ? 'before' : 'after')}
        title={isAfter ? 'Click to see Before' : 'Click to see After'}
      >
        <Stage
          width={920}
          height={440}
          compact={{ below: 760, width: 358, height: 540 }}
          className="ba-stage"
        >
          {(_s, _rect, layout) => {
            const compact = layout === 'compact';

            return !isAfter ? (
              /* ---------------- BEFORE: CROOKED PILE + SCREAMING PHONE ---------------- */
              <div className="ba-scene ba-scene--before">
                {/* Loose tilted pile of disconnected tools (visible on both desktop & mobile) */}
                <div className="ba-pile" aria-hidden="true">
                  {/* Back card: messy spreadsheet */}
                  <section className="ba-slip ba-slip--sheet">
                    <div className="ba-slip-head">
                      <Bar w={64} h={7} r={3} tone={3} />
                      <span className="ba-dot ba-dot--warn" />
                    </div>
                    <div className="ba-grid-lines">
                      {[0, 1, 2, 3, 4].map((r) => (
                        <div key={r} className="ba-grid-row">
                          <Bar w={56} h={6} r={3} tone={2} />
                          <Bar w={42} h={6} r={3} tone={r === 2 ? 4 : 1} />
                          <Bar w={36} h={6} r={3} tone={1} />
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Mid card: noisy WhatsApp chat list */}
                  <section className="ba-slip ba-slip--chats">
                    <div className="ba-slip-head">
                      <Bar w={78} h={7} r={3} tone={3} />
                      <span className="ba-unread-pill">14</span>
                    </div>
                    {[104, 88, 118, 92].map((w, i) => (
                      <div key={i} className="ba-chat-line">
                        <span className="ba-avatar-blob" />
                        <div className="ba-chat-bars">
                          <Bar w={w} h={6} r={3} tone={i < 2 ? 4 : 2} />
                          <Bar w={w * 0.65} h={5} r={2.5} tone={1} />
                        </div>
                        {i < 3 && <span className="ba-dot ba-dot--green" />}
                      </div>
                    ))}
                  </section>

                  {/* Top card: paper register / slip — only 3 real strings */}
                  <section className="ba-slip ba-slip--paper">
                    <Text className="ba-paper-title">Counter Notebook</Text>
                    <div className="ba-paper-rows">
                      <div className="ba-paper-row">
                        <Text className="ba-paper-item">Inv #412 · ₹6,400</Text>
                        <span className="ba-paper-flag">Call?</span>
                      </div>
                      <div className="ba-paper-row">
                        <Text className="ba-paper-item">Rajesh · 20 units</Text>
                        <span className="ba-paper-flag">No reply</span>
                      </div>
                      <div className="ba-paper-row">
                        <Bar w={118} h={6} r={3} tone={2} />
                        <Bar w={38} h={6} r={3} tone={1} />
                      </div>
                    </div>
                  </section>
                </div>

                {/* Phone getting hammered with notifications at 9:45 */}
                <Phone
                  width={compact ? 290 : 272}
                  frame="pro"
                  dark
                  wallpaper={WALLPAPER}
                  className="ba-phone ba-phone--before"
                >
                  <LockScreen size="satellite" stack="top" time="9:45" date="Tuesday">
                    <Notification
                      icon={<Icon name="mail" filled size={18} />}
                      title="WhatsApp · 14 unread"
                      body="Sir 20 units price? Need by Thu"
                      time="6h ago"
                    />
                    <Notification
                      icon={<Icon name="bell" filled size={18} />}
                      title="Missed Call (4)"
                      body="Floor desk · Quote ₹68k or ₹65k?"
                      time="24m ago"
                    />
                    <Notification
                      icon={<Icon name="mail" filled size={18} />}
                      title="WhatsApp · Meera"
                      body="Bhaiya ready hai kya?"
                      time="12m ago"
                    />
                    <Notification
                      icon={<Icon name="clock" filled size={18} />}
                      title="Reminder"
                      body="Call Sharma ji · ₹6,400 pending"
                      time="now"
                    />
                  </LockScreen>
                </Phone>
              </div>
            ) : (
              /* ---------------- AFTER: ONE CALM WINDOW + 1 SILENT BRIEF (device-pair) ---------------- */
              <div className="ba-scene ba-scene--after">
                <Window url="app.wellrun.in" className="ba-window">
                  {!compact && (
                    <aside className="ba-sidebar">
                      <span className="ba-brand">wellrun</span>
                      {[52, 66, 48, 58, 44].map((w, i) => (
                        <div key={i} className="ba-nav" data-active={i === 0 || undefined}>
                          <Bar w={10} h={10} r={3} tone={i === 0 ? 4 : 2} />
                          <Bar w={w} h={5} tone={i === 0 ? 4 : 2} />
                        </div>
                      ))}
                    </aside>
                  )}

                  <div className="ba-main">
                    <div className="ba-top">
                      <div className="ba-metric">
                        <Text className="ba-label">Today</Text>
                        <div className="ba-figure">
                          <Text className="ba-total">₹1.42L</Text>
                          <Badge tone="success">All synced</Badge>
                        </div>
                        <Chart
                          data={REVENUE}
                          width={compact ? 220 : 280}
                          height={76}
                          className="ba-chart"
                        />
                      </div>
                    </div>

                    <div className="ba-list">
                      <div className="ba-row ba-row--real">
                        <Text className="ba-row-name">Rajesh · ₹68,000</Text>
                        <Badge tone="success">Replied · 4s</Badge>
                      </div>
                      <div className="ba-row ba-row--real">
                        <Text className="ba-row-name">Inv #412 · ₹6,400</Text>
                        <Badge tone="success">Paid</Badge>
                      </div>
                      {FILLER_ROWS.map((row, i) => (
                        <div key={i} className="ba-row">
                          <Bar w={row.name} h={7} r={3.5} tone={3} />
                          <Bar w={row.amount} h={16} r={8} tone={1} style={{ marginLeft: 'auto' }} />
                        </div>
                      ))}
                    </div>
                  </div>
                </Window>

                {/* Exact same phone — now silent except for 1 calm 7:00 PM brief */}
                <Phone
                  width={compact ? 260 : 264}
                  frame="pro"
                  dark
                  wallpaper={WALLPAPER}
                  className="ba-phone ba-phone--after"
                >
                  <LockScreen size="satellite" stack="top" time="7:00" date="Tuesday">
                    <Notification
                      icon={<Icon name="bolt" filled size={18} />}
                      title="Daily Brief"
                      body="₹1.42L billed · 0 pending follow-ups"
                      time="now"
                    />
                  </LockScreen>
                </Phone>
              </div>
            );
          }}
        </Stage>
      </div>
    </div>
  );
}
