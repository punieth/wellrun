import { useState } from 'react';
import {
  Badge,
  Bar,
  Icon,
  LockScreen,
  Notification,
  Phone,
  Stage,
  Text,
  WALLPAPER,
} from '../stageshow/kit';
import './tuesday-shift-stage.css';

type Mode = 'before' | 'after';

export default function TuesdayShiftStage() {
  const [mode, setMode] = useState<Mode>('before');
  const isAfter = mode === 'after';

  return (
    <div className="tsf-wrap">
      <div className="tsf-bar">
        <div
          role="group"
          aria-label="Compare an ordinary Tuesday before and with wellrun"
          className="tsf-switch"
        >
          <button
            type="button"
            aria-pressed={!isAfter}
            onClick={() => setMode('before')}
            className="tsf-btn"
            data-active={!isAfter || undefined}
          >
            Without wellrun
          </button>
          <button
            type="button"
            aria-pressed={isAfter}
            onClick={() => setMode('after')}
            className="tsf-btn tsf-btn--after"
            data-active={isAfter || undefined}
          >
            With wellrun
          </button>
        </div>

        <p aria-live="polite" className="tsf-status" data-after={isAfter || undefined}>
          {isAfter
            ? 'Team handles routine · Owner focused on growth'
            : 'Scattered notes & calls · Still chasing at 9:45 PM'}
        </p>
      </div>

      <div
        className="tsf-frame"
        data-mode={mode}
        onClick={() => setMode(isAfter ? 'before' : 'after')}
        title={isAfter ? 'Click to view Without wellrun' : 'Click to view With wellrun'}
      >
        <Stage
          width={920}
          height={420}
          compact={{ below: 760, width: 350, height: 524 }}
          className="tsf-stage"
        >
          {(_s, _rect, layout) => {
            const compact = layout === 'compact';

            return !isAfter ? (
              /* ---------------- BEFORE: PHYSICAL CLUTTER + BUZZING PHONE ---------------- */
              <div className="tsf-scene tsf-scene--before">
                <div className="tsf-pile" aria-hidden="true">
                  {/* Messy spreadsheet slip */}
                  <section className="tsf-slip tsf-slip--sheet">
                    <div className="tsf-slip-head">
                      <Bar w={64} h={6} r={3} tone={3} />
                      <span className="tsf-dot tsf-dot--warn" />
                    </div>
                    <div className="tsf-grid-lines">
                      {[0, 1, 2, 3].map((r) => (
                        <div key={r} className="tsf-grid-row">
                          <Bar w={52} h={5} r={2.5} tone={2} />
                          <Bar w={38} h={5} r={2.5} tone={r === 1 ? 4 : 1} />
                          <Bar w={30} h={5} r={2.5} tone={1} />
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Noisy WhatsApp thread */}
                  <section className="tsf-slip tsf-slip--chats">
                    <div className="tsf-slip-head">
                      <Bar w={72} h={6} r={3} tone={3} />
                      <span className="tsf-unread">14</span>
                    </div>
                    {[96, 82, 108].map((w, i) => (
                      <div key={i} className="tsf-chat-row">
                        <span className="tsf-blob" />
                        <div className="tsf-chat-bars">
                          <Bar w={w} h={5} r={2.5} tone={i < 2 ? 4 : 2} />
                          <Bar w={w * 0.62} h={4} r={2} tone={1} />
                        </div>
                        {i < 2 && <span className="tsf-dot tsf-dot--green" />}
                      </div>
                    ))}
                  </section>

                  {/* Physical counter notebook */}
                  <section className="tsf-slip tsf-slip--paper">
                    <Text className="tsf-paper-title">Counter Notebook</Text>
                    <div className="tsf-paper-rows">
                      <div className="tsf-paper-row">
                        <Text className="tsf-paper-item">Inv #412 · ₹6,400</Text>
                        <span className="tsf-paper-flag">Call?</span>
                      </div>
                      <div className="tsf-paper-row">
                        <Text className="tsf-paper-item">Rajesh · 20 units</Text>
                        <span className="tsf-paper-flag">No reply</span>
                      </div>
                      <div className="tsf-paper-row">
                        <Text className="tsf-paper-item">Stock check · Bay 2</Text>
                        <span className="tsf-paper-flag">Pending</span>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Owner's phone bombarded at 9:45 PM */}
                <Phone
                  width={compact ? 276 : 272}
                  frame="pro"
                  dark
                  wallpaper={WALLPAPER}
                  className="tsf-phone tsf-phone--before"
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
                      body="Bhaiya order ready hai kya?"
                      time="12m ago"
                    />
                    {!compact && (
                      <Notification
                        icon={<Icon name="clock" filled size={18} />}
                        title="Reminder"
                        body="Call Sharma ji · ₹6,400 pending"
                        time="now"
                      />
                    )}
                  </LockScreen>
                </Phone>
              </div>
            ) : (
              /* ---------------- AFTER: CALM TEAM ROUTINE + OWNER FOCUS + 1 BRIEF ---------------- */
              <div className="tsf-scene tsf-scene--after">
                {/* Left editorial composition: Team routine handled + Owner's afternoon freed */}
                <div className="tsf-calm-stack">
                  <div className="tsf-calm-card tsf-calm-card--team">
                    <div className="tsf-calm-head">
                      <Text className="tsf-calm-label">Handled by your team</Text>
                      <Badge tone="success">All on track</Badge>
                    </div>
                    <div className="tsf-calm-items">
                      <div className="tsf-calm-row">
                        <Text className="tsf-calm-name">Rajesh · 20 units quoted</Text>
                        <span className="tsf-calm-meta">Ananya</span>
                      </div>
                      <div className="tsf-calm-row">
                        <Text className="tsf-calm-name">Bay 2 stock updated &amp; billed</Text>
                        <span className="tsf-calm-meta">Dispatch</span>
                      </div>
                      <div className="tsf-calm-row">
                        <Text className="tsf-calm-name">Inv #412 reminder sent</Text>
                        <span className="tsf-calm-meta">Automatic</span>
                      </div>
                    </div>
                  </div>

                  <div className="tsf-calm-card tsf-calm-card--owner">
                    <div className="tsf-calm-head">
                      <Text className="tsf-calm-label tsf-calm-label--owner">
                        Where your time went today
                      </Text>
                      <span className="tsf-lime-tag">Uninterrupted</span>
                    </div>
                    <div className="tsf-focus-grid">
                      <div className="tsf-focus-item">
                        <span className="tsf-focus-time">11:30 AM</span>
                        <Text className="tsf-focus-text">Met new Pune distributor</Text>
                      </div>
                      <div className="tsf-focus-item">
                        <span className="tsf-focus-time">4:00 PM</span>
                        <Text className="tsf-focus-text">Reviewed margins &amp; Q3 hiring</Text>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Same phone: quiet except for one calm 7:00 PM summary */}
                <Phone
                  width={compact ? 268 : 264}
                  frame="pro"
                  dark
                  wallpaper={WALLPAPER}
                  className="tsf-phone tsf-phone--after"
                >
                  <LockScreen size="satellite" stack="top" time="7:00" date="Tuesday">
                    <Notification
                      icon={<Icon name="bolt" filled size={18} />}
                      title="wellrun · Evening Brief"
                      body="Sales, dispatch & dues up to date · 0 urgent escalations."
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
