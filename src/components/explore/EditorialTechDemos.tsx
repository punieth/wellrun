import './editorial-tech-demos.css';

const overdueRows = [
  { customer: 'Kaveri Hardware', age: '38 days', amount: '₹84,500' },
  { customer: 'Deccan Electricals', age: '34 days', amount: '₹1,12,000' },
  { customer: 'Sri Balaji Traders', age: '31 days', amount: '₹46,200' },
] as const;

const connectedUpdates = [
  { area: 'Inventory', headline: 'Bay B', detail: '20 units reserved' },
  { area: 'Billing', headline: 'GST #318', detail: '₹1,36,000 drafted' },
  { area: 'Customer', headline: 'WhatsApp', detail: 'Dispatch time sent' },
] as const;

export default function EditorialTechDemos() {
  return (
    <div className="etd-stack">
      {/* DEMO 1: Practical AI answer excerpt (typographic focal point, zero left border, zero table chrome) */}
      <article className="etd-row etd-row--query">
        <div className="etd-copy">
          <h3 className="etd-title">
            Reliable answers,{' '}
            <span className="etd-title-muted">without chasing anyone.</span>
          </h3>
          <p className="etd-body">
            Ask plain questions about overdue payments, slow stock, or margins and get clear
            answers drawn from your own billing and inventory records.
          </p>
        </div>

        <div
          className="etd-stage etd-stage--dark"
          aria-label="Illustrative example showing an owner asking about overdue invoices and seeing a total of 2,42,700 rupees across three accounts"
        >
          <p className="etd-question">
            &ldquo;Which repeat customers have invoices overdue past 30 days?&rdquo;
          </p>

          <div className="etd-answer">
            <div className="etd-figure">₹2,42,700</div>
            <div className="etd-figure-sub">overdue across 3 repeat accounts</div>
          </div>

          <ul className="etd-records" aria-label="Supporting sample accounts">
            {overdueRows.map((row) => (
              <li className="etd-record-item" key={row.customer}>
                <span className="etd-record-name">{row.customer}</span>
                <span className="etd-record-age">{row.age}</span>
                <span className="etd-record-amt">{row.amount}</span>
              </li>
            ))}
          </ul>

          <p className="etd-caption-dark">Illustrative example using sample figures.</p>
        </div>
      </article>

      {/* DEMO 2: Connected cause-and-effect scale composition (zero buttons, cursors, logs, or cards) */}
      <article className="etd-row etd-row--sync">
        <div
          className="etd-stage etd-stage--scale"
          aria-label="Illustrative cause and effect: one order entry updates inventory, GST billing, and customer WhatsApp confirmation"
        >
          <div className="etd-cause">
            <span className="etd-cause-big">1 entry.</span>
            <span className="etd-cause-context">
              Apex Electricals, 20 units confirmed at the counter.
            </span>
          </div>

          <div className="etd-effects">
            {connectedUpdates.map((item) => (
              <div className="etd-effect" key={item.area}>
                <span className="etd-effect-area">{item.area}</span>
                <strong className="etd-effect-head">{item.headline}</strong>
                <span className="etd-effect-detail">{item.detail}</span>
              </div>
            ))}
          </div>

          <p className="etd-caption-light">Illustrative example of connected business systems.</p>
        </div>

        <div className="etd-copy">
          <h3 className="etd-title">
            Enter it once.{' '}
            <span className="etd-title-muted">Everything else stays in sync.</span>
          </h3>
          <p className="etd-body">
            When your team confirms an order once, stock, GST billing, and customer updates can
            move together automatically instead of being retyped across spreadsheets and chats.
          </p>
        </div>
      </article>
    </div>
  );
}
