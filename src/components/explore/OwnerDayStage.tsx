import { useState } from 'react';
import {
  Badge,
  Icon,
  LockScreen,
  Meter,
  Notification,
  Phone,
  Stage,
  Text,
  WALLPAPER,
} from '../stageshow/kit';
import './owner-day-stage.css';

interface Moment {
  id: 'morning' | 'midday' | 'afternoon' | 'evening';
  time: string;
  clock: string;
  label: string;
  running: {
    floorTitle: string;
    floorDetail: string;
    ownerDoing: string;
    phoneTitle: string;
    phoneBody: string;
    phoneMeta: string;
    supervisionRatio: number;
  };
  growing: {
    floorTitle: string;
    floorDetail: string;
    ownerDoing: string;
    phoneTitle: string;
    phoneBody: string;
    phoneMeta: string;
    supervisionRatio: number;
  };
}

const MOMENTS: Moment[] = [
  {
    id: 'morning',
    time: '9:30 AM',
    clock: '9:30',
    label: 'Opening',
    running: {
      floorTitle: 'Day starts in your inbox',
      floorDetail: 'Stock checks, pending bills, and walk-in follow-ups wait for you to clarify before work moves.',
      ownerDoing: 'Answering routine calls before you even open your own calendar.',
      phoneTitle: 'WhatsApp · 9 unread',
      phoneBody: 'Sir, what rate should we quote Rajesh for 20 units?',
      phoneMeta: '3m ago',
      supervisionRatio: 0.86,
    },
    growing: {
      floorTitle: 'Team starts with clear rules',
      floorDetail: 'Front desk logs incoming enquiries and quotes from shared approved pricing without interrupting you.',
      ownerDoing: 'Reviewing a new distributor opportunity with an uncluttered morning.',
      phoneTitle: 'Morning Status',
      phoneBody: 'Floor opened on schedule · 0 items waiting on you',
      phoneMeta: '9:30 AM',
      supervisionRatio: 0.16,
    },
  },
  {
    id: 'midday',
    time: '1:15 PM',
    clock: '1:15',
    label: 'Midday rush',
    running: {
      floorTitle: 'Every approval routes upward',
      floorDetail: 'Staff hesitate on repeat orders and delivery timelines because details sit across three separate tools.',
      ownerDoing: 'Stepping out of a key customer lunch twice to resolve floor questions.',
      phoneTitle: 'Missed Call (3) · Floor Desk',
      phoneBody: 'Need confirmation on Bay 2 dispatch & Sharma ji credit',
      phoneMeta: 'now',
      supervisionRatio: 0.9,
    },
    growing: {
      floorTitle: 'Staff handle routine handoffs',
      floorDetail: 'Orders, stock, and billing stay synced automatically, so trained employees decide within clear guardrails.',
      ownerDoing: 'Staying fully present with a high-value customer.',
      phoneTitle: 'Team Activity',
      phoneBody: 'Deepak dispatched 5 orders · Ananya sent Rajesh quote',
      phoneMeta: 'silent',
      supervisionRatio: 0.14,
    },
  },
  {
    id: 'afternoon',
    time: '4:40 PM',
    clock: '4:40',
    label: 'Cash & stock',
    running: {
      floorTitle: 'Numbers require chasing',
      floorDetail: 'To know what was billed, what is overdue, or what ran low, you have to call three people.',
      ownerDoing: 'Piecing together today’s real picture from notebooks and chat threads.',
      phoneTitle: 'Reminder · Overdue Dues',
      phoneBody: 'Check Inv #412 with accounts · Confirm copper coil stock',
      phoneMeta: '12m ago',
      supervisionRatio: 0.84,
    },
    growing: {
      floorTitle: 'Visibility without micromanaging',
      floorDetail: 'Overdue reminders go out on schedule and low-stock flags surface early, only true exceptions reach you.',
      ownerDoing: 'Deciding whether to add a second delivery route next month.',
      phoneTitle: '1 Decision Needed',
      phoneBody: 'Approve restock order for 2 fast-moving SKUs',
      phoneMeta: '4:40 PM',
      supervisionRatio: 0.2,
    },
  },
  {
    id: 'evening',
    time: '6:30 PM',
    clock: '6:30',
    label: 'Closing',
    running: {
      floorTitle: 'The day ends, the work doesn’t',
      floorDetail: 'Unreplied messages and half-finished registers spill into your evening.',
      ownerDoing: 'Still tying up loose ends at the counter long after peak hours.',
      phoneTitle: 'WhatsApp · Meera',
      phoneBody: 'Bhaiya order ready hai kya? Still waiting on update',
      phoneMeta: 'now',
      supervisionRatio: 0.88,
    },
    growing: {
      floorTitle: 'Clean close, clear head',
      floorDetail: 'Customers were updated automatically, accounts closed cleanly, and tomorrow’s priorities are already set.',
      ownerDoing: 'Planning expansion, or stepping away knowing the business is in capable hands.',
      phoneTitle: 'Daily Brief',
      phoneBody: 'All orders synced · Dues nudged · Ready for tomorrow',
      phoneMeta: '6:30 PM',
      supervisionRatio: 0.12,
    },
  },
];

export default function OwnerDayStage() {
  const [mode, setMode] = useState<'growing' | 'running'>('growing');
  const [momentId, setMomentId] = useState<Moment['id']>('midday');

  const moment = MOMENTS.find((m) => m.id === momentId) ?? MOMENTS[0]!;
  const state = mode === 'growing' ? moment.growing : moment.running;
  const isGrowing = mode === 'growing';

  return (
    <div className="od-root" data-mode={mode}>
      {/* Top switch: Running vs. Growing */}
      <div className="od-top">
        <div role="group" aria-label="Compare owner workday" className="od-switch">
          <button
            type="button"
            className="od-switch-btn"
            aria-pressed={!isGrowing}
            data-active={!isGrowing || undefined}
            onClick={() => setMode('running')}
          >
            Running every thread
          </button>
          <button
            type="button"
            className="od-switch-btn od-switch-btn--grow"
            aria-pressed={isGrowing}
            data-active={isGrowing || undefined}
            onClick={() => setMode('growing')}
          >
            Built to grow
          </button>
        </div>

        <span className="od-day-tag" aria-live="polite">
          {isGrowing ? 'Team owns routine · Owner leads growth' : 'Owner pulled into routine'}
        </span>
      </div>

      {/* Chronological timeline scrubber */}
      <div className="od-timeline" role="tablist" aria-label="Moments in a Tuesday">
        {MOMENTS.map((m) => {
          const active = m.id === momentId;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setMomentId(m.id)}
              className="od-time-btn"
              data-active={active || undefined}
            >
              <span className="od-time-clock">{m.time}</span>
              <span className="od-time-label">{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main split panel: Attention ledger + Stageshow Phone */}
      <div className="od-canvas">
        <div className="od-ledger">
          <div className="od-ledger-head">
            <span className="od-clock-pill">{moment.time}</span>
            <h2 className="od-floor-title">{state.floorTitle}</h2>
          </div>

          <p className="od-floor-detail">{state.floorDetail}</p>

          <div className="od-owner-block">
            <span className="od-owner-label">Where your attention goes</span>
            <p className="od-owner-text">{state.ownerDoing}</p>
          </div>

          {/* Visual attention balance (no fabricated percentages) */}
          <div className="od-meters">
            <div className="od-meter-row">
              <div className="od-meter-head">
                <span className="od-meter-name">Routine coordination &amp; follow-up</span>
                <span className="od-meter-state">
                  {isGrowing ? 'Handled by team & system' : 'Dominates the hour'}
                </span>
              </div>
              <Meter value={state.supervisionRatio} className="od-meter-bar" />
            </div>

            <div className="od-meter-row">
              <div className="od-meter-head">
                <span className="od-meter-name">Capacity for growth &amp; key decisions</span>
                <span className="od-meter-state od-meter-state--grow">
                  {isGrowing ? 'Protected' : 'Squeezed out'}
                </span>
              </div>
              <Meter value={1 - state.supervisionRatio} className="od-meter-bar od-meter-bar--grow" />
            </div>
          </div>
        </div>

        {/* Stageshow iPhone showing what actually reaches the owner's pocket */}
        <div className="od-phone-col">
          <Stage
            width={276}
            height={330}
            className="od-stage"
          >
            {() => (
              <div className="od-phone-shell">
                <Phone width={248} frame="pro" dark wallpaper={WALLPAPER} className="od-phone">
                  <LockScreen size="satellite" stack="top" time={moment.clock} date="Tuesday">
                    <Notification
                      icon={
                        <Icon
                          name={isGrowing ? 'bolt' : 'bell'}
                          filled
                          size={18}
                        />
                      }
                      title={state.phoneTitle}
                      body={state.phoneBody}
                      time={state.phoneMeta}
                    />
                  </LockScreen>
                </Phone>
                <div className="od-phone-caption">
                  <Badge tone={isGrowing ? 'success' : 'warning'}>
                    {isGrowing ? 'Calm signal' : 'Interruption'}
                  </Badge>
                  <Text className="od-phone-note">
                    {isGrowing ? 'On your terms' : 'Demands immediate reply'}
                  </Text>
                </div>
              </div>
            )}
          </Stage>
        </div>
      </div>
    </div>
  );
}
