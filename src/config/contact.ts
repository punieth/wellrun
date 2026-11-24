/**
 * Centralized contact and practice configuration for Wellrun.
 *
 * All contact links across the website (ConversationStarter, StartConversation,
 * SiteFooter) read from this single source of truth.
 */
export interface ContactConfig {
  businessName: string;
  location: string;
  /** Digits only with country code, e.g. '919459593232' */
  whatsappNumber: string | null;
  /** Human-readable WhatsApp number for display */
  whatsappDisplay: string | null;
  /** Direct business email address */
  email: string | null;
  /** Only render clickable tel: phone links when explicitly true */
  allowPhoneCalls: boolean;
}

export const contactConfig: ContactConfig = {
  businessName: 'Wellrun',
  location: 'Bengaluru, India',
  whatsappNumber: '919459593232',
  whatsappDisplay: '+91 94595 93232',
  email: 'hello@wellrun.in',
  allowPhoneCalls: false,
};

function sanitizeDigits(value: string | null): string | null {
  if (!value) return null;
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 ? digits : null;
}

function sanitizeEmail(value: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.includes('@') && trimmed.includes('.') ? trimmed : null;
}

/**
 * Returns a properly formatted wa.me link with no spaces or punctuation in the number,
 * optionally pre-filled with a URL-encoded message.
 */
export function getWhatsAppLink(message?: string): string | null {
  const digits = sanitizeDigits(contactConfig.whatsappNumber);
  if (!digits) return null;

  const base = `https://wa.me/${digits}`;
  if (message && message.trim().length > 0) {
    return `${base}?text=${encodeURIComponent(message.trim())}`;
  }

  return base;
}

/**
 * Returns an independent mailto: link with optional pre-filled subject and body.
 */
export function getEmailLink(options?: { subject?: string; body?: string }): string | null {
  const email = sanitizeEmail(contactConfig.email);
  if (!email) return null;

  const params: string[] = [];
  if (options?.subject && options.subject.trim().length > 0) {
    params.push(`subject=${encodeURIComponent(options.subject.trim())}`);
  }
  if (options?.body && options.body.trim().length > 0) {
    params.push(`body=${encodeURIComponent(options.body.trim())}`);
  }

  return params.length > 0 ? `mailto:${email}?${params.join('&')}` : `mailto:${email}`;
}

/**
 * Returns a tel: link only when phone calls are explicitly enabled in contactConfig.
 */
export function getPhoneLink(): string | null {
  if (!contactConfig.allowPhoneCalls) return null;
  const digits = sanitizeDigits(contactConfig.whatsappNumber);
  return digits ? `tel:+${digits}` : null;
}
