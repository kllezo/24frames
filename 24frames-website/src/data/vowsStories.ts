/* The six client weddings shown in The Vows on the homepage, in this order. */

export interface VowsStory {
  slug: string;
  names: string;
  category: string;
  location?: string;
  description: string;
  /** Path without extension; `.jpg`, `.webp`, `.avif` and `-mobile.{webp,avif}` sit beside it. */
  image: string;
  alt: string;
  /** object-position for the 4:5 crop, chosen per photograph. */
  position: string;
  /** A second photograph from the same celebration, laid over the cover's
      edge. `-inset.avif` / `-inset.webp` sit beside the path. */
  inset: { image: string; alt: string; w: number; h: number };
}

export const VOWS_STORIES: VowsStory[] = [
  {
    slug: "bellam-srikonda",
    names: "Bellamkonda Sai Sreenivas & Kavya Reddy",
    category: "Celebrity Wedding Reception",
    location: "Hyderabad",
    description: "A grand reception — and the quiet moments only the two of them shared.",
    image: "/images/stories/bellam-srikonda/cover-hd",
    alt: "Bellamkonda Sai Sreenivas kissing Kavya Reddy on the cheek as she laughs",
    position: "50% 30%",
    inset: { image: "/images/stories/bellam-srikonda/IMG_6343-wf", alt: "Guests greeting the couple on the reception stage", w: 900, h: 515 },
  },
  {
    slug: "karthik-and-gayathri",
    names: "Karthik & Gayathri",
    category: "Engagement",
    location: "Hyderabad",
    description: "Blush florals, open verandas and unplanned laughter in the light of a glasshouse.",
    image: "/images/stories/karthik-and-gayathri/IMG_6330-wf",
    alt: "Karthik and Gayathri sharing a quiet moment among blush florals",
    position: "50% 20%",
    inset: { image: "/images/stories/karthik-and-gayathri/album/album-17-wf", alt: "Karthik and Gayathri beneath a pink floral arch", w: 800, h: 921 },
  },
  {
    slug: "hrithika-abhishek",
    names: "Hrithika & Abhishek",
    category: "Wedding",
    location: "Hyderabad",
    description: "Mehendi, sangeeth, haldi and the wedding — a celebration told in colour.",
    image: "/images/stories/hrithika-abhishek/IMG_6333_cropped",
    alt: "Hrithika and Abhishek posed together in a sunlit room",
    position: "50% 30%",
    inset: { image: "/images/stories/hrithika-abhishek/IMG_6337-wf", alt: "Hrithika smiling as flowers are showered over her", w: 800, h: 1106 },
  },
  {
    slug: "sirish-and-harshitha",
    names: "Sireesh & Harshitha",
    category: "Wedding",
    location: "Hyderabad",
    description: "From the engagement to the wedding, every ceremony in between — and a walk beneath golden trees.",
    image: "/images/stories/sirish-and-harshitha/IMG_6347-wf",
    alt: "Sireesh and Harshitha walking beneath golden trees",
    position: "50% 40%",
    inset: { image: "/images/stories/sirish-and-harshitha/IMG_6349-wf", alt: "Sireesh and Harshitha dancing beneath coloured lights", w: 900, h: 539 },
  },
  {
    slug: "vinitha-and-vivekananda",
    names: "Vinitha & Vivekananda",
    category: "Wedding",
    description: "Haldi in marigold yellow, a reception in blush and black, and a wedding morning in ivory and gold.",
    image: "/images/stories/vinitha-and-vivekananda/cover",
    alt: "Vinitha and Vivekananda in ivory and gold on their wedding day",
    position: "50% 30%",
    inset: { image: "/images/stories/vinitha-and-vivekananda/inset", alt: "Vinitha and Vivekananda walking together in soft morning light", w: 800, h: 866 },
  },
  {
    slug: "nishanth-and-sanzena",
    names: "Nishanth & Sanzena",
    category: "Wedding & Pre-Wedding",
    description: "A lilac gown above the gorge at Gandikota, haldi among sunflowers, and a wedding in blush silk.",
    image: "/images/stories/nishanth-and-sanzena/cover",
    alt: "Nishanth and Sanzena close together in wedding silk and jewellery",
    position: "50% 30%",
    inset: { image: "/images/stories/nishanth-and-sanzena/inset", alt: "Sanzena in a lilac ruffled gown with Nishanth above the Gandikota gorge", w: 800, h: 867 },
  },
];
