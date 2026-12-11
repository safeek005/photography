export interface HorizontalPlate {
  id: string;
  number: string;
  title: string;
  location: string;
  caption: string;
  src: string;
  alt: string;
  orientation: "portrait" | "landscape";
  storySlug: string;
}

export const SCROLL_STORY_SCENES = {
  scene1: {
    index: "01",
    label: "SCENE 01 · THE OPENING FRAME",
    title: "Where light meets devotion.",
    caption: "Marble pavilions, twilight lanterns, and the stillness before the vows.",
    location: "Lake Pichola, Udaipur",
    src: "/images/story1-1.jpg",
    alt: "Grand Indian wedding pheras ceremony at dusk on a marble pavilion overlooking Lake Pichola",
  },
  scene2: {
    index: "02",
    label: "SCENE 02 · THE DETAILS",
    title: "Heirloom weight, held lightly.",
    caption: "Intricate mehndi, carved sandstone arches, and the quiet textures no one announces.",
    frames: [
      {
        src: "/images/detail-mehndi-hands.jpg",
        alt: "Close-up of intricate bridal henna on hands adorned with gold bangles and heirloom rings",
        caption: "Bridal mehndi & gold filigree",
      },
      {
        src: "/images/detail-mandap-arch.jpg",
        alt: "Ornate crimson floral wedding mandap framed inside a carved Rajasthani sandstone palace arch",
        caption: "Sandstone arches & floral mandap",
      },
      {
        src: "/images/detail-bangles-crimson.jpg",
        alt: "Close-up of Indian bridal haathphool, gold bangles, and crimson silk embroidery",
        caption: "Crimson brocade & kundan craft",
      },
    ],
  },
  scene3: {
    index: "03",
    label: "SCENE 03 · THE PEOPLE",
    title: "Unhurried emotion, never staged.",
    caption: "The breath before a blessing, the quiet laugh between rituals, the people who made the moment.",
    frames: [
      {
        src: "/images/indian-ceremony.jpg",
        alt: "Candid emotional Indian wedding sindoor ceremony with rose and jasmine garlands",
        caption: "A sacred blessing, shared in laughter",
      },
      {
        src: "/images/detail-mehndi-velvet.jpg",
        alt: "Intimate bridal mehndi artistry over deep crimson velvet before the ceremony",
        caption: "Quiet hours before the mandap",
      },
      {
        src: "/images/people-engagement-candid.jpg",
        alt: "Candid outdoor portrait of an Indian couple smiling softly during their engagement ritual",
        caption: "Unscripted tenderness in daylight",
      },
    ],
  },
  scene4: {
    index: "04",
    label: "SCENE 04 · THE CELEBRATION",
    title: "Sandstone walls, midnight music.",
    caption: "Movement sweeping through warm desert air—where architecture becomes the stage.",
    frames: [
      {
        src: "/images/story4-1.jpg",
        alt: "Open-air sandstone fort courtyard sangeet night illuminated by chandeliers and warm spotlights",
        caption: "Mehrangarh Fort · Night Sangeet",
      },
      {
        src: "/images/story4-2.jpg",
        alt: "Indian bride twirling in shimmering champagne-gold couture lehenga under courtyard lights",
        caption: "Silk & light in effortless motion",
      },
      {
        src: "/images/celebration-haldi.jpg",
        alt: "Candid daytime haldi celebration filled with turmeric, laughter, and marigold hues",
        caption: "Morning haldi & unguarded joy",
      },
    ],
  },
  scene5: {
    index: "05",
    label: "SCENE 05 · THE LAST FRAME",
    headlineLine1: "Every frame.",
    headlineLine2: "A thousand feelings.",
    caption: "When the lamps dim and only memory remains.",
    src: "/images/last-frame-field.jpg",
    alt: "South Asian bride and groom in traditional silk and ivory kurta framed in golden afternoon light amidst tall meadow grass",
  },
} as const;

export const HORIZONTAL_GALLERY_HEADER = {
  label: "EXHIBITION SEQUENCE · SCROLL HORIZONTALLY",
  title: "Seven frames from the archive.",
  endTitle: "The collection continues.",
  endDescription: "Enter any complete story journal below.",
} as const;

// 7 distinct plates not repeated in the 5-scene scroll story above
export const HORIZONTAL_GALLERY_PLATES: HorizontalPlate[] = [
  {
    id: "hg-01",
    number: "01 / 07",
    title: "Crimson Archway",
    location: "Udaipur Palace",
    caption: "Afternoon shadow framing antique kundan and deep crimson silk.",
    src: "/images/story1-2.jpg",
    alt: "Editorial Indian bridal portrait framed in a carved sandstone archway",
    orientation: "portrait",
    storySlug: "udaipur-royal-wedding",
  },
  {
    id: "hg-02",
    number: "02 / 07",
    title: "Aravalli Gold",
    location: "Jaipur Ridge",
    caption: "Ninety minutes before dusk across wind-swept meadow hills.",
    src: "/images/story2-1.jpg",
    alt: "Couple walking hand in hand across sun-drenched golden hour meadow hills",
    orientation: "landscape",
    storySlug: "jaipur-golden-hour",
  },
  {
    id: "hg-03",
    number: "03 / 07",
    title: "Amber Stillness",
    location: "Sambhar Outskirts",
    caption: "Warm horizon breeze and quiet closeness at twilight.",
    src: "/images/story2-2.jpg",
    alt: "Intimate close-up portrait of couple foreheads touching in amber sunset light",
    orientation: "portrait",
    storySlug: "jaipur-golden-hour",
  },
  {
    id: "hg-04",
    number: "04 / 07",
    title: "Chandelier Mandap",
    location: "Grand Pavilion, Mumbai",
    caption: "Crystal chandeliers and cascades of florals set in obsidian stillness.",
    src: "/images/gallery-mandap-chandeliers.jpg",
    alt: "Opulent floral wedding mandap illuminated by crystal chandeliers against dark backdrop",
    orientation: "landscape",
    storySlug: "mumbai-candlelit-engagement",
  },
  {
    id: "hg-05",
    number: "05 / 07",
    title: "Heritage Steps",
    location: "Old Courtyard Study",
    caption: "Handwoven crimson brocade and heirloom dupatta against weathered stone.",
    src: "/images/gallery-bride-historic.jpg",
    alt: "Regal Indian bride in crimson lehenga and ivory-gold dupatta on historic stone steps",
    orientation: "portrait",
    storySlug: "atelier-bridal-editorial",
  },
  {
    id: "hg-06",
    number: "06 / 07",
    title: "Jasmine & Tide",
    location: "Coastal Mandap",
    caption: "Brass nilavilakku lamps and jasmine strings swaying above quiet surf.",
    src: "/images/gallery-garlands-horizon.jpg",
    alt: "Traditional jasmine wedding garlands and brass oil lamps framed against the ocean horizon",
    orientation: "landscape",
    storySlug: "jodhpur-palace-celebration",
  },
  {
    id: "hg-07",
    number: "07 / 07",
    title: "The Morning After",
    location: "Jodhpur Terrace",
    caption: "Soft morning limestone light above the blue rooftops.",
    src: "/images/story4-3.jpg",
    alt: "Quiet morning-after portrait of newlyweds sitting on a sunlit limestone balcony",
    orientation: "landscape",
    storySlug: "jodhpur-palace-celebration",
  },
];
