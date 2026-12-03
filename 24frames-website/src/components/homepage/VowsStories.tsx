"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import s from "./VowsStories.module.css";
import { VOWS_STORIES } from "@/data/vowsStories";

/* The Vows — six client weddings set as an editorial collection: two
   columns on larger screens, the right column set a little lower, one
   column on phones. Every cover is a portrait at 4:5 with its own crop
   position, so faces and composition survive at every width. */

/** Renders stories [from, to) so a film can sit between rows. */
export default function VowsStories({ from = 0, to = VOWS_STORIES.length }: { from?: number; to?: number }) {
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
        {VOWS_STORIES.slice(from, to).map((story, j) => { const i = from + j; return (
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
        );})}
      </ol>
    </div>
  );
}
