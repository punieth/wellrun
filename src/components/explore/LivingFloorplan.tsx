import { useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, Users } from 'lucide-react';
import './living-floorplan.css';

interface RoomSpec {
  id: 'counter' | 'desks' | 'dispatch' | 'owner';
  index: string;
  label: string;
  x: number;
  y: number;
  today: {
    happening: string;
    ownerPull: string;
  };
  withWellrun: {
    teamOwns: string;
    ownerSees: string;
    howWeDoIt: string;
  };
}

const ROOMS: RoomSpec[] = [
  {
    id: 'counter',
    index: '01',
    label: 'Front counter',
    x: 23,
    y: 48,
    today: {
      happening: 'Walk-ins, calls, and WhatsApp enquiries land on personal phones and paper slips.',
      ownerPull: 'You step in to quote prices, check stock, and make sure good leads are not forgotten.',
    },
    withWellrun: {
      teamOwns: 'Front-desk staff log every enquiry once, reply with approved pricing, and schedule follow-ups on time.',
      ownerSees: 'Open high-value enquiries and response discipline without reading every chat thread.',
      howWeDoIt: 'Clear intake routine, shared enquiry register, automated follow-up reminders, and staff walkthroughs.',
    },
  },
  {
    id: 'desks',
    index: '02',
    label: 'Staff desks',
    x: 49,
    y: 72,
    today: {
      happening: 'Billing, quotes, and customer details get copied across chats, sheets, and accounting software.',
      ownerPull: 'Routine approvals and small mistakes keep bouncing back to your desk all afternoon.',
    },
    withWellrun: {
      teamOwns: 'Staff prepare quotes, raise bills, and nudge overdue accounts cleanly within clear limits.',
      ownerSees: 'Daily collections, overdue dues, and only the exceptions that genuinely need your call.',
      howWeDoIt: 'Connected billing and tracking tools, simplified handoffs, and hands-on employee training.',
    },
  },
  {
    id: 'dispatch',
    index: '03',
    label: 'Stock & dispatch',
    x: 75,
    y: 46,
    today: {
      happening: 'Packing lists and stock counts live in notebooks, so shortages surface only when a truck is waiting.',
      ownerPull: 'You spend hours chasing warehouse updates and firefighting delayed deliveries.',
    },
    withWellrun: {
      teamOwns: 'Warehouse staff update live stock as orders pack, triggering customer alerts and reorder prompts.',
      ownerSees: 'Fast-moving items, stuck inventory, and dispatch status at a glance.',
      howWeDoIt: 'Practical stock-to-dispatch workflow tailored to how your floor actually packs and ships.',
    },
  },
  {
    id: 'owner',
    index: '04',
    label: 'Owner’s room',
    x: 52,
    y: 22,
    today: {
      happening: 'The upstairs desk becomes the switching center for every routine question on the floor.',
      ownerPull: 'Strategic work (new accounts, expansion, supplier terms) keeps getting pushed to next week.',
    },
    withWellrun: {
      teamOwns: 'Each zone runs on clear daily standards your team understands and trusts.',
      ownerSees: 'One calm daily picture of cash, orders, and bottlenecks, from your desk or across town.',
      howWeDoIt: 'Ongoing technology partnership that adapts your systems as your team and ambitions grow.',
    },
  },
];

export default function LivingFloorplan() {
  const [activeId, setActiveId] = useState<RoomSpec['id']>('owner');
  const [mode, setMode] = useState<'with' | 'today'>('with');

  const activeRoom = ROOMS.find((r) => r.id === activeId) ?? ROOMS[0]!;

  const handleKeyDown = (event: React.KeyboardEvent, idx: number) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      const next = ROOMS[(idx + 1) % ROOMS.length];
      if (next) setActiveId(next.id);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      const prev = ROOMS[(idx - 1 + ROOMS.length) % ROOMS.length];
      if (prev) setActiveId(prev.id);
    }
  };

  return (
    <div className="lf-root">
      {/* Top control bar: mode switch + room context */}
      <div className="lf-toolbar">
        <div role="group" aria-label="Compare floor state" className="lf-mode-switch">
          <button
            type="button"
            className="lf-mode-btn"
            aria-pressed={mode === 'today'}
            data-active={mode === 'today' || undefined}
            onClick={() => setMode('today')}
          >
            Running it all yourself
          </button>
          <button
            type="button"
            className="lf-mode-btn lf-mode-btn--wellrun"
            aria-pressed={mode === 'with'}
            data-active={mode === 'with' || undefined}
            onClick={() => setMode('with')}
          >
            With wellrun
          </button>
        </div>

        <p className="lf-hint">
          Select any part of the business to see how work moves without pulling you in.
        </p>
      </div>

      {/* Isometric blueprint stage */}
      <div className="lf-stage" data-mode={mode}>
        <img
          src="/wellrun-1.jpeg"
          width={1376}
          height={768}
          loading="eager"
          decoding="async"
          alt="Isometric cutaway of a business showing the front counter, staff desks, stock and dispatch bay, and the upstairs owner's room."
          className="lf-img"
        />

        <div className="lf-pins" role="tablist" aria-label="Business areas">
          {ROOMS.map((room, idx) => {
            const isSelected = room.id === activeId;
            return (
              <button
                key={room.id}
                type="button"
                role="tab"
                id={`lf-tab-${room.id}`}
                aria-selected={isSelected}
                aria-controls={`lf-panel-${room.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveId(room.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className="lf-pin"
                data-active={isSelected || undefined}
                data-mode={mode}
                style={{ left: `${room.x}%`, top: `${room.y}%` }}
              >
                <span className="lf-pin-num">{room.index}</span>
                <span className="lf-pin-label">{room.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal room selector (ensures crisp tap targets on mobile & quick scan on desktop) */}
      <div className="lf-room-strip" role="tablist" aria-label="Select business area">
        {ROOMS.map((room) => {
          const isSelected = room.id === activeId;
          return (
            <button
              key={room.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(room.id)}
              className="lf-strip-btn"
              data-active={isSelected || undefined}
            >
              <span className="lf-strip-num">{room.index}</span>
              <span className="lf-strip-name">{room.label}</span>
            </button>
          );
        })}
      </div>

      {/* Editorial detail panel (hairline-divided, zero nested cards) */}
      <div
        id={`lf-panel-${activeRoom.id}`}
        role="tabpanel"
        aria-labelledby={`lf-tab-${activeRoom.id}`}
        className="lf-detail"
      >
        <div className="lf-detail-head">
          <span className="lf-detail-num">{activeRoom.index}</span>
          <h3 className="lf-detail-title">{activeRoom.label}</h3>
          <span className="lf-detail-state" data-mode={mode}>
            {mode === 'with' ? 'Team independent · Owner in control' : 'Depends on owner follow-up'}
          </span>
        </div>

        {mode === 'with' ? (
          <div className="lf-detail-grid lf-detail-grid--three">
            <div className="lf-col">
              <div className="lf-col-label">
                <Users size={15} strokeWidth={2} aria-hidden="true" />
                <span>What your team owns</span>
              </div>
              <p className="lf-col-body">{activeRoom.withWellrun.teamOwns}</p>
            </div>

            <div className="lf-col">
              <div className="lf-col-label">
                <Eye size={15} strokeWidth={2} aria-hidden="true" />
                <span>What you see without asking</span>
              </div>
              <p className="lf-col-body">{activeRoom.withWellrun.ownerSees}</p>
            </div>

            <div className="lf-col">
              <div className="lf-col-label">
                <CheckCircle2 size={15} strokeWidth={2} aria-hidden="true" />
                <span>How wellrun sets it up</span>
              </div>
              <p className="lf-col-body">{activeRoom.withWellrun.howWeDoIt}</p>
            </div>
          </div>
        ) : (
          <div className="lf-detail-grid lf-detail-grid--two">
            <div className="lf-col">
              <div className="lf-col-label lf-col-label--warn">
                <span>What happens on a busy day</span>
              </div>
              <p className="lf-col-body">{activeRoom.today.happening}</p>
            </div>

            <div className="lf-col">
              <div className="lf-col-label lf-col-label--warn">
                <span>Why it pulls you back in</span>
              </div>
              <p className="lf-col-body">{activeRoom.today.ownerPull}</p>
            </div>

            <div className="lf-switch-nudge">
              <button
                type="button"
                onClick={() => setMode('with')}
                className="lf-nudge-btn"
              >
                <span>See how this runs with wellrun</span>
                <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
