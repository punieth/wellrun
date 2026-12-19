import { CheckCircle2, Clock, PhoneMissed, Sparkles } from 'lucide-react';
import './tuesday-diptych.css';

export default function TuesdayDiptych() {
  return (
    <div className="td-grid">
      {/* BEFORE: Directly visible: Running every thread */}
      <article className="td-panel td-panel--before">
        <header className="td-head">
          <span className="td-tag td-tag--before">Running every thread</span>
          <span className="td-clock">Tuesday · All day</span>
        </header>

        <h3 className="td-title">
          Good people still have to check with you.
        </h3>

        <p className="td-lead">
          When prices, stock, and customer history live across personal chats and paper registers,
          routine work naturally climbs back to the owner’s desk.
        </p>

        {/* Compact visual vignette: pure CSS/HTML so it is 100% crisp at 320px and needs zero JS */}
        <div className="td-scene td-scene--before" aria-label="Illustrative example of routine interruptions">
          <div className="td-notif">
            <PhoneMissed size={15} strokeWidth={2} className="td-ico td-ico--warn" aria-hidden="true" />
            <div className="td-notif-copy">
              <span className="td-notif-title">Floor desk · 3 calls</span>
              <span className="td-notif-body">“Confirm discount on bulk order before billing?”</span>
            </div>
            <span className="td-notif-time">11:40</span>
          </div>

          <div className="td-notif">
            <Clock size={15} strokeWidth={2} className="td-ico td-ico--warn" aria-hidden="true" />
            <div className="td-notif-copy">
              <span className="td-notif-title">WhatsApp · 12 unread</span>
              <span className="td-notif-body">“Sir, did the morning dispatch leave for Tumkur?”</span>
            </div>
            <span className="td-notif-time">16:15</span>
          </div>

          <div className="td-notif td-notif--muted">
            <Clock size={15} strokeWidth={2} className="td-ico td-ico--warn" aria-hidden="true" />
            <div className="td-notif-copy">
              <span className="td-notif-title">End of day · Still piecing it together</span>
              <span className="td-notif-body">Checking notebooks and calling accounts for today’s dues</span>
            </div>
            <span className="td-notif-time">20:30</span>
          </div>
        </div>

        <p className="td-outcome td-outcome--before">
          Bigger plans (new customers, better margins, a second location) keep waiting for a quieter week.
        </p>
      </article>

      {/* AFTER: Directly visible: Team owns routine, owner leads growth */}
      <article className="td-panel td-panel--after">
        <header className="td-head">
          <span className="td-tag td-tag--after">With wellrun</span>
          <span className="td-clock td-clock--after">Same Tuesday</span>
        </header>

        <h3 className="td-title">
          Your team runs the routine. You choose where to focus.
        </h3>

        <p className="td-lead">
          Clear handoffs, connected tools, and trained staff keep everyday orders moving cleanly, while
          reliable daily numbers reach you without chasing anyone.
        </p>

        <div className="td-scene td-scene--after" aria-label="Illustrative example of calm visibility and team ownership">
          <div className="td-notif td-notif--calm">
            <CheckCircle2 size={15} strokeWidth={2} className="td-ico td-ico--brand" aria-hidden="true" />
            <div className="td-notif-copy">
              <span className="td-notif-title">Handled by your team</span>
              <span className="td-notif-body">Enquiries quoted within approved rules · 6 dispatches logged</span>
            </div>
            <span className="td-notif-time td-notif-time--ok">Synced</span>
          </div>

          <div className="td-notif td-notif--calm">
            <Sparkles size={15} strokeWidth={2} className="td-ico td-ico--brand" aria-hidden="true" />
            <div className="td-notif-copy">
              <span className="td-notif-title">Owner Daily Brief · 6:30 PM</span>
              <span className="td-notif-body">Cash collected, overdue nudges sent · 1 restock decision ready</span>
            </div>
            <span className="td-notif-time td-notif-time--ok">1 brief</span>
          </div>

          <div className="td-capacity-bar">
            <span className="td-capacity-label">Recovered time goes where you decide:</span>
            <span className="td-capacity-items">Key accounts · Expansion · Strategic review · Peace of mind</span>
          </div>
        </div>

        <p className="td-outcome td-outcome--after">
          You keep full visibility and control, without having to hold every thread by hand.
        </p>
      </article>
    </div>
  );
}
