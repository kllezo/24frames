"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import s from "./VowsStories.module.css";

/* The Vows — six client weddings set as an editorial collection: two
   columns on larger screens, the right column set a little lower, one
   column on phones. Every cover is a portrait at 4:5 with its own crop
   position, so faces and composition survive at every width. */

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
    image: "/images/stories/vidya-sagar-and-harshitha/cover",
    alt: "Vidya Sagar and Harshitha walking hand in hand under palms at dusk",
    position: "50% 68%",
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

export default function VowsStories() {
  const list = useRef<HTMLOListElement>(null);

  /* Reveal each card once as it enters the screen — opacity and transform
     only, so scrolling stays smooth. Without IntersectionObserver (or with
     reduced motion) the cards are simply shown. */
  useEffect(() => {
    const root = list.current;
    if (!root) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Cards are only ever hidden once this script is ready to reveal them,
    // so a slow phone (or no JavaScript) never shows an empty section.
    const vh = window.innerHeight;
    cards.forEach((c) => {
      const r = c.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) c.setAttribute("data-shown", "");
    });
    root.setAttribute("data-armed", "");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-shown", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <div className={s.wrap}>
      <ol className={s.grid} ref={list}>
        {VOWS_STORIES.map((story, i) => (
          <li key={story.slug} className={s.card} data-reveal>
            <Link href={`/stories/${story.slug}`} className={s.link}>
              <figure className={s.media}>
                <picture>
                  <source
                    type="image/avif"
                    srcSet={`${story.image}-mobile.avif 720w, ${story.image}.avif 1080w`}
                    sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) 46vw, 600px"
                  />
                  <source
                    type="image/webp"
                    srcSet={`${story.image}-mobile.webp 720w, ${story.image}.webp 1080w`}
                    sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) 46vw, 600px"
                  />
                  <img
                    src={`${story.image}.jpg`}
                    alt={story.alt}
                    width={1080}
                    height={1350}
                    loading={i < 2 ? "eager" : "lazy"}
                    decoding="async"
                    style={{ objectPosition: story.position }}
                  />
                </picture>
              </figure>

              <div className={s.body}>
                <p className={s.meta}>
                  <span className={s.no}>{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    {story.category}
                    {story.location ? ` · ${story.location}` : ""}
                  </span>
                </p>
                <h3 className={s.names}>{story.names}</h3>
                <p className={s.desc}>{story.description}</p>
                <span className={s.cta}>
                  View the story <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
