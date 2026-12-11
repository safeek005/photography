export interface NavItem {
  label: string;
  href: string;
}

export const BRAND = {
  name: "FRAME & FOREVER",
  tagline: "Every moment has a story. We make it last forever.",
  openingHeadline: "Some moments deserve to live forever.",
  openingLocation: "UDAIPUR · MUMBAI · EDITORIAL WEDDING CINEMA",
  copyrightYear: "2026",
} as const;

export const NAVIGATION: NavItem[] = [
  { label: "STORIES", href: "/#stories" },
  { label: "ABOUT", href: "/#about" },
  { label: "CONTACT", href: "/#contact" },
];

/**
 * Single editable WhatsApp configuration for the entire studio website.
 * Replace `phoneNumber` with the studio's real international number (digits only, no '+')
 * when deploying for a live photography business.
 */
export const WHATSAPP_CONFIG = {
  isSampleNumber: true,
  phoneNumber: "919820000108", // SAMPLE NUMBER — replace before live launch
  displayPhone: "+91 98200 00108",
  defaultMessage:
    "Hello Frame & Forever, we would love to enquire about wedding photography & cinematography availability for our upcoming celebration.",
} as const;

/**
 * Fictional demonstration contact details.
 * Replace with real studio credentials when onboarding a studio client.
 */
export const CONTACT_DETAILS = {
  isSampleContent: true,
  email: "hello@frameandforever.studio",
  phone: "+91 98200 00108",
  studioLocation: "14 Heritage Courtyard Lane, Colaba, Mumbai (Sample Studio)",
  availabilityNote: "Select 2026–2027 celebrations · Worldwide",
  instagramHandle: "@frameandforever.studio",
  instagramHref: "#contact",
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? WHATSAPP_CONFIG.defaultMessage
  );
  return `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${message}`;
}
