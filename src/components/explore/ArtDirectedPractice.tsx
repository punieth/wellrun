import { Icon, LockScreen, Notification, Phone, WALLPAPER } from '../stageshow/kit';
import './art-directed-practice.css';

export default function ArtDirectedPractice() {
  return (
    <div className="adp-list">
      {/* SPREAD 1: Literal physical business artifact (stamped order slip) */}
      <article className="adp-spread">
        <div className="adp-copy">
          <h3 className="adp-title">Enter it once. Stop copying it three times.</h3>
          <p className="adp-body">
            When an order is confirmed at the desk, stock, billing, and the customer update move
            together. Your team stops retyping the same numbers across WhatsApp, spreadsheets, and
            accounting software.
          </p>
        </div>

        <div className="adp-visual adp-visual--paper" aria-label="Illustrative order slip updating stock, billing, and customer notification together">
          <div className="adp-slip-stack">
            <div className="adp-slip adp-slip--back" aria-hidden="true" />
            <div className="adp-slip adp-slip--mid" aria-hidden="true" />
            <div className="adp-slip adp-slip--front">
              <div className="adp-slip-head">
                <span className="adp-slip-title">Order #318</span>
                <span className="adp-slip-stamp">Entered once</span>
              </div>
              <p className="adp-slip-sub">Apex Electricals, 20 units (1.5T Copper Coils)</p>
              <dl className="adp-slip-ledger">
                <div className="adp-slip-row">
                  <dt>Warehouse stock</dt>
                  <dd>Reserved from Bay B</dd>
                </div>
                <div className="adp-slip-row">
                  <dt>Accounts &amp; GST bill</dt>
                  <dd>Drafted automatically</dd>
                </div>
                <div className="adp-slip-row">
                  <dt>Customer update</dt>
                  <dd>Dispatch time sent on WhatsApp</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </article>

      {/* SPREAD 2: Realistic software capability (grounded phone brief) */}
      <article className="adp-spread adp-spread--flip">
        <div className="adp-copy">
          <h3 className="adp-title">Know where things stand without calling around.</h3>
          <p className="adp-body">
            Sales, dispatch, and overdue payments come together into one honest daily summary. You
            make decisions from reliable numbers whether you are on the floor or out meeting
            clients.
          </p>
        </div>

        <div className="adp-visual adp-visual--cloud" aria-label="Illustrative evening brief notification on an owner's phone">
          <div className="adp-phone-crop">
            <Phone
              width={276}
              frame="pro"
              dark
              wallpaper={WALLPAPER}
              className="adp-phone"
            >
              <LockScreen size="satellite" stack="top" time="7:00" date="Tuesday">
                <Notification
                  icon={<Icon name="bolt" filled size={18} />}
                  title="wellrun Daily Brief"
                  body="₹1.42L billed today. 2 items low on stock. 3 overdue reminders sent."
                  time="now"
                />
              </LockScreen>
            </Phone>
          </div>
        </div>
      </article>

      {/* SPREAD 3: Pure Swiss editorial typography (no cards, no borders, hairline ledger) */}
      <article className="adp-spread">
        <div className="adp-copy">
          <h3 className="adp-title">Let your team handle routine work with confidence.</h3>
          <p className="adp-body">
            Clear rules, practical training, and tools your staff actually use mean everyday quotes
            and follow-ups happen on time, without every small question waiting on you.
          </p>
        </div>

        <div className="adp-visual adp-visual--editorial">
          <div className="adp-table" role="table" aria-label="Illustrative division of everyday work">
            <div className="adp-table-head" role="row">
              <span role="columnheader">Everyday situation</span>
              <span role="columnheader">Handled by</span>
            </div>
            <div className="adp-table-row" role="row">
              <span role="cell" className="adp-table-task">Standard customer quote</span>
              <span role="cell" className="adp-table-owner">Sales desk</span>
            </div>
            <div className="adp-table-row" role="row">
              <span role="cell" className="adp-table-task">Reorder below stock limit</span>
              <span role="cell" className="adp-table-owner">Storekeeper</span>
            </div>
            <div className="adp-table-row" role="row">
              <span role="cell" className="adp-table-task">Gentle payment reminder</span>
              <span role="cell" className="adp-table-owner">Scheduled automatically</span>
            </div>
            <div className="adp-table-row adp-table-row--highlight" role="row">
              <span role="cell" className="adp-table-task">Custom discount or new distributor</span>
              <span role="cell" className="adp-table-owner adp-table-owner--brand">Your call</span>
            </div>
          </div>
        </div>
      </article>

      <p className="adp-note">
        Illustrative examples showing how clearer routines and practical tools work together.
      </p>
    </div>
  );
}
