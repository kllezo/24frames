/* The six client weddings shown in The Vows on the homepage. */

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
}

export const VOWS_STORIES: VowsStory[] = [
  {
    slug: "bellam-srikonda",
    names: "Bellamkonda Sai Sreenivas & Kavya Reddy",
    category: "Celebrity Wedding Reception",
    location: "Hyderabad",
    description: "A grand reception — and the quiet moments only the two of them shared.",
    image: "/images/stories/bellam-srikonda/IMG_6339",
    alt: "Bellamkonda Sai Sreenivas and Kavya Reddy on their reception stage",
    position: "50% 22%",
  },
  {
    slug: "jaswanth-and-sai-swetha",
    names: "Jaswanth Sai & Sai Swetha",
    category: "Wedding & Pre-Wedding",
    description: "Heritage courtyards by day, palace façades lit up at night, and a wedding in gold silk.",
    image: "/images/stories/jaswanth-and-sai-swetha/cover",
    alt: "Jaswanth Sai and Sai Swetha in an embrace before a palace façade lit at night",
    position: "50% 62%",
  },
  {
    slug: "sirish-and-harshitha",
    names: "Sireesh & Harshitha",
    category: "Wedding",
    location: "Hyderabad",
    description: "From the engagement to the wedding, every ceremony in between — and a walk beneath golden trees.",
    image: "/images/stories/sirish-and-harshitha/IMG_6347",
    alt: "Sireesh and Harshitha walking beneath golden trees",
    position: "50% 40%",
  },
  {
    slug: "vidya-sagar-and-harshitha",
    names: "Vidya Sagar & Harshitha",
    category: "Wedding & Post-Wedding",
    description: "Red silk for the wedding, ivory at dusk under the palms, and a pool lit blue after dark.",
    image: "/images/stories/vidya-sagar-and-harshitha/cover-v2",
    alt: "Vidya Sagar and Harshitha before a carved golden doorway at night",
    position: "50% 55%",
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
  },
  {
    slug: "karthik-and-gayathri",
    names: "Karthik & Gayathri",
    category: "Engagement",
    location: "Hyderabad",
    description: "Blush florals, open verandas and unplanned laughter in the light of a glasshouse.",
    image: "/images/stories/karthik-and-gayathri/IMG_6330",
    alt: "Karthik and Gayathri sharing a quiet moment among blush florals",
    position: "50% 20%",
  },
];
