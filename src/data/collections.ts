export type CollectionLayoutType =
  | "panoramic"
  | "editorial-split"
  | "overlapping-duet"
  | "portrait-monolith"
  | "staggered-pair"
  | "couture-spread";

export interface CollectionCategory {
  id: string;
  index: string;
  category: string;
  title: string;
  subtitle: string;
  location: string;
  storySlug: string;
  layout: CollectionLayoutType;
  primaryImage: string;
  primaryAlt: string;
  secondaryImage?: string;
  secondaryAlt?: string;
}

export const COLLECTIONS_HEADER = {
  label: "CURATED PORTFOLIOS",
  headline: "Six expressions of love and light.",
} as const;

export const COLLECTIONS: CollectionCategory[] = [
  {
    id: "weddings",
    index: "01",
    category: "WEDDINGS",
    title: "Aarav & Meera",
    subtitle: "Marble pavilions, dusk pheras, and heirloom grace.",
    location: "Udaipur, Rajasthan",
    storySlug: "udaipur-royal-wedding",
    layout: "panoramic",
    primaryImage: "/images/col-wedding-hands.jpg",
    primaryAlt:
      "Close-up of Indian bride and groom holding hands in embroidered sherwani and crimson chooda bangles against obsidian backdrop",
  },
  {
    id: "pre-weddings",
    index: "02",
    category: "PRE-WEDDINGS",
    title: "Kabir & Ananya",
    subtitle: "Sun-drenched meadows and unscripted golden hour intimacy.",
    location: "Jaipur & Aravalli Ridge",
    storySlug: "jaipur-golden-hour",
    layout: "editorial-split",
    primaryImage: "/images/story2-3.jpg",
    primaryAlt:
      "Couple laughing in candid motion along a sunlit heritage sandstone colonnade at twilight",
    secondaryImage: "/images/col-prewedding-sunset.jpg",
    secondaryAlt:
      "Golden sunset silhouette over Jal Mahal palace waters in Jaipur",
  },
  {
    id: "engagements",
    index: "03",
    category: "ENGAGEMENTS",
    title: "Rohan & Tara",
    subtitle: "Taper candles, conservatory arches, and midnight toasts.",
    location: "Colaba, Mumbai",
    storySlug: "mumbai-candlelit-engagement",
    layout: "overlapping-duet",
    primaryImage: "/images/col-engagement-stage.jpg",
    primaryAlt:
      "Floral conservatory engagement arch draped with embroidered crimson bridal silk",
    secondaryImage: "/images/story3-2.jpg",
    secondaryAlt:
      "Close-up of couple exchanging an heirloom ring under warm chandelier bokeh",
  },
  {
    id: "portraits",
    index: "04",
    category: "PORTRAITS",
    title: "Vikram & Elena",
    subtitle: "Architectural stillness and honest natural light.",
    location: "New Delhi",
    storySlug: "delhi-fine-art-portraits",
    layout: "portrait-monolith",
    primaryImage: "/images/brand-story.jpg",
    primaryAlt:
      "Fine-art editorial portrait of an Indian bride laughing softly behind an embroidered veil",
  },
  {
    id: "celebrations",
    index: "05",
    category: "CELEBRATIONS",
    title: "Dev & Rhea",
    subtitle: "Rose petal showers, sandstone forts, and starlit sangeet nights.",
    location: "Mehrangarh, Jodhpur",
    storySlug: "jodhpur-palace-celebration",
    layout: "staggered-pair",
    primaryImage: "/images/story1-3.jpg",
    primaryAlt:
      "Indian bride and groom smiling under a shower of fresh rose petals on a palace staircase",
    secondaryImage: "/images/col-celebration-courtyard.jpg",
    secondaryAlt:
      "Royal pink-sandstone facade of Jaipur City Palace in soft morning light",
  },
  {
    id: "fashion-editorial",
    index: "06",
    category: "FASHION & EDITORIAL",
    title: "Autumn Couture Study",
    subtitle: "Handwoven textiles, heirloom gold, and movement in light.",
    location: "Mumbai Atelier",
    storySlug: "atelier-bridal-editorial",
    layout: "couture-spread",
    primaryImage: "/images/col-editorial-emerald.jpg",
    primaryAlt:
      "High-fashion Indian bridal couture portrait in emerald-and-gold silk lehenga inside a moody heritage archway",
    secondaryImage: "/images/indian-bride-atelier.jpg",
    secondaryAlt:
      "Editorial Indian bridal portrait with gold filigree jewellery and crimson brocade",
  },
];
