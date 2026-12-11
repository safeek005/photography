export interface StoryPlate {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspect: "landscape" | "portrait" | "wide";
}

export interface StoryGallery {
  slug: string;
  title: string;
  eventType: string;
  location: string;
  season: string;
  isSampleStory: true;
  editorialIntro: string;
  quote: string;
  coverImage: string;
  coverAlt: string;
  plates: StoryPlate[];
}

export const STORIES: StoryGallery[] = [
  {
    slug: "udaipur-royal-wedding",
    title: "Aarav & Meera",
    eventType: "Wedding Celebration",
    location: "Lake Pichola, Udaipur",
    season: "Sample Journal · Winter",
    isSampleStory: true,
    editorialIntro:
      "Set along the reflective waters of Lake Pichola, Aarav and Meera's three-day celebration unfolded without haste—honouring quiet intimacy within sandstone grandeur.",
    quote:
      "\"When the lake turned from amber to deep indigo, only the crackle of the sacred fire remained.\"",
    coverImage: "/images/story1-1.jpg",
    coverAlt: "Aarav and Meera wedding pheras pavilion at dusk in Udaipur",
    plates: [
      {
        id: "u-1",
        src: "/images/story1-1.jpg",
        alt: "Royal Indian wedding pheras ceremony at dusk on a marble pavilion overlooking Lake Pichola",
        caption: "01 — Twilight pheras beneath the marble pavilion as lanterns lit the water's edge.",
        aspect: "wide",
      },
      {
        id: "u-2",
        src: "/images/story1-2.jpg",
        alt: "Editorial Indian bridal portrait wearing crimson silk lehenga and antique kundan jewellery",
        caption: "02 — Meera pausing in the carved sandstone gallery before walking toward the mandap.",
        aspect: "portrait",
      },
      {
        id: "u-3",
        src: "/images/story1-3.jpg",
        alt: "Indian groom and bride laughing under a shower of fresh rose petals on a palace staircase",
        caption: "03 — Spontaneous laughter beneath fresh rose petals along the heritage stone steps.",
        aspect: "landscape",
      },
      {
        id: "u-4",
        src: "/images/detail-mehndi-hands.jpg",
        alt: "Close-up of intricate bridal henna on hands adorned with gold bangles and rings",
        caption: "04 — Intricate mehndi and gold bangles caught in quiet afternoon light.",
        aspect: "portrait",
      },
      {
        id: "u-5",
        src: "/images/story-udaipur-towers.jpg",
        alt: "Carved sandstone towers and jharokhas of the City Palace in Udaipur",
        caption: "05 — Morning sun grazing the carved limestone towers of Udaipur.",
        aspect: "portrait",
      },
      {
        id: "u-6",
        src: "/images/hero-poster.jpg",
        alt: "Newlywed couple walking hand in hand through warm golden hour sandstone courtyard",
        caption: "06 — A final unhurried walk through the courtyard as golden hour softened into evening.",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "jaipur-golden-hour",
    title: "Kabir & Ananya",
    eventType: "Golden-Hour Pre-Wedding",
    location: "Aravalli Ridge, Jaipur",
    season: "Sample Journal · Autumn",
    isSampleStory: true,
    editorialIntro:
      "Timed to the last ninety minutes of daylight, Kabir and Ananya's pre-wedding series traded posed formality for breeze, movement, and quiet conversation.",
    quote:
      "\"No choreography, no artificial light—just wind, tall grass, and two people completely at ease.\"",
    coverImage: "/images/story2-1.jpg",
    coverAlt: "Kabir and Ananya walking across golden hour hills",
    plates: [
      {
        id: "j-1",
        src: "/images/story2-1.jpg",
        alt: "Couple in ivory silk and sand linen walking hand in hand across sun-drenched meadow hills",
        caption: "01 — Late afternoon flare sweeping across the open meadow ridge.",
        aspect: "wide",
      },
      {
        id: "j-2",
        src: "/images/story2-2.jpg",
        alt: "Intimate close-up portrait of couple foreheads touching in warm amber sunset breeze",
        caption: "02 — Quiet stillness at sunset when the wind slowed between frames.",
        aspect: "portrait",
      },
      {
        id: "j-3",
        src: "/images/story2-3.jpg",
        alt: "Couple laughing in candid motion along an open stone heritage colonnade at twilight",
        caption: "03 — Unscripted motion through the sandstone colonnade during blue hour.",
        aspect: "landscape",
      },
      {
        id: "j-4",
        src: "/images/last-frame-field.jpg",
        alt: "South Asian couple in crimson silk and ivory kurta framed by tall golden meadow grass",
        caption: "04 — Golden light lingering along the edge of the tall grass fields.",
        aspect: "wide",
      },
      {
        id: "j-5",
        src: "/images/col-prewedding-sunset.jpg",
        alt: "Amber sun setting behind Jal Mahal palace on Man Sagar Lake in Jaipur",
        caption: "05 — Dusk settling across the quiet lake waters of Jaipur.",
        aspect: "portrait",
      },
    ],
  },
  {
    slug: "mumbai-candlelit-engagement",
    title: "Rohan & Tara",
    eventType: "Engagement Ceremony",
    location: "Colaba Conservatory, Mumbai",
    season: "Sample Journal · Evening",
    isSampleStory: true,
    editorialIntro:
      "An intimate evening for eighty close friends inside a glass-roofed heritage conservatory—long floral tables, brass candlesticks, and unguarded toasts.",
    quote:
      "\"Under glass and candlelight, the evening felt suspended outside the rhythm of the city.\"",
    coverImage: "/images/story3-1.jpg",
    coverAlt: "Rohan and Tara candlelit engagement dinner in glass conservatory",
    plates: [
      {
        id: "m-1",
        src: "/images/story3-1.jpg",
        alt: "Candlelit engagement dinner in a glass heritage conservatory with ivory roses and brass candlesticks",
        caption: "01 — The conservatory table glowing just minutes before family and friends arrived.",
        aspect: "wide",
      },
      {
        id: "m-2",
        src: "/images/story3-2.jpg",
        alt: "Moody close-up of couple exchanging an heirloom ring under warm chandelier bokeh",
        caption: "02 — Exchanging heirloom rings amidst soft chandelier bokeh.",
        aspect: "portrait",
      },
      {
        id: "m-3",
        src: "/images/col-engagement-stage.jpg",
        alt: "Floral engagement arch draped in embroidered crimson silk",
        caption: "03 — Ivory blooms framing the evening alcove.",
        aspect: "landscape",
      },
      {
        id: "m-4",
        src: "/images/gallery-mandap-chandeliers.jpg",
        alt: "Crystal chandeliers suspended within a lush floral pavilion",
        caption: "04 — Candlelight and crystal reflections after dusk.",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "jodhpur-palace-celebration",
    title: "Dev & Rhea",
    eventType: "Destination Wedding",
    location: "Sandstone Fort, Jodhpur",
    season: "Sample Journal · Destination",
    isSampleStory: true,
    editorialIntro:
      "From sacred morning vows adorned with rose and jasmine garlands to an open-air sangeet beneath the towering sandstone ramparts of Jodhpur.",
    quote:
      "\"Ancient sandstone, warm desert air, and three days of unfiltered joy shared across continents.\"",
    coverImage: "/images/story4-1.jpg",
    coverAlt: "Dev and Rhea destination sangeet night in Jodhpur fort courtyard",
    plates: [
      {
        id: "d-1",
        src: "/images/story4-1.jpg",
        alt: "Open-air Jodhpur sandstone fort courtyard sangeet lit by warm architectural spotlights",
        caption: "01 — The open-air sangeet beneath towering sandstone walls and warm canopy light.",
        aspect: "wide",
      },
      {
        id: "d-2",
        src: "/images/indian-ceremony.jpg",
        alt: "Candid Indian wedding ceremony moment with rose and jasmine garlands",
        caption: "02 — Sacred vows, rose garlands, and joyful laughter during the ceremony.",
        aspect: "landscape",
      },
      {
        id: "d-3",
        src: "/images/detail-mandap-arch.jpg",
        alt: "Crimson floral mandap framed through a carved Rajasthani palace arch",
        caption: "03 — The desert fort courtyard mandap waiting at midday.",
        aspect: "portrait",
      },
      {
        id: "d-4",
        src: "/images/celebration-haldi.jpg",
        alt: "Joyful daytime haldi ceremony filled with turmeric and laughter",
        caption: "04 — Morning haldi drenched in sunlight and unfiltered family laughter.",
        aspect: "landscape",
      },
      {
        id: "d-5",
        src: "/images/story4-3.jpg",
        alt: "Quiet morning-after portrait of newlyweds sitting on a sunlit limestone balcony",
        caption: "05 — The quiet morning after, overlooking sunlit rooftops in effortless linen.",
        aspect: "landscape",
      },
    ],
  },
  {
    slug: "delhi-fine-art-portraits",
    title: "Vikram & Elena",
    eventType: "Fine-Art Portraits",
    location: "Lodhi Pavilion, New Delhi",
    season: "Sample Journal · Portraits",
    isSampleStory: true,
    editorialIntro:
      "A study in architectural shadow, quiet posture, and honest natural light—capturing presence in the stillness between movement.",
    quote: "\"True portraiture happens in the quiet breath between poses.\"",
    coverImage: "/images/brand-story.jpg",
    coverAlt: "Editorial portrait of bride adjusting veil in natural window light",
    plates: [
      {
        id: "p-1",
        src: "/images/brand-story.jpg",
        alt: "Intimate portrait of bride smiling softly behind embroidered ivory veil",
        caption: "01 — Natural side-light tracing embroidered silk and quiet laughter.",
        aspect: "portrait",
      },
      {
        id: "p-2",
        src: "/images/story-bride-mirror.jpg",
        alt: "Indian bride reflected in an antique gilt mirror wearing kundan jewellery",
        caption: "02 — Quiet reflection inside an antique gilded frame before the ceremony.",
        aspect: "landscape",
      },
      {
        id: "p-3",
        src: "/images/people-engagement-candid.jpg",
        alt: "Candid portrait of Indian couple smiling softly outdoors",
        caption: "03 — Unguarded closeness in natural afternoon shade.",
        aspect: "portrait",
      },
      {
        id: "p-4",
        src: "/images/story-coastal-couple.jpg",
        alt: "Couple in burnt-orange silk saree and midnight bandhgala along quiet sunlit shore",
        caption: "04 — Warm silk contrasting calm coastal horizons.",
        aspect: "landscape",
      },
    ],
  },
  {
    slug: "atelier-bridal-editorial",
    title: "Autumn Couture Study",
    eventType: "Fashion & Editorial",
    location: "Mumbai Atelier",
    season: "Sample Journal · Editorial",
    isSampleStory: true,
    editorialIntro:
      "An editorial dialogue between handwoven Indian textiles, antique gold filigree, and sculptural movement under natural evening light.",
    quote: "\"When craft meets stillness, fabric becomes memory.\"",
    coverImage: "/images/col-editorial-emerald.jpg",
    coverAlt: "Editorial Indian bridal couture portrait in emerald-and-gold silk lehenga",
    plates: [
      {
        id: "e-1",
        src: "/images/col-editorial-emerald.jpg",
        alt: "High-fashion Indian bridal portrait wearing emerald and antique gold lehenga inside dark doorway",
        caption: "01 — Emerald handwoven silk set against raw weathered masonry.",
        aspect: "portrait",
      },
      {
        id: "e-2",
        src: "/images/gallery-bride-historic.jpg",
        alt: "Regal Indian bride in crimson embroidered lehenga and ivory dupatta on historic steps",
        caption: "02 — Heirloom zardozi and ivory brocade draped along heritage steps.",
        aspect: "portrait",
      },
      {
        id: "e-3",
        src: "/images/story-bride-redveil.jpg",
        alt: "Close-up bridal portrait beneath translucent red veil embroidered with silver gota",
        caption: "03 — Beneath the sheer crimson veil and kundan choker.",
        aspect: "landscape",
      },
      {
        id: "e-4",
        src: "/images/indian-bride-atelier.jpg",
        alt: "Traditional Indian bridal portrait wearing intricate gold jewellery and red brocade",
        caption: "04 — Traditional chandan artistry and heirloom gold.",
        aspect: "portrait",
      },
      {
        id: "e-5",
        src: "/images/story-saffron-courtyard.jpg",
        alt: "Rajasthani heritage courtyard draped in saffron and marigold silk",
        caption: "05 — Saffron silk catching afternoon shadows along painted palace doors.",
        aspect: "portrait",
      },
    ],
  },
];

export function getStoryBySlug(slug: string): StoryGallery | undefined {
  return STORIES.find((s) => s.slug === slug);
}

export function getAdjacentStories(slug: string): {
  prev: StoryGallery;
  next: StoryGallery;
} {
  const index = STORIES.findIndex((s) => s.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const prev = STORIES[(safeIndex - 1 + STORIES.length) % STORIES.length];
  const next = STORIES[(safeIndex + 1) % STORIES.length];
  return { prev, next };
}
