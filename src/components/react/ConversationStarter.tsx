import { useState } from 'react';
import { getEmailLink, getWhatsAppLink } from '@/config/contact';

interface BusinessTypeOption {
  id: string;
  label: string;
  subjectPhrase: string;
}

interface FocusAreaOption {
  id: string;
  label: string;
  actionPhrase: string;
}

const businessTypes: readonly BusinessTypeOption[] = [
  {
    id: 'jewellery',
    label: 'Jewellery store',
    subjectPhrase: 'a jewellery store',
  },
  {
    id: 'retail',
    label: 'Clothing or retail shop',
    subjectPhrase: 'a clothing or retail shop',
  },
  {
    id: 'salon',
    label: 'Salon',
    subjectPhrase: 'a salon',
  },
  {
    id: 'wholesale',
    label: 'Distributor or wholesaler',
    subjectPhrase: 'a distribution or wholesale business',
  },
  {
    id: 'other',
    label: 'Other growing business',
    subjectPhrase: 'a growing business',
  },
];

const focusAreas: readonly FocusAreaOption[] = [
  {
    id: 'enquiries',
    label: 'Customer enquiries & follow-ups',
    actionPhrase: 'improving customer enquiries and follow-ups',
  },
  {
    id: 'orders-stock',
    label: 'Billing, stock & order clarity',
    actionPhrase: 'getting better clarity on billing, stock, and orders',
  },
  {
    id: 'workflows',
    label: 'Staff workflows & daily routines',
    actionPhrase: 'simplifying staff workflows and daily routines',
  },
  {
    id: 'reporting',
    label: 'Owner reports & visibility',
    actionPhrase: 'getting clearer daily reports and business visibility',
  },
  {
    id: 'software',
    label: 'Fixing or replacing clunky software',
    actionPhrase: 'fixing or replacing software that isn’t working well for us',
  },
];

export function buildConversationMessage(
  business: BusinessTypeOption,
  focus: FocusAreaOption,
): string {
  return `Hi Wellrun — I run ${business.subjectPhrase} and would like to talk about ${focus.actionPhrase}.`;
}

export default function ConversationStarter() {
  const [selectedBusiness, setSelectedBusiness] = useState<BusinessTypeOption>(businessTypes[0]);
  const [selectedFocus, setSelectedFocus] = useState<FocusAreaOption>(focusAreas[0]);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const note = buildConversationMessage(selectedBusiness, selectedFocus);
  const whatsappHref = getWhatsAppLink(note);
  const emailHref = getEmailLink({
    subject: 'Conversation about my business',
    body: note,
  });

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(note);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 3000);
    } catch {
      setCopyStatus('failed');
    }
  };

  return (
    <div className="rounded-[4px] border border-cloud/15 bg-ink p-5 text-cloud sm:p-7">
      <div className="flex items-center justify-between border-b border-cloud/15 pb-4">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-lime">
          Prepare your first message
        </p>
        <span className="text-xs text-cloud/65">2 quick taps</span>
      </div>

      <fieldset className="mt-5">
        <legend className="text-xs font-semibold uppercase tracking-[0.08em] text-cloud/80">
          1. Your business
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {businessTypes.map((type) => {
            const active = selectedBusiness.id === type.id;
            return (
              <button
                key={type.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedBusiness(type);
                  setCopyStatus('idle');
                }}
                className={`min-h-[40px] rounded-[4px] border px-3.5 py-2 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime sm:min-h-[36px] sm:text-xs ${
                  active
                    ? 'border-lime bg-lime text-ink font-semibold'
                    : 'border-cloud/20 bg-cloud/5 text-cloud/85 hover:border-cloud/50'
                }`}
              >
                {type.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="text-xs font-semibold uppercase tracking-[0.08em] text-cloud/80">
          2. What feels hardest right now
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {focusAreas.map((area) => {
            const active = selectedFocus.id === area.id;
            return (
              <button
                key={area.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedFocus(area);
                  setCopyStatus('idle');
                }}
                className={`min-h-[40px] rounded-[4px] border px-3.5 py-2 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime sm:min-h-[36px] sm:text-xs ${
                  active
                    ? 'border-brand bg-brand text-cloud font-semibold'
                    : 'border-cloud/20 bg-cloud/5 text-cloud/85 hover:border-cloud/50'
                }`}
              >
                {area.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 rounded-[4px] border border-cloud/15 bg-cloud/5 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cloud/65">
          Your message
        </p>
        <p className="mt-2 select-all text-sm leading-relaxed text-cloud">{note}</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] bg-lime px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-lime-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            Send on WhatsApp
          </a>
        ) : null}

        {emailHref ? (
          <a
            href={emailHref}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] border border-cloud/35 px-4 py-2.5 text-sm font-semibold text-cloud transition-colors duration-150 hover:border-cloud focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            Send by email
          </a>
        ) : null}

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[40px] items-center justify-center rounded-[4px] px-2.5 py-2 text-xs font-semibold text-cloud/80 underline decoration-cloud/35 underline-offset-4 transition-colors duration-150 hover:text-lime hover:decoration-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
        >
          {copyStatus === 'copied' ? 'Copied' : 'Copy message'}
        </button>
      </div>

      <p
        className={`mt-3 min-h-[1.25rem] text-xs ${
          copyStatus === 'failed' ? 'text-lime' : 'text-cloud/75'
        }`}
        role="status"
        aria-live="polite"
      >
        {copyStatus === 'copied'
          ? 'Message copied — ready to paste and send.'
          : copyStatus === 'failed'
            ? 'Could not copy automatically. Select the message above to copy it.'
            : ''}
      </p>
    </div>
  );
}
