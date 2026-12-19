import { useState } from 'react';
import {
  Badge,
  Check,
  Icon,
  Stage,
  Text,
  Window,
} from '../stageshow/kit';
import './signature-shift-stage.css';

interface ShiftStageSpec {
  step: 0 | 1 | 2;
  code: string;
  label: string;
  headline: string;
  summary: string;
  mapCaption: string;
  partnerTitle: string;
  partnerDetail: string;
  windowUrl: string;
  windowTitle: string;
  badgeText: string;
  badgeTone: 'warning' | 'accent' | 'success';
  rows: { title: string; meta: string; done: boolean }[];
}

const STAGES: ShiftStageSpec[] = [
  {
    step: 0,
    code: '01',
    label: 'Everything through you',
    headline: 'Every room routes back to your desk.',
    summary:
      'When routines live in people’s heads and scattered chats, capable staff still have to check with you on quotes, stock, and exceptions.',
    mapCaption: 'Operational gravity pulls upward into the owner’s room.',
    partnerTitle: 'Where wellrun starts',
    partnerDetail:
      'We sit down inside your business first, mapping where work stalls, where details get re-entered, and why routine decisions keep climbing back to you.',
    windowUrl: 'floor.status / today',
    windowTitle: 'Waiting on owner',
    badgeText: '4 escalations',
    badgeTone: 'warning',
    rows: [
      { title: 'Front counter · Confirm wholesale rate', meta: 'Waiting 42m', done: false },
      { title: 'Accounts · Check Inv #412 before calling', meta: 'Unverified', done: false },
      { title: 'Dispatch · Verify 20-unit stock count', meta: 'Phone call', done: false },
    ],
  },
  {
    step: 1,
    code: '02',
    label: 'Team owns the routine',
    headline: 'Handoffs move cleanly across the floor.',
    summary:
      'Simplified workflows, connected tools, and hands-on employee training let your staff quote, bill, pack, and follow up within clear boundaries.',
    mapCaption: 'Teams coordinate directly across rooms; only clean summaries rise upward.',
    partnerTitle: 'Process, practical tech & training',
    partnerDetail:
      'We tighten the routine, connect existing software, add focused automation or AI where useful, and train your employees until they run it with confidence.',
    windowUrl: 'ops.wellrun.in / floor',
    windowTitle: 'Handled by team',
    badgeText: '0 escalations',
    badgeTone: 'accent',
    rows: [
      { title: 'Ananya · Sent Rajesh quote using approved rules', meta: 'Logged', done: true },
      { title: 'Accounts · Overdue payment nudges dispatched', meta: 'On schedule', done: true },
      { title: 'Deepak · 5 orders packed, stock synced live', meta: 'Updated', done: true },
    ],
  },
  {
    step: 2,
    code: '03',
    label: 'Built to grow',
    headline: 'Your attention moves outward.',
    summary:
      'With reliable daily visibility and a self-reliant team, you recover the bandwidth to chase larger accounts, open a new branch, or step back with peace of mind.',
    mapCaption: 'Floor runs steadily; owner energy projects outward into growth.',
    partnerTitle: 'Your long-term technology partner',
    partnerDetail:
      'We stay with you beyond rollout, refining workflows, onboarding new hires onto your systems, and evolving your technology as the business scales.',
    windowUrl: 'ops.wellrun.in / owner',
    windowTitle: 'Owner growth view',
    badgeText: 'Floor on track',
    badgeTone: 'success',
    rows: [
      { title: 'Daily brief · Cash, stock & pending work clear', meta: 'Verified', done: true },
      { title: 'New distributor proposal · Ready for your call', meta: 'Growth', done: true },
      { title: 'Branch 2 playbook · Routines repeatable', meta: 'Ready', done: true },
    ],
  },
];

export default function SignatureShiftStage() {
  const [step, setStep] = useState<0 | 1 | 2>(1);
  const current = STAGES[step] ?? STAGES[0]!;

  return (
    <div className="ssx-root" data-step={step}>
      {/* Tactile 3-stage Shift Control + Range Slider */}
      <div className="ssx-controls">
        <div className="ssx-stops" role="tablist" aria-label="Stages of the shift">
          {STAGES.map((item) => {
            const active = item.step === step;
            return (
              <button
                key={item.code}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStep(item.step)}
                className="ssx-stop"
                data-active={active || undefined}
              >
                <span className="ssx-stop-code">{item.code}</span>
                <span className="ssx-stop-label">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="ssx-slider-wrap">
          <label htmlFor="ssx-range" className="sr-only">
            Slide between running every detail and growing the business
          </label>
          <span className="ssx-slider-end">Running</span>
          <input
            id="ssx-range"
            type="range"
            min={0}
            max={2}
            step={1}
            value={step}
            onChange={(e) => setStep(Number(e.target.value) as 0 | 1 | 2)}
            className="ssx-range"
            aria-valuetext={`${current.code}: ${current.label}`}
          />
          <span className="ssx-slider-end ssx-slider-end--grow">Growing</span>
        </div>
      </div>

      {/* Main 2-column synchronized canvas: Spatial Isometric Vector Map + Live Stageshow Signal */}
      <div className="ssx-grid">
        {/* Plane 1: Spatial Business Map with synchronized SVG operational flow */}
        <div className="ssx-map-pane">
          <div className="ssx-map-viewport">
            <img
              src="/wellrun-1.jpeg"
              width={1376}
              height={768}
              loading="eager"
              decoding="async"
              alt="Isometric business cutaway with operational flow lines illustrating how responsibilities move between rooms and the owner."
              className="ssx-map-img"
            />

            {/* Precision SVG Operational Flow Layer */}
            <svg
              className="ssx-flow-svg"
              viewBox="0 0 1000 560"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Stage 0: Escalation lines pulling upward into Owner's Room (520, 125) */}
              <g className="ssx-flow-group" data-visible={step === 0 || undefined}>
                <path d="M 230 275 Q 340 165 510 132" className="ssx-line ssx-line--warn" />
                <path d="M 490 400 Q 505 270 520 142" className="ssx-line ssx-line--warn" />
                <path d="M 755 260 Q 655 170 532 132" className="ssx-line ssx-line--warn" />
                <circle cx="520" cy="128" r="24" className="ssx-owner-ring ssx-owner-ring--warn" />
              </g>

              {/* Stage 1 & 2: Clean horizontal team handoffs across floor rooms */}
              <g className="ssx-flow-group" data-visible={step >= 1 || undefined}>
                <path d="M 235 282 Q 355 370 482 396" className="ssx-line ssx-line--team" />
                <path d="M 498 396 Q 635 360 752 268" className="ssx-line ssx-line--team" />
                <path d="M 245 274 Q 495 295 745 262" className="ssx-line ssx-line--team-soft" />
                <path d="M 520 382 L 520 148" className="ssx-line ssx-line--summary" />
              </g>

              {/* Stage 2: Outward growth vectors from Owner's Room */}
              <g className="ssx-flow-group" data-visible={step === 2 || undefined}>
                <path d="M 535 120 Q 660 68 855 68" className="ssx-line ssx-line--grow" />
                <path d="M 505 118 Q 375 68 180 74" className="ssx-line ssx-line--grow" />
                <circle cx="520" cy="128" r="22" className="ssx-owner-ring ssx-owner-ring--grow" />
                <circle cx="855" cy="68" r="7" className="ssx-grow-dot" />
                <circle cx="180" cy="74" r="7" className="ssx-grow-dot" />
              </g>

              {/* Room Anchor Nodes */}
              <circle cx="230" cy="278" r="8" className="ssx-node" />
              <circle cx="490" cy="400" r="8" className="ssx-node" />
              <circle cx="755" cy="262" r="8" className="ssx-node" />
              <circle
                cx="520"
                cy="128"
                r="10"
                className={
                  step === 2
                    ? 'ssx-node ssx-node--lime'
                    : step === 0
                      ? 'ssx-node ssx-node--warn'
                      : 'ssx-node ssx-node--brand'
                }
              />
            </svg>

            {/* Minimal architectural legend tags */}
            <div className="ssx-map-bar">
              <span className="ssx-map-pill" data-step={step}>
                {current.code} · {current.label}
              </span>
              <span className="ssx-map-cap">{current.mapCaption}</span>
            </div>
          </div>
        </div>

        {/* Plane 2 & 3: Synchronized Stageshow Signal + Partnership Lens */}
        <div className="ssx-side-pane">
          <div className="ssx-narrative">
            <h2 className="ssx-headline">{current.headline}</h2>
            <p className="ssx-summary">{current.summary}</p>
          </div>

          <div className="ssx-stage-wrap">
            <Stage width={420} height={248} className="ssx-stage">
              {() => (
                <Window url={current.windowUrl} className="ssx-win">
                  <div className="ssx-win-body">
                    <div className="ssx-win-head">
                      <Text className="ssx-win-title">{current.windowTitle}</Text>
                      <Badge
                        tone={current.badgeTone}
                        icon={
                          step === 2 ? <Icon name="check" size={12} /> : undefined
                        }
                      >
                        {current.badgeText}
                      </Badge>
                    </div>

                    <div className="ssx-win-rows">
                      {current.rows.map((row) => (
                        <div key={row.title} className="ssx-win-row" data-done={row.done || undefined}>
                          <Check on={row.done} pending={!row.done} size={14} />
                          <Text className="ssx-win-row-title">{row.title}</Text>
                          <span className="ssx-win-row-meta">{row.meta}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Window>
              )}
            </Stage>
          </div>

          <div className="ssx-partner">
            <p className="ssx-partner-title">{current.partnerTitle}</p>
            <p className="ssx-partner-body">{current.partnerDetail}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
