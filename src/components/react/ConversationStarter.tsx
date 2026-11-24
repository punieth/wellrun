import { useState } from 'react';
import { getPrimaryContactLink } from '@/config/contact';

const businessTypes = [
  'Jewellery store',
  'Clothing or retail shop',
  'Salon',
  'Distributor or wholesaler',
  'Other growing business',
] as const;

const focusAreas = [
  'Customer enquiries & follow-ups',
  'Billing, stock & order clarity',
  'Staff workflows & daily routines',
  'Owner reports & visibility',
  'Fixing or replacing clunky software',
] as const;

export default function ConversationStarter() {
  const [selectedBusiness, setSelectedBusiness] = useState<string>(businessTypes[0]);
  const [selectedFocus, setSelectedFocus] = useState<string>(focusAreas[0]);
  const [copied, setCopied] = useState(false);

  const note = `Hi Wellrun — I run a ${selectedBusiness.toLowerCase()} and would like to talk about improving ${selectedFocus.toLowerCase()}.`;
  const primaryContact = getPrimaryContactLink(note);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(note);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-[4px] border border-cloud/15 bg-ink p-6 text-cloud sm:p-7">
      <div className="flex items-center justify-between border-b border-cloud/15 pb-4">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-lime">
          Prepare your first note
        </p>
        <span className="text-xs text-cloud/60">2 quick taps</span>
      </div>

      <fieldset className="mt-5">
        <legend className="text-xs font-semibold uppercase tracking-[0.08em] text-cloud/75">
          1. Your business
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {businessTypes.map((type) => {
            const active = selectedBusiness === type;
            return (
              <button
                key={type}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedBusiness(type);
                  setCopied(false);
                }}
                className={`rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
                  active
                    ? 'border-lime bg-lime text-ink font-semibold'
                    : 'border-cloud/20 bg-cloud/5 text-cloud/85 hover:border-cloud/50'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="text-xs font-semibold uppercase tracking-[0.08em] text-cloud/75">
          2. What feels hardest right now
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {focusAreas.map((area) => {
            const active = selectedFocus === area;
            return (
              <button
                key={area}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedFocus(area);
                  setCopied(false);
                }}
                className={`rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
                  active
                    ? 'border-brand bg-brand text-cloud font-semibold'
                    : 'border-cloud/20 bg-cloud/5 text-cloud/85 hover:border-cloud/50'
                }`}
              >
                {area}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 rounded-[4px] border border-cloud/15 bg-cloud/5 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cloud/60">
          Your conversation note
        </p>
        <p className="mt-2 text-sm leading-relaxed text-cloud">{note}</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {primaryContact ? (
          <>
            <a
              href={primaryContact.href}
              target={primaryContact.external ? '_blank' : undefined}
              rel={primaryContact.external ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center justify-center rounded-[4px] bg-lime px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-lime-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              {primaryContact.label}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center rounded-[4px] border border-cloud/30 px-4 py-2.5 text-sm font-semibold text-cloud transition-colors duration-150 hover:border-cloud focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              {copied ? 'Copied' : 'Copy note'}
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center rounded-[4px] bg-lime px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-lime-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            {copied ? 'Copied to clipboard' : 'Copy this note'}
          </button>
        )}

        <p className="text-xs text-cloud/70" role="status" aria-live="polite">
          {copied ? 'Note copied — ready to paste and send.' : ''}
        </p>
      </div>
    </div>
  );
}
