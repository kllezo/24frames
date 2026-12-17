/* ============================================================
   DEFAULT STUDIO CONFIGURATION — ILLUSTRATIVE / DEMO VALUES
   ------------------------------------------------------------
   Every price, multiplier and budget band below is a fictional
   placeholder supplied for testing. None of them are approved
   24 Frames prices. The studio replaces them from /quotebuilder/admin;
   the stored configuration then overrides this file entirely.
   This file is the ONLY place these demo values live.
   ============================================================ */

import type { DeliveryTier, StudioConfig } from "./types";

/* Post-production is a fixed price per delivery timeline (Nov 2026). */
export const DELIVERY_TIERS_2026: DeliveryTier[] = [
  {
    id: "express-15",
    label: "20 days",
    window: "20 days",
    days: 20,
    priorityName: "Express Delivery",
    badge: "Fastest delivery",
    icon: "bolt",
    fee: 79000,
    multiplier: 1,
    meaning: "Priority editing and accelerated post-production.",
    whyPrice: "Your edit moves to the front of the queue, with editors and colourists dedicated to it.",
    covers: ["Luxury gallery link", "Colour-corrected photographs", "Films"],
    expectations: "Your luxury gallery link with colour-corrected photographs and films within 20 days of your last event.",
    conditions: "Subject to capacity during peak season. Confirmed at booking.",
    available: true,
  },
  {
    id: "standard-45",
    label: "40 days",
    window: "40 days",
    days: 40,
    priorityName: "Standard Delivery",
    icon: "clock",
    fee: 60000,
    multiplier: 1,
    meaning: "Standard post-production and delivery timeline.",
    whyPrice: "The usual pace of our edit suite.",
    covers: ["Edited photographs", "Films", "Album selection"],
    expectations: "Complete delivery within 40 days of your last event.",
    conditions: "Standard timeline.",
    available: true,
  },
  {
    id: "classic-60",
    label: "60 days",
    window: "60 days",
    days: 60,
    priorityName: "Classic Delivery",
    icon: "calendar",
    fee: 55000,
    multiplier: 1,
    meaning: "Flexible delivery timeline with the same quality standards.",
    whyPrice: "A relaxed window lets us schedule your edit flexibly — reflected in a lower price.",
    covers: ["Edited photographs", "Films", "Album selection"],
    expectations: "Complete delivery within 60 days of your last event.",
    conditions: "Delivery dates are scheduled within the window.",
    available: true,
  },
];

/** Old timeline ids → the nearest current one, for drafts saved before Nov 2026. */
export const TIER_RENAMES: Record<string, string> = {
  "priority-30": "standard-45",
  "standard-60": "classic-60",
  "extended-90": "classic-60",
  "archival-180": "classic-60",
};

export const PRICING_REVISION = 7;
const REMOVED_PHOTOS = ["IMG_6275", "IMG_6277"];
const REPLACEMENT_PHOTO = "/images/stories/karthik-and-gayathri/IMG_6326-wf.jpg";
const SERVICE_PRICES_2026: Record<string, number> = {
  "traditional-photographer": 20000,
  "traditional-videographer": 20000,
  "candid-photographer": 30000,
  "candid-videographer": 30000,
  "web-live-stream": 20000,
  "aerial-drone": 20000,
};

export const DEFAULT_STUDIO_CONFIG: StudioConfig = {
  version: 1,
  updatedAt: "2026-11-07T00:00:00.000Z",
  pricingIsIllustrative: false,
  pricingRevision: PRICING_REVISION,

  studio: {
    name: "24 Frames Photography",
    tagline: "Cinematic wedding films & photography",
    phoneDisplay: "+91 91606 56734",
    whatsappNumber: "919160656734",
    email: "hello@24framesphotography.in",
    website: "24framesphotography.in",
    instagram: "@24framesphotography_official",
    address: "Hyderabad, Telangana, India",
  },

  services: [
    {
      id: "traditional-photographer",
      order: 1,
      name: "Event Photographer",
      epithet: "The Record",
      introduction:
        "The keeper of every ritual, every blessing and every family that came to stand beside you.",
      role:
        "Works alongside the priest and the families to document each ceremony in sequence, composing formal portraits and group photographs with precision lighting.",
      captures: [
        "Every important ritual, in order",
        "Formal family portraits and generations together",
        "Group photographs with guests on stage",
        "Formal wedding documentation for the family archive",
        "Essential moments throughout the celebration",
      ],
      whyItMatters:
        "Decades from now, these are the photographs families return to — who was present, who blessed you, how each ritual unfolded. Candid work tells the feeling; traditional work guarantees nothing important is missed.",
      deliverables: [
        "Complete edited ritual and portrait collection",
        "Colour-corrected high-resolution images",
        "Family and group photographs, named by event",
        "Album-ready selection",
      ],
      suitableFor: ["engagement", "haldi", "mehendi", "wedding", "reception", "post-wedding"],
      recommendedNote:
        "One photographer for up to 150 guests; add one for roughly every 300–400 additional guests or for each parallel ritual.",
      price: 20000,
      unitLabel: "per photographer · per event",
      unitNoun: "photographer",
      minQuantity: 0,
      maxQuantity: 6,
      image: "/images/stories/karthik-and-gayathri/IMG_6326-wf.jpg",
      imageAlt: "Couple garlanded on stage, surrounded by blooms",
      postProductionGroup: "photo",
      active: true,
    },
    {
      id: "traditional-videographer",
      order: 2,
      name: "Event Videographer",
      epithet: "The Chronicle",
      introduction:
        "Unbroken, faithful coverage of the ceremony — every vow, every speech, every mantra, as it happened.",
      role:
        "Films the full length of each event from stable, well-placed positions so the complete ceremony can be watched again from beginning to end.",
      captures: [
        "Complete event coverage",
        "Ritual documentation in full",
        "Important speeches, toasts and ceremonies",
        "Full-length wedding footage",
        "A traditional wedding film for the family",
      ],
      whyItMatters:
        "A highlight film is a memory; the full ceremony is a record. Elders, relatives abroad and future generations will want to see the rituals exactly as they were performed.",
      deliverables: [
        "Full-length edited ceremony film",
        "Speeches and key rituals as chapters",
        "Colour-corrected footage with cleaned audio",
      ],
      suitableFor: ["engagement", "haldi", "mehendi", "sangeet", "wedding", "reception"],
      recommendedNote:
        "One videographer for most events; two when the ceremony and guest areas need simultaneous coverage or guests exceed ~400.",
      price: 20000,
      unitLabel: "per videographer · per event",
      unitNoun: "videographer",
      minQuantity: 0,
      maxQuantity: 4,
      image: "/images/portfolio/bellamkonda-kavya-reception/cover-wf.jpg",
      imageAlt: "Reception stage with the couple receiving guests",
      postProductionGroup: "video",
      active: true,
    },
    {
      id: "candid-photographer",
      order: 3,
      name: "Creative Artist (Candid Photographer)",
      epithet: "The Witness",
      introduction:
        "Unposed, unhurried, unseen — the photographer who catches the moments nobody planned.",
      role:
        "Moves quietly through the celebration reading people rather than schedules, anticipating laughter, tears and the glances between you.",
      captures: [
        "Unposed emotions and genuine expressions",
        "Family interactions between the rituals",
        "Spontaneous moments and guest reactions",
        "Emotional details — hands, jewellery, fabric, light",
      ],
      whyItMatters:
        "These are the photographs that make you feel the day again. A grandmother's smile, your father turning away to wipe his eyes — moments that never appear in a formal frame.",
      deliverables: [
        "Curated, editorially graded candid collection",
        "Story-sequenced highlights per event",
        "Social-ready preview selection",
      ],
      suitableFor: [],
      recommendedNote:
        "One candid photographer for intimate events; two for 200–700 guests; three for grand celebrations with many simultaneous moments.",
      price: 30000,
      unitLabel: "per photographer · per event",
      unitNoun: "photographer",
      minQuantity: 0,
      maxQuantity: 5,
      image: "/images/stories/hrithika-abhishek/IMG_6337-wf.jpg",
      imageAlt: "Bride laughing as water is poured during the haldi ceremony",
      postProductionGroup: "photo",
      active: true,
    },
    {
      id: "candid-videographer",
      order: 4,
      name: "Story Teller (Cinematographer)",
      epithet: "The Storyteller",
      introduction:
        "Documentary-style filmmaking that follows emotion, not the programme.",
      role:
        "Films natural, unscripted interactions with cinema lenses and gimbals, building the raw material for your story film.",
      captures: [
        "Cinematic candid footage",
        "Emotional moments as they unfold",
        "Unscripted interactions between family and friends",
        "Natural, documentary-style storytelling sequences",
      ],
      whyItMatters:
        "Video holds what stills cannot — voices, movement, the sound of a room laughing. Candid film is how your celebration will feel when you watch it in twenty years.",
      deliverables: [
        "Story-led candid film per event",
        "Teaser cut for sharing",
        "Graded footage with designed sound",
      ],
      suitableFor: [],
      recommendedNote:
        "One candid videographer for most events; two when guests exceed ~300 or multiple stories unfold at once.",
      price: 30000,
      unitLabel: "per videographer · per event",
      unitNoun: "videographer",
      minQuantity: 0,
      maxQuantity: 4,
      image: "/images/portfolio/hrithika-abhishek/cover.jpg",
      imageAlt: "Couple seated on a garden bench at dusk",
      postProductionGroup: "video",
      active: true,
    },
    {
      id: "aerial-drone",
      order: 5,
      name: "Drone",
      epithet: "The Horizon",
      introduction:
        "The view nobody at the celebration gets to see — the whole of it, from above.",
      role:
        "A licensed pilot captures aerial stills and footage of the venue, the procession and the scale of the gathering, coordinated with the ground crew.",
      captures: [
        "Aerial venue photographs",
        "Wedding venue architecture",
        "Large-scale celebrations and processions",
        "Outdoor ceremonies",
        "Elevated establishing perspectives for the film",
      ],
      whyItMatters:
        "Aerial frames give your collection a sense of place and scale — the mandap within the palace, the baraat winding down the road — and open your film like cinema.",
      deliverables: [
        "Edited aerial stills",
        "Aerial footage integrated into your films",
        "Venue establishing sequences",
      ],
      suitableFor: ["sangeet", "wedding", "reception", "pre-wedding"],
      recommendedNote:
        "One drone operator for outdoor or large venues. Subject to local airspace permissions, weather and venue approval.",
      price: 20000,
      unitLabel: "per operator · per event",
      unitNoun: "operator",
      minQuantity: 0,
      maxQuantity: 2,
      image: "/images/disciplines/cinema/IMG_6289-wf.jpg",
      imageAlt: "Silhouetted couple framed by grand stone arches at sunset",
      postProductionGroup: "video",
      technicalNotes: [
        "Requires venue permission and permissible airspace (Digital Sky / local authority).",
        "Indoor venues and high wind or rain may limit flight time.",
      ],
      active: true,
    },
    {
      id: "creative-cinematography",
      order: 6,
      name: "Lead Story Teller",
      epithet: "The Auteur",
      introduction:
        "A premium cinematic production — directed, composed and lit like film.",
      role:
        "A cinematographer-director designs artistic sequences with deliberate camera movement, composed frames and dramatic light, creating the signature 24 Frames wedding film.",
      captures: [
        "Artistic cinematic sequences",
        "Creative camera movement and composed shots",
        "Dramatic visual storytelling",
        "Special creative sequences with the couple",
        "The cinematic wedding film",
      ],
      whyItMatters:
        "This is the film you will show your children. Where documentation records the day, cinematography interprets it — with intention, rhythm and artistry.",
      deliverables: [
        "Cinematic wedding film",
        "Cinematic teaser / trailer",
        "Directed couple sequences",
        "Colour-graded master with designed sound",
      ],
      suitableFor: ["pre-wedding", "sangeet", "wedding", "reception"],
      recommendedNote:
        "One cinematographer for most events; two for grand weddings or long ceremonies where the story moves between spaces.",
      price: 150000,
      unitLabel: "per cinematographer · per event",
      unitNoun: "cinematographer",
      minQuantity: 0,
      maxQuantity: 3,
      image: "/images/portfolio/sireesh-harshitha/cover-wf.jpg",
      imageAlt: "Couple embracing beneath a sweeping rose silk drape",
      postProductionGroup: "video",
      signature: true,
      active: false,
    },
    {
      id: "web-live-stream",
      order: 7,
      name: "Web Live",
      epithet: "The Bridge",
      introduction:
        "For everyone who cannot be in the room — the celebration, live, wherever they are.",
      role:
        "A streaming technician runs a multi-camera live broadcast to a private link, so family abroad and elders at home can take part in real time.",
      captures: [
        "Live broadcast of selected events",
        "Remote participation for family and friends",
        "Access for guests unable to attend physically",
        "Configurable coverage — full event or key rituals",
      ],
      whyItMatters:
        "Some of the people who matter most may be oceans away. A stream lets them witness the muhurtham as it happens rather than weeks later.",
      deliverables: [
        "Private live stream link",
        "Recorded stream file after the event",
      ],
      suitableFor: ["wedding", "reception", "engagement"],
      recommendedNote:
        "One stream setup per event. Requires a stable wired internet connection of at least 20 Mbps upload at the venue.",
      price: 20000,
      unitLabel: "per stream setup · per event",
      unitNoun: "stream setup",
      minQuantity: 0,
      maxQuantity: 2,
      image: "/images/disciplines/events/IMG_6487-wf.jpg",
      imageAlt: "Live performance captured with stage cameras",
      postProductionGroup: "none",
      technicalNotes: [
        "Venue must provide a stable wired connection — minimum 20 Mbps upload recommended.",
        "Power backup near the broadcast desk.",
        "Stream quality depends on venue connectivity, which we cannot guarantee.",
      ],
      active: true,
    },
  ],

  eventPresets: [
    { id: "engagement", label: "Engagement", typicalHours: 4, ritual: true },
    { id: "haldi", label: "Haldi", typicalHours: 3, ritual: true },
    { id: "mehendi", label: "Mehendi", typicalHours: 4, ritual: false },
    { id: "sangeet", label: "Sangeet", typicalHours: 5, ritual: false },
    { id: "wedding", label: "Wedding", typicalHours: 8, ritual: true },
    { id: "reception", label: "Reception", typicalHours: 5, ritual: false },
    { id: "pre-wedding", label: "Pre-wedding shoot", typicalHours: 6, ritual: false },
  ],

  postProduction: {
    mode: "combined",
    combined: {
      bands: [
        { threshold: 100000, fee: 10000 },
        { threshold: 200000, fee: 15000 },
        { threshold: 300000, fee: 12000 },
        { threshold: 400000, fee: 10000 },
        { threshold: 500000, fee: 8000 },
        { threshold: 600000, fee: 7000 },
      ],
      interpolation: "linear",
      belowFirstBand: "proportional",
      minFee: null,
      maxFee: null,
    },
    photo: {
      bands: [
        { threshold: 50000, fee: 5000 },
        { threshold: 150000, fee: 8000 },
        { threshold: 300000, fee: 6000 },
      ],
      interpolation: "linear",
      belowFirstBand: "proportional",
      minFee: null,
      maxFee: null,
    },
    video: {
      bands: [
        { threshold: 100000, fee: 8000 },
        { threshold: 250000, fee: 12000 },
        { threshold: 500000, fee: 9000 },
      ],
      interpolation: "linear",
      belowFirstBand: "proportional",
      minFee: null,
      maxFee: null,
    },
    roundTo: 100,
  },

  deliveryTiers: DELIVERY_TIERS_2026,
  defaultDeliveryTierId: null,

  charges: [
    {
      id: "outstation-travel",
      label: "Outstation travel & accommodation",
      description: "Crew travel and stay for celebrations outside our home city.",
      kind: "fixed",
      amount: 25000,
      available: true,
    },
    {
      id: "same-day-edit",
      label: "Same-day edit screening",
      description: "A short film cut and screened at the reception on the same day.",
      kind: "fixed",
      amount: 35000,
      available: true,
    },
  ],

  tax: {
    enabled: false,
    label: "GST",
    ratePercent: 18,
    note: "Tax is not applied until the tax treatment is confirmed.",
  },

  proposal: {
    validityDays: 14,
    introduction:
      "Thank you for inviting 24 Frames into your celebration. This proposal sets out the creative team, coverage and post-production you have composed with us, event by event.",
    closingMessage:
      "Every celebration deserves its own visual legacy. We would be honoured to create yours.",
    terms: [
      "This proposal is an estimate based on the selections made during your consultation. It is not an invoice.",
      "Dates are reserved only on receipt of the booking advance and a signed agreement.",
      "Travel, accommodation and venue fees outside the selections listed here are not included unless stated.",
      "Delivery timelines begin after the final event and are subject to the conditions of the chosen tier.",
      "Aerial coverage and live streaming depend on venue permissions, weather and connectivity.",
    ],
    coverImage: "/images/portfolio/sireesh-harshitha/cover-wf.jpg",
    celebrationImage: "/images/stories/karthik-and-gayathri/IMG_6326-wf.jpg",
    closingImage: "/images/disciplines/cinema/IMG_6289-wf.jpg",
    referencePrefix: "24F",
  },
};

export const CUSTOM_EVENT_TYPE = "custom";

/** Names the studio uses on its own proposals (Prem & Ravali format). */
const SERVICE_NAMES: Record<string, { from: string[]; to: string }> = {
  "traditional-photographer": { from: ["Traditional Photographer"], to: "Event Photographer" },
  "traditional-videographer": { from: ["Traditional Videographer"], to: "Event Videographer" },
  "candid-photographer": { from: ["Candid Photographer", "Creative Artist"], to: "Creative Artist (Candid Photographer)" },
  "candid-videographer": { from: ["Candid Videographer", "Story Teller"], to: "Story Teller (Cinematographer)" },
  "aerial-drone": { from: ["Aerial Photography & Drone"], to: "Drone" },
  "creative-cinematography": { from: ["Creative Cinematography"], to: "Lead Story Teller" },
  "web-live-stream": { from: ["Web Live Stream"], to: "Web Live" },
};

/** Occasions no longer offered in the quote builder (removed once by revision 6). */
const RETIRED_EVENT_TYPES = ["cocktail", "post-wedding"];

/** Names for retired occasions, so quotations saved before they were removed still read well. */
export const RETIRED_EVENT_LABELS: Record<string, string> = {
  cocktail: "Cocktail",
  "post-wedding": "Post-wedding celebration",
};

/** Roles the studio has retired from consultations; switched off once, an admin may switch them back on. */
const RETIRED_SERVICES = ["creative-cinematography"];

/** Brings a config saved before these revisions up to date: renames roles
    that still carry their original default name, and retires the
    three- and six-month delivery timelines (only 20, 40 and 60 days are offered). Admin-chosen names are left alone. */
export function reviseConfig(config: StudioConfig): StudioConfig {
  const named = {
    ...config,
    // The .com address never had a mailbox; the studio's mail lives on the .in domain.
    studio: {
      ...config.studio,
      ...(config.studio?.email === "hello@24framesphotography.com" ? { email: "hello@24framesphotography.in" } : {}),
      ...(config.studio?.website === "24framesphotography.com" ? { website: "24framesphotography.in" } : {}),
    },
    services: config.services.map((s) => {
      const r = SERVICE_NAMES[s.id];
      return r && r.from.includes(s.name) ? { ...s, name: r.to } : s;
    }),
  };
  // The Nov 2026 rate card and fixed delivery prices, applied once; later admin edits are kept.
  const rev = config.pricingRevision ?? 0;
  let out: StudioConfig = named;
  if (rev < 2) {
    out = {
      ...out,
      pricingIsIllustrative: false,
      studio: { ...out.studio, phoneDisplay: "+91 91606 56734", whatsappNumber: "919160656734" },
      services: out.services.map((s) => (s.id in SERVICE_PRICES_2026 ? { ...s, price: SERVICE_PRICES_2026[s.id] } : s)),
      deliveryTiers: DELIVERY_TIERS_2026,
      defaultDeliveryTierId: "standard-45",
    };
  } else if (rev === 2) {
    // Revision 3 only changes the delivery windows (15 / 30 / 60 days); prices already set are kept.
    const fresh = new Map(DELIVERY_TIERS_2026.map((t) => [t.id, t]));
    out = {
      ...out,
      deliveryTiers: out.deliveryTiers.map((t) => {
        const f = fresh.get(t.id);
        return f ? { ...t, label: f.label, window: f.window, days: f.days, expectations: f.expectations } : t;
      }),
    };
  }
  // Revision 4 retires the Lead Story Teller from the crew and the composition.
  if (rev < 4) {
    out = { ...out, services: out.services.map((s) => (RETIRED_SERVICES.includes(s.id) ? { ...s, active: false } : s)) };
  }
  // Revision 5: post-production is charged only once the couple picks a timeline (no
  // timeline preselected), and the photo removed from the site leaves the crew and proposal.
  if (rev < 5) {
    out = {
      ...out,
      defaultDeliveryTierId: null,
      services: out.services.map((s) => (REMOVED_PHOTOS.some((r) => s.image?.includes(r)) ? { ...s, image: REPLACEMENT_PHOTO } : s)),
      proposal: REMOVED_PHOTOS.some((r) => out.proposal?.celebrationImage?.includes(r)) ? { ...out.proposal, celebrationImage: REPLACEMENT_PHOTO } : out.proposal,
    };
  }
  // Revision 6 (Dec 2026): Cocktail and Post-wedding celebration leave the occasion list,
  // and the pre-wedding occasion is a shoot — renamed only if it still has the default name.
  if (rev < 6) {
    out = {
      ...out,
      eventPresets: out.eventPresets
        .filter((p) => !RETIRED_EVENT_TYPES.includes(p.id))
        .map((p) => (p.id === "pre-wedding" && p.label === "Pre-wedding celebration" ? { ...p, label: "Pre-wedding shoot" } : p)),
    };
  }
  // Revision 7 (Dec 2026): delivery windows become 20 / 40 / 60 days; prices are kept.
  if (rev >= 2 && rev < 7) {
    const fresh = new Map(DELIVERY_TIERS_2026.map((t) => [t.id, t]));
    out = {
      ...out,
      deliveryTiers: out.deliveryTiers.map((t) => {
        const f = fresh.get(t.id);
        return f ? { ...t, label: f.label, window: f.window, days: f.days, expectations: f.expectations } : t;
      }),
    };
  }
  return rev < PRICING_REVISION ? { ...out, pricingRevision: PRICING_REVISION } : out;
}
