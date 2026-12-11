export const EVENT_TYPES = [
  "Multi-Day Wedding",
  "Intimate Wedding",
  "Pre-Wedding Session",
  "Engagement Ceremony",
  "Destination Celebration",
  "Editorial / Portrait Commission",
] as const;

export const PHOTOGRAPHY_SERVICES = [
  "Photography + Cinema Film (Full Commission)",
  "Editorial Photography Only",
  "Cinema Film Only",
  "Pre-Wedding & Portrait Session",
  "Multi-City / Custom Bespoke Coverage",
] as const;

export const BUDGET_RANGES = [
  "Prefer to discuss during consultation",
  "INR 4L – 7L (Sample Tier)",
  "INR 7L – 12L (Sample Tier)",
  "INR 12L+ / Multi-Day Destination (Sample Tier)",
] as const;

export const SAMPLE_ENQUIRY_PREFILL = {
  fullName: "Nandini Kapoor (Sample)",
  email: "nandini.sample@example.com",
  phone: "+91 98200 11223",
  eventType: "Multi-Day Wedding",
  eventDate: "2027-02-14",
  eventLocation: "Udaipur, Rajasthan",
  service: "Photography + Cinema Film (Full Commission)",
  budget: "INR 7L – 12L (Sample Tier)",
  message:
    "We are planning an intimate three-day lakeside celebration in February and fell in love with your warm, unhurried documentary aesthetic.",
} as const;
