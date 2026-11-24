/**
 * Centralized contact channel configuration for Wellrun.
 *
 * Leave values as `null` until real business contact details are ready.
 * When populated, the contact section automatically enables a live CTA
 * pre-filled with the user's conversation note.
 */
export interface ContactConfig {
  /** Digits only with country code, e.g. '9198XXXXXXXX' */
  whatsappNumber: string | null;
  /** Direct business email address, e.g. 'hello@yourdomain.in' */
  email: string | null;
}

export const contactConfig: ContactConfig = {
  whatsappNumber: null,
  email: null,
};

export function getPrimaryContactLink(message: string): {
  label: string;
  href: string;
  external: boolean;
} | null {
  if (contactConfig.whatsappNumber) {
    const cleanNumber = contactConfig.whatsappNumber.replace(/\D/g, '');
    return {
      label: 'Send on WhatsApp',
      href: `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`,
      external: true,
    };
  }

  if (contactConfig.email) {
    const subject = encodeURIComponent('Conversation about my business');
    const body = encodeURIComponent(message);
    return {
      label: 'Send by email',
      href: `mailto:${contactConfig.email}?subject=${subject}&body=${body}`,
      external: false,
    };
  }

  return null;
}
