export interface DisciplineGalleryImage {
  id: string;
  title: string;
  client?: string;
  location?: string;
  year?: string;
  image: string;
  webp?: string;
  caption: string;
  aspect: "landscape" | "portrait" | "panoramic";
  storySlug?: string;
  /** CSS object-position for the even 4:5 gallery crop. */
  focus?: string;
}

export interface DisciplineVideo {
  id: string;
  title: string;
  client: string;
  embedUrl: string;
  poster: string;
  posterWebp?: string;
  duration: string;
  description: string;
}

export interface DisciplineMetadata {
  disciplineNumber: string;
  leadArtist: string;
  opticsProfile: string;
  established: string;
  archiveVolume: string;
  primaryLocations: string[];
}

export interface DisciplineQuote {
  text: string;
  placement: "curatorial" | "mid-gallery" | "pre-related";
  align?: "left" | "right" | "center";
}

export interface DisciplineItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  count: string;
  tagline: string;
  heroDescription: string;
  fullDescription: string;
  curatorialNotes: string[];
  heroImage: string;
  heroWebp?: string;
  heroAspect?: "wide" | "cinematic" | "portrait";
  /** CSS object-position that keeps the subject in frame wherever the hero
     is cropped (the page hero and the "Other Practices" cards). */
  heroFocus?: string;
  /** Full films on YouTube, embedded on the discipline page. */
  films?: { youtubeId: string; title: string; caption: string }[];
  /** When set, the page opens on this YouTube film instead of a photograph. */
  heroYoutubeId?: string;
  href: string;
  metadata: DisciplineMetadata;
  gallery: DisciplineGalleryImage[];
  videos?: DisciplineVideo[];
  relatedSlugs: string[];
  quotes?: DisciplineQuote[];
}

export const DISCIPLINES_DATA: Record<string, DisciplineItem> = {
  weddings: {
    id: "weddings",
    slug: "weddings",
    number: "01",
    title: "Weddings & Royal Unions",
    shortTitle: "Weddings",
    count: "40+ Master Stories",
    tagline: "Sacred Telugu traditions, royal muhurthams & emotional generational tears.",
    heroDescription:
      "Multi-day coverage spanning Mangalasnanam, Sangeet galas, and dawn ceremonies. Documented without invasive lighting or forced poses.",
    fullDescription:
      "From intimate dawn Muhurthams under Vedic chanting to monumental multi-day palace unions, 24 Frames captures the timeless sanctity of South Indian wedding heritage. We work like silent observers, honoring sacred family rituals and spontaneous generational emotion without disruptive artificial rigs.",
    curatorialNotes: [
      "Every wedding is approached not as an event, but as a living family archive. Our cinematography team records the intricate sacred rituals—Mangalasnanam, Jeelakarra Bellam, Talambralu, and Kanyadanam—with quiet veneration.",
      "By utilizing ultra-fast prime cinema lenses and available ambient light, we preserve the authentic textures of marigold garlands, sacred homam fire, and pure Kanjeevaram silks.",
      "The result is a timeless photographic testament that balances monumental architectural scale with tender, unscripted human joy."
    ],
    heroImage: "/images/disciplines/weddings/hero-wide.jpg",
    heroFocus: "50% 62%",
    heroWebp: "/images/disciplines/weddings/hero-wide.webp",
    heroAspect: "cinematic",
    href: "/disciplines/weddings",
    metadata: {
      disciplineNumber: "01 / 05",
      leadArtist: "Phani Gogireddy",
      opticsProfile: "Leica Summilux & Zeiss Supreme Cinema Primes",
      established: "2012",
      archiveVolume: "350+ Vedic Ceremonies Documented",
      primaryLocations: ["Hyderabad", "Bengaluru", "Chennai", "Udaipur", "Tirupati"]
    },
    gallery: [
      {
        id: "w-pellikuthuru",
        title: "Pellikuthuru",
        client: "Vinitha & Vivekananda",
        image: "/images/disciplines/weddings/occasions/pellikuthuru.jpg",
        webp: "/images/disciplines/weddings/occasions/pellikuthuru.webp",
        caption: "The bride's first ritual",
        aspect: "portrait"
      },
      {
        id: "w-haldi",
        title: "Haldi",
        client: "Nishanth & Sanzena",
        image: "/images/disciplines/weddings/occasions/haldi.jpg",
        webp: "/images/disciplines/weddings/occasions/haldi.webp",
        caption: "Turmeric, laughter and family",
        aspect: "portrait"
      },
      {
        id: "w-mehendi",
        title: "Mehendi",
        client: "Vinitha & Vivekananda",
        image: "/images/disciplines/weddings/occasions/mehendi.jpg",
        webp: "/images/disciplines/weddings/occasions/mehendi.webp",
        caption: "Henna, and the stories in it",
        aspect: "portrait"
      },
      {
        id: "w-sangeet",
        title: "Sangeet",
        client: "Nishanth & Sanzena",
        image: "/images/disciplines/weddings/occasions/sangeet.jpg",
        webp: "/images/disciplines/weddings/occasions/sangeet.webp",
        caption: "An evening of music and dance",
        aspect: "portrait"
      },
      {
        id: "w-wedding",
        title: "Wedding",
        client: "Nishanth & Sanzena",
        image: "/images/disciplines/weddings/occasions/wedding.jpg",
        webp: "/images/disciplines/weddings/occasions/wedding.webp",
        caption: "The muhurtham, and a lifetime after",
        aspect: "portrait"
      },
      {
        id: "w-reception",
        title: "Reception",
        client: "Vinitha & Vivekananda",
        image: "/images/disciplines/weddings/occasions/reception.jpg",
        webp: "/images/disciplines/weddings/occasions/reception.webp",
        caption: "The celebration, all together",
        aspect: "portrait"
      }
    ],
    quotes: [
      {
        text: "The sacred fire dies down, but the way your grandmother held your hands remains.",
        placement: "curatorial",
        align: "right",
      },
      {
        text: "Generations from now, they will look back at this day to see how you looked at each other.",
        placement: "mid-gallery",
        align: "left",
      },
      {
        text: "Some moments only happen once. We make sure they outlive us all.",
        placement: "pre-related",
        align: "center",
      },
    ],
    relatedSlugs: ["celebrities", "events", "cinema"]
  },

  celebrities: {
    id: "celebrities",
    slug: "celebrities",
    number: "02",
    title: "Celebrities & Portraits",
    shortTitle: "Celebrities",
    count: "15+ Character Studies",
    tagline: "High-fashion bridal couture, Tollywood actors, and private family patriarchs.",
    heroDescription:
      "Medium-format optical portraits lit with master cinema fixtures. Preserving quiet dignity, sculptural elegance, and commanding presence.",
    fullDescription:
      "24 Frames has earned the enduring trust of South Indian cinema stars, public luminaries, and esteemed private families. We craft character studies that balance the gravitas of iconic personalities with the vulnerability of intimate family milestones.",
    curatorialNotes: [
      "Our celebrity portraiture eschews superficial gloss in favor of cinema-grade key lighting, dimensional shadows, and honest expressions.",
      "Verified historical commissions include the grand reception coverage of Indian cinema star Bellamkonda Sai Sreenivas & Kavya Reddy, longstanding mentorship associations with Tollywood actor Manchu Manoj, and official collaborations honored by industry stalwarts such as Dia Mirza and veteran cinematographer K.K. Senthil Kumar (ISC).",
      "Every portrait is captured using Hasselblad medium format and custom-calibrated cinema lenses to render nuanced skin tones and authentic textile textures."
    ],
    heroImage: "/images/disciplines/celebrities/ac5a03ed-7e13-465b-92b0-c7bd3053af69-wf.JPG",
    heroWebp: "/images/disciplines/celebrities/ac5a03ed-7e13-465b-92b0-c7bd3053af69-wf.JPG.webp",
    heroFocus: "50% 16%",
    heroAspect: "cinematic",
    href: "/disciplines/celebrities",
    metadata: {
      disciplineNumber: "02 / 05",
      leadArtist: "Phani Gogireddy",
      opticsProfile: "Medium Format 100MP & ARRI Cinema Lighting",
      established: "2014",
      archiveVolume: "15+ Public Figure & Celebrity Commissions",
      primaryLocations: ["Jubilee Hills", "Banjara Hills", "Shamshabad", "Chennai"]
    },
    gallery: [
      {
        id: "c-04",
        title: "Manchu Manoj",
        client: "Celebrity Reception Gathering",
        image: "/images/disciplines/celebrities/IMG_6474-wf.jpg",
        caption: "A milestone, spoken aloud",
        aspect: "portrait"
      },
      {
        id: "c-08",
        title: "Vijay Deverakonda",
        client: "Cinema Portraiture",
        image: "/images/disciplines/celebrities/vijay-deverakonda.jpg",
        webp: "/images/disciplines/celebrities/vijay-deverakonda.webp",
        caption: "Ease, in black",
        aspect: "portrait",
        focus: "50% 25%"
      },
      {
        id: "c-09",
        title: "Rashmika Mandanna",
        client: "Cinema Event Portraiture",
        image: "/images/disciplines/celebrities/rashmika-mandanna.jpg",
        webp: "/images/disciplines/celebrities/rashmika-mandanna.webp",
        caption: "A smile from the front row",
        aspect: "portrait",
        focus: "50% 30%"
      },
      {
        id: "c-05",
        title: "Regina Cassandra",
        client: "Distinguished Family Portrait",
        image: "/images/disciplines/celebrities/IMG_6476-wf.jpg",
        caption: "A greeting in green silk",
        aspect: "portrait"
      },
      {
        id: "c-06",
        title: "Kartikeya Gummakonda",
        client: "High-Profile Bridal Commission",
        image: "/images/disciplines/celebrities/IMG_6278-wf.jpg",
        caption: "A quiet, assured portrait",
        aspect: "portrait"
      },
      {
        id: "c-07",
        title: "Payal Rajput",
        client: "Cinema Luminary Portraiture",
        image: "/images/disciplines/celebrities/IMG_6468-wf.jpg",
        caption: "A smile between takes",
        aspect: "portrait"
      }
    ],
    quotes: [
      {
        text: "Beyond the roar of the applause, the quiet dignity of character speaks loudest.",
        placement: "curatorial",
        align: "left",
      },
    ],
    relatedSlugs: ["weddings", "fashion", "cinema"]
  },

  events: {
    id: "events",
    slug: "events",
    number: "03",
    title: "Events & Cultural Galas",
    shortTitle: "Events",
    count: "20+ Grand Celebrations",
    tagline: "High-octane Sangeet stages, milestone anniversaries, and national events.",
    heroDescription:
      "Capturing the electric choreography, live orchestral music, and grand architectural ambiance of premier celebration venues.",
    fullDescription:
      "Grand galas and cultural celebrations are symphonies of movement, sound, and architectural scenography. 24 Frames documents monumental events with immersive scale, capturing both the sweeping spectacle of thousand-guest ballrooms and the spontaneous spark of live performance.",
    curatorialNotes: [
      "Our multi-camera setups are strategically positioned to cover sweeping wide establishing shots, soaring crane angles, and razor-sharp telephoto details of live stage performances.",
      "From high-octane Sangeet choreographies to prestigious institutional galas—such as the ET Excellence Awards and Sree Vidyanikethan Annual Day celebrations—we document the electric energy of cultural gatherings.",
      "Our proprietary low-light colour science ensures that stage lighting, laser arrays, and floral projections are rendered with cinematic fidelity without blown highlights."
    ],
    heroImage: "/images/disciplines/events/pt-event-01-wf.jpg",
    heroFocus: "50% 45%",
    heroAspect: "cinematic",
    href: "/disciplines/events",
    metadata: {
      disciplineNumber: "03 / 05",
      leadArtist: "Phani Gogireddy & Production Crew",
      opticsProfile: "Multi-Angle Cinema Rigs & High-Speed Optical Primes",
      established: "2013",
      archiveVolume: "120+ Grand Scale Galas & Sangeet Stages",
      primaryLocations: ["Novotel HICC", "GMR Arena", "Taj Falaknama", "Bengaluru Palace"]
    },
    gallery: [
      {
        id: "e-01",
        title: "The Night of the Stars",
        client: "The Night of the Stars · Scene Setters",
        image: "/images/disciplines/events/pt-event-02-wf.jpg",
        caption: "The stage, before the first song",
        aspect: "portrait"
      },
      {
        id: "e-02",
        title: "Centre stage",
        client: "The Night of the Stars · Scene Setters",
        image: "/images/disciplines/events/pt-event-03-wf.jpg",
        caption: "One voice, one spotlight",
        aspect: "portrait"
      },
      {
        id: "e-03",
        title: "The finale",
        client: "The Night of the Stars · Scene Setters",
        image: "/images/disciplines/events/pt-event-04-wf.jpg",
        caption: "The whole line-up, together on stage",
        aspect: "landscape"
      },
      {
        id: "e-04",
        title: "The crowd",
        client: "The Night of the Stars · Scene Setters",
        image: "/images/disciplines/events/pt-event-01-wf.jpg",
        caption: "A full house under the lights",
        aspect: "landscape"
      },
      {
        id: "e-05",
        title: "The keynote",
        client: "SIWPC Global 2026",
        image: "/images/disciplines/events/pt-event-05-wf.jpg",
        caption: "An address to the industry",
        aspect: "portrait"
      },
      {
        id: "e-06",
        title: "Opening night",
        client: "SIWPC Global 2026",
        image: "/images/disciplines/events/pt-event-06-wf.jpg",
        caption: "Light, smoke and a live band",
        aspect: "landscape"
      },
      {
        id: "e-07",
        title: "Live set",
        client: "SIWPC Global 2026",
        image: "/images/disciplines/events/pt-event-07-wf.jpg",
        caption: "A guitarist under green light",
        aspect: "portrait"
      },
      {
        id: "e-08",
        title: "The awards",
        client: "SIWPC Global 2026",
        image: "/images/disciplines/events/pt-event-08-wf.jpg",
        caption: "Honours on the main stage",
        aspect: "landscape"
      },
      {
        id: "e-09",
        title: "The gala",
        client: "SIWPC Global 2026",
        image: "/images/disciplines/events/pt-event-09-wf.jpg",
        caption: "The red carpet, closing night",
        aspect: "portrait"
      },
      {
        id: "e-10",
        title: "Final night",
        client: "SIWPC Global 2026",
        image: "/images/disciplines/events/pt-event-10-wf.jpg",
        caption: "The last performance of the week",
        aspect: "portrait"
      }
    ],
    quotes: [
      {
        text: "A thousand lights ablaze—an electric night destined to dissolve into morning.",
        placement: "curatorial",
        align: "right",
      },
      {
        text: "The pulse of the crowd, the joy in the air—felt just as deeply twenty years later.",
        placement: "mid-gallery",
        align: "center",
      },
      {
        text: "Grandeur is fleeting; preserving the atmosphere is an art.",
        placement: "pre-related",
        align: "right",
      },
    ],
    relatedSlugs: ["weddings", "celebrities", "cinema"]
  },

  fashion: {
    id: "fashion",
    slug: "fashion",
    number: "04",
    title: "Fashion & Editorial",
    shortTitle: "Fashion",
    count: "10+ Editorial Spreads",
    tagline: "Bespoke designer lookbooks and high-jewelry editorial campaigns.",
    heroDescription:
      "Crafted for prestigious publications and couture designers, combining experimental art direction with sharp optical discipline.",
    fullDescription:
      "Where heritage craftsmanship meets high-fashion editorial rigor. 24 Frames produces lookbooks, bridal couture campaigns, and jewelry spreads that celebrate the tactile poetry of handwoven textiles, precious stones, and architectural silhouetting.",
    curatorialNotes: [
      "Our editorial lighting emphasizes textile texture—from the delicate metallic sheen of zari weaving to the deep refractive depth of emerald and uncut diamond jewelry.",
      "Working closely with renowned stylists and designers across Hyderabad, Mumbai, and Chennai, our creative direction fuses classical Indian motifs with stark, modern compositional geometry.",
      "Every frame is retouched with restraint: honoring authentic skin textures and natural fabric movement while maintaining magazine-cover polish."
    ],
    heroImage: "/images/disciplines/fashion/IMG_6280-wf.jpg",
    heroFocus: "50% 32%",
    heroAspect: "cinematic",
    href: "/disciplines/fashion",
    metadata: {
      disciplineNumber: "04 / 05",
      leadArtist: "Phani Gogireddy",
      opticsProfile: "Medium Format 100MP & Macro Optical Primes",
      established: "2016",
      archiveVolume: "10+ Dedicated Editorial Lookbooks",
      primaryLocations: ["Hyderabad", "Mumbai", "Chennai"]
    },
    gallery: [
      {
        id: "f-01",
        title: "In the saddle",
        client: "Haute Couture Lookbook",
        image: "/images/disciplines/fashion/IMG_6288-wf.jpg",
        caption: "Couture, on horseback",
        aspect: "portrait"
      },
      {
        id: "f-02",
        title: "Heirloom gold",
        client: "Designer Lookbook Spread",
        image: "/images/disciplines/fashion/IMG_6285-wf.jpg",
        caption: "Temple jewellery, worn with ease",
        aspect: "portrait"
      },
      {
        id: "f-03",
        title: "By the window",
        client: "Archival Textile Campaign",
        image: "/images/disciplines/fashion/IMG_6280-wf.jpg",
        caption: "Soft light on silk",
        aspect: "portrait"
      },
      {
        id: "f-04",
        title: "Silk and stone",
        client: "Fine Bridal Adornment",
        image: "/images/disciplines/fashion/IMG_6321.jpg",
        caption: "A bridal look in blush",
        aspect: "portrait"
      },
      {
        id: "f-05",
        title: "Detail",
        client: "Bridal Editorial Campaign",
        image: "/images/disciplines/fashion/IMG_6286-wf.jpg",
        caption: "Hands, gold and shadow",
        aspect: "portrait"
      },
      {
        id: "f-06",
        title: "The lotus",
        client: "Contemporary Couture Feature",
        image: "/images/disciplines/fashion/IMG_6279-wf.jpg",
        caption: "Jewellery in morning light",
        aspect: "portrait"
      },
      {
        id: "f-07",
        title: "Heirloom",
        client: "High-Jewelry Editorial Spread",
        image: "/images/disciplines/fashion/be3a19a9-179c-42a3-b47e-6b9fa7fb2ee8-wf.JPG",
        caption: "Diamonds, up close",
        aspect: "portrait"
      }
    ],
    quotes: [
      {
        text: "The quiet poetry of gold thread catching the soft afternoon light.",
        placement: "curatorial",
        align: "left",
      },
      {
        text: "Where architectural discipline meets the unscripted grace of silk in motion.",
        placement: "mid-gallery",
        align: "right",
      },
      {
        text: "Couture crafted to be remembered long after the season ends.",
        placement: "pre-related",
        align: "center",
      },
    ],
    relatedSlugs: ["celebrities", "weddings", "cinema"]
  },

  cinema: {
    id: "cinema",
    slug: "cinema",
    number: "05",
    title: "Cinema & Feature Films",
    shortTitle: "Cinema",
    films: [
      {
        youtubeId: "2EICGi0eENA",
        title: "Bellamkonda Sai Sreenivas & Kavya Reddy",
        caption: "A grand reception",
      },
      {
        youtubeId: "ASLHqobh4xs",
        title: "Manoj & Snigdha",
        caption: "A wedding story",
      },
      {
        youtubeId: "mOK3Abk1meg",
        title: "Deekshitha & Rohith Varma",
        caption: "Two hearts, one love story",
      },
      {
        youtubeId: "N7DYak71gu0",
        title: "Dileep & Alekhya",
        caption: "A grand housewarming",
      },
      {
        youtubeId: "zOXP_UHtc-M",
        title: "Sree Vidyanikethan Annual Day",
        caption: "With Dr. M. Mohan Babu & Manchu Manoj",
      },
    ],
    heroYoutubeId: "2EICGi0eENA",
    count: "50+ Anamorphic Films",
    tagline: "2.39:1 Anamorphic motion pictures paired with orchestral audio scores.",
    heroDescription:
      "Shot with dedicated cinema crews on ARRI and Sony FX cinema lines. Edited as theatrical-grade wedding features.",
    fullDescription:
      "Cinema is the heartbeat of 24 Frames. Founded by Phani Gogireddy with roots in Telugu feature cinema, we craft widescreen motion pictures that reject standard videography conventions. Each film is shot on genuine cinema lenses, recorded with multi-track orchestral audio, and edited with theatrical narrative discipline.",
    curatorialNotes: [
      "Our cinematography units utilize Sony FX6 and FX3 cinema cameras mounted with anamorphic lenses to deliver true 2.39:1 widescreen scope with cinematic oval bokeh and flare characteristics.",
      "Audio is recorded on 32-bit float wireless systems, ensuring sacred Vedic mantras, emotional parental toasts, and delicate acoustic performances are preserved with pristine clarity.",
      "Color grading is performed in DaVinci Resolve using our proprietary custom 24F film emulsion look, honoring organic skin tones while lending timeless celluloid warmth."
    ],
    heroImage: "/images/disciplines/cinema/IMG_6469-wf.jpg",
    heroFocus: "50% 50%",
    heroAspect: "cinematic",
    href: "/disciplines/cinema",
    metadata: {
      disciplineNumber: "05 / 05",
      leadArtist: "Phani Gogireddy & Cinema Unit",
      opticsProfile: "Sony FX6 / FX3 Cinema Line & Anamorphic Primes",
      established: "2012",
      archiveVolume: "50+ Theatrical Widescreen Wedding Films",
      primaryLocations: ["Hyderabad", "Dubai", "Goa", "Bengaluru", "Chennai"]
    },
    gallery: [],
    quotes: [
      {
        text: "Twenty-four living frames per second, holding what memory alone forgets.",
        placement: "curatorial",
        align: "right",
      },
      {
        text: "The cinematic truth of two lives choosing each other, scored for eternity.",
        placement: "mid-gallery",
        align: "left",
      },
      {
        text: "Not a recap of an event, but a motion picture of your legacy.",
        placement: "pre-related",
        align: "center",
      },
    ],
    relatedSlugs: ["weddings", "celebrities", "events"]
  }
};

export const DISCIPLINES_LIST = Object.values(DISCIPLINES_DATA);
