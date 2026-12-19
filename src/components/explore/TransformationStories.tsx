import { useLayoutEffect, useRef, useState } from 'react';
import { FileText, MessageCircle, Package } from 'lucide-react';
import {
  Avatar,
  Badge,
  Check,
  Connector,
  Icon,
  Meter,
  Roll,
  Stage,
  States,
  Text,
  type Act,
  type Rect,
} from '../stageshow/kit';
import './transformation-stories.css';

type StepBeat = { step: number };
const S0: StepBeat = { step: 0 };
const S2: StepBeat = { step: 2 };

function makeLoop(leadMs: number) {
  return async (a: Act<StepBeat>) => {
    await a.wait(leadMs);
    await a.set({ step: 1 });
    await a.wait(900);
    await a.set({ step: 2 });
    await a.wait(2800);
    await a.set({ step: 0 });
    await a.wait(900);
  };
}

const delegateLoop = makeLoop(450);
const syncLoop = makeLoop(700);
const visibilityLoop = makeLoop(900);
const growthLoop = makeLoop(1100);

function useSlotWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(320);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setWidth(Math.max(220, Math.round(el.getBoundingClientRect().width)));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, width] as const;
}

/* ---------------- Story 01: Confident delegation (Wholesale desk) ---------------- */

function DelegationStage() {
  const [ref, width] = useSlotWidth();
  const compact = width < 330;

  return (
    <div ref={ref} className="ts-stage-wrap">
      <Stage<StepBeat>
        width={width}
        height={compact ? 216 : 200}
        initial={S0}
        poster={S2}
        play="loop"
        script={delegateLoop}
        className="ts-stage"
      >
        {(s) => (
          <div className="ts-panel">
            <div className="ts-panel-head">
              <div className="ts-person">
                <Avatar name="Ananya" size={22} tone="accent" />
                <Text className="ts-panel-title">Sales desk · Ananya</Text>
              </div>
              <States
                value={s.step >= 2 ? 'sent' : s.step === 1 ? 'checked' : 'new'}
                align="end"
                states={{
                  new: <Badge tone="neutral">Quote request</Badge>,
                  checked: <Badge tone="accent">Within rules</Badge>,
                  sent: (
                    <Badge tone="success" icon={<Icon name="check" size={12} />}>
                      Sent
                    </Badge>
                  ),
                }}
              />
            </div>

            <div className="ts-rows">
              <div className="ts-row" data-on={s.step >= 1 || undefined}>
                <Check on={s.step >= 1} pending={s.step === 0} size={14} />
                <Text className="ts-row-text">Standard tier price verified</Text>
              </div>
              <div className="ts-row" data-on={s.step >= 2 || undefined}>
                <Check on={s.step >= 2} pending={s.step === 1} size={14} />
                <Text className="ts-row-text">Quote sent · Owner not interrupted</Text>
              </div>
            </div>

            <div className="ts-foot">
              <span className="ts-foot-meta">Escalates to owner only above custom discount limit</span>
            </div>
          </div>
        )}
      </Stage>
    </div>
  );
}

/* ---------------- Story 02: Less repetitive work (Service & operations) ---------------- */

const SYNC_TARGETS = [
  { id: 'parts', label: 'Parts', delta: 'Updated', Icon: Package },
  { id: 'bill', label: 'Accounts', delta: 'Billed', Icon: FileText },
  { id: 'client', label: 'Customer', delta: 'Notified', Icon: MessageCircle },
] as const;

function LessDuplicationStage() {
  const [ref, width] = useSlotWidth();
  const compact = width < 340;

  return (
    <div ref={ref} className="ts-stage-wrap">
      <Stage<StepBeat>
        width={width}
        height={compact ? 216 : 200}
        initial={S0}
        poster={S2}
        play="loop"
        script={syncLoop}
        className="ts-stage"
      >
        {(s, rect) => {
          const active = s.step >= 1;
          const right = (r: Rect) => ({ x: r.x + r.width, y: r.y + r.height / 2 });
          const left = (r: Rect) => ({ x: r.x, y: r.y + r.height / 2 });
          const from = rect('src-job');

          return compact ? (
            /* Clean mobile-native stacked sync flow (no cramped horizontal arrows on 320px screens) */
            <div className="ts-panel">
              <div className="ts-panel-head">
                <Text className="ts-panel-title">Job #318 · Confirmed once</Text>
                <Badge tone={active ? 'success' : 'neutral'}>
                  {active ? 'Synced' : 'Entered'}
                </Badge>
              </div>
              <div className="ts-rows">
                {SYNC_TARGETS.map((t, i) => {
                  const done = s.step >= (i === 0 ? 1 : 2);
                  return (
                    <div key={t.id} className="ts-row ts-row--split" data-on={done || undefined}>
                      <Check on={done} pending={!done && s.step >= 1} size={14} />
                      <Text className="ts-row-text">{t.label}</Text>
                      <span className="ts-delta" data-on={done || undefined}>
                        {t.delta}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <>
              <span className="ts-src" data-target="src-job" data-on={active || undefined}>
                <span className="ts-src-code">#318</span>
                <Text>Job logged</Text>
              </span>

              <div className="ts-targets">
                {SYNC_TARGETS.map((t, i) => {
                  const done = s.step >= (i === 0 ? 1 : 2);
                  return (
                    <span
                      key={t.id}
                      className="ts-target"
                      data-target={`dest-${t.id}`}
                      data-on={done || undefined}
                    >
                      <t.Icon size={13} strokeWidth={2} className="ts-target-ico" aria-hidden />
                      <Text className="ts-target-label">{t.label}</Text>
                      <span className="ts-delta" data-on={done || undefined}>
                        {t.delta}
                      </span>
                    </span>
                  );
                })}
              </div>

              {from &&
                SYNC_TARGETS.map((t, i) => {
                  const to = rect(`dest-${t.id}`);
                  return to ? (
                    <Connector
                      key={t.id}
                      from={right(from)}
                      to={left(to)}
                      route="step"
                      show={active}
                      className={`ts-line ts-line--${i}`}
                    />
                  ) : null;
                })}
            </>
          );
        }}
      </Stage>
    </div>
  );
}

/* ---------------- Story 03: Visibility without chasing ---------------- */

function VisibilityStage() {
  const [ref, width] = useSlotWidth();
  const compact = width < 330;

  return (
    <div ref={ref} className="ts-stage-wrap">
      <Stage<StepBeat>
        width={width}
        height={compact ? 216 : 200}
        initial={S0}
        poster={S2}
        play="loop"
        script={visibilityLoop}
        className="ts-stage"
      >
        {(s) => (
          <div className="ts-panel">
            <div className="ts-panel-head">
              <Text className="ts-panel-title">Daily Operations Summary</Text>
              <Badge tone={s.step >= 2 ? 'success' : 'neutral'}>
                {s.step >= 2 ? 'Up to date' : 'Collecting'}
              </Badge>
            </div>

            <div className="ts-rows">
              <div className="ts-row ts-row--split" data-on={s.step >= 1 || undefined}>
                <Check on={s.step >= 1} pending={s.step === 0} size={14} />
                <Text className="ts-row-text">Collections &amp; overdue dues</Text>
                <span className="ts-val">Synced</span>
              </div>
              <div className="ts-row ts-row--split" data-on={s.step >= 1 || undefined}>
                <Check on={s.step >= 1} pending={s.step === 0} size={14} />
                <Text className="ts-row-text">Dispatches &amp; low-stock alerts</Text>
                <span className="ts-val">Clear</span>
              </div>
              <div className="ts-row ts-row--split ts-row--highlight" data-on={s.step >= 2 || undefined}>
                <Check on={s.step >= 2} pending={s.step === 1} size={14} />
                <Text className="ts-row-text">Items needing your call</Text>
                <span className="ts-val ts-val--accent">
                  <Roll variant="fade">{s.step >= 2 ? '1 item' : 'Checking'}</Roll>
                </span>
              </div>
            </div>
          </div>
        )}
      </Stage>
    </div>
  );
}

/* ---------------- Story 04: Capacity to grow (Repeatable routines & onboarding) ---------------- */

function GrowthCapacityStage() {
  const [ref, width] = useSlotWidth();
  const compact = width < 330;

  return (
    <div ref={ref} className="ts-stage-wrap">
      <Stage<StepBeat>
        width={width}
        height={compact ? 216 : 200}
        initial={S0}
        poster={S2}
        play="loop"
        script={growthLoop}
        className="ts-stage"
      >
        {(s) => (
          <div className="ts-panel">
            <div className="ts-panel-head">
              <Text className="ts-panel-title">Repeatable standards</Text>
              <Badge
                tone={s.step >= 2 ? 'success' : 'neutral'}
                icon={s.step >= 2 ? <Icon name="check" size={12} /> : undefined}
              >
                {s.step >= 2 ? 'Ready to expand' : 'Standardising'}
              </Badge>
            </div>

            <div className="ts-branches">
              <div className="ts-branch">
                <div className="ts-branch-top">
                  <Text className="ts-row-text">Main location · Daily routines</Text>
                  <span className="ts-pct" data-done={s.step >= 1 || undefined}>
                    {s.step >= 1 ? 'Team-led' : 'In transition'}
                  </span>
                </div>
                <Meter value={s.step >= 1 ? 1 : 0.72} />
              </div>

              <div className="ts-branch">
                <div className="ts-branch-top">
                  <Text className="ts-row-text">Second branch · New staff onboarding</Text>
                  <span className="ts-pct" data-done={s.step >= 2 || undefined}>
                    {s.step >= 2 ? 'Same playbook' : 'Setting up'}
                  </span>
                </div>
                <Meter value={s.step >= 2 ? 1 : 0.56} />
              </div>
            </div>
          </div>
        )}
      </Stage>
    </div>
  );
}

const STORIES = [
  {
    index: '01',
    theme: 'Confident delegation',
    title: 'Employees handle everyday work within clear rules',
    before:
      'Staff hesitate on routine quotes, discounts, or follow-ups, so small decisions keep coming back to you.',
    after:
      'Clear routines, shared pricing rules, and practical training let your team resolve routine work cleanly while escalating only true exceptions.',
    Visual: DelegationStage,
  },
  {
    index: '02',
    theme: 'Less repetitive work',
    title: 'Details are entered once instead of copied across three places',
    before:
      'Orders, stock updates, and billing get retyped between WhatsApp, spreadsheets, and accounting tools, creating avoidable mistakes.',
    after:
      'We connect the tools your team already relies on (or build focused workflows where needed) so one update flows everywhere automatically.',
    Visual: LessDuplicationStage,
  },
  {
    index: '03',
    theme: 'Visibility without chasing',
    title: 'Reliable numbers reach you without calling around',
    before:
      'Getting an honest picture of sales, pending work, or overdue payments means chasing multiple employees and checking separate registers.',
    after:
      'Clean operational records feed a simple daily summary, giving you confidence and control whether you are on the floor or out meeting clients.',
    Visual: VisibilityStage,
  },
  {
    index: '04',
    theme: 'Capacity to grow',
    title: 'Systems that make hiring and expansion repeatable',
    before:
      'Every new hire takes months to learn unwritten habits, and opening a new branch feels too risky because standards depend on your presence.',
    after:
      'Documented routines and practical software turn how your best people work into a repeatable operating standard, giving you room to grow.',
    Visual: GrowthCapacityStage,
  },
] as const;

export default function TransformationStories() {
  return (
    <div className="ts-list">
      {STORIES.map((story) => (
        <article key={story.index} className="ts-item">
          <div className="ts-copy">
            <div className="ts-meta">
              <span className="ts-index">{story.index}</span>
              <span className="ts-theme">{story.theme}</span>
            </div>
            <h3 className="ts-title">{story.title}</h3>

            <dl className="ts-contrast">
              <div className="ts-contrast-row">
                <dt className="ts-dt ts-dt--before">Before</dt>
                <dd className="ts-dd ts-dd--before">{story.before}</dd>
              </div>
              <div className="ts-contrast-row">
                <dt className="ts-dt ts-dt--after">With wellrun</dt>
                <dd className="ts-dd ts-dd--after">{story.after}</dd>
              </div>
            </dl>
          </div>

          <div className="ts-visual">
            <story.Visual />
          </div>
        </article>
      ))}
      <p className="ts-disclaimer">
        Illustrative operational examples showing how routines, teams, and practical technology work together.
      </p>
    </div>
  );
}
