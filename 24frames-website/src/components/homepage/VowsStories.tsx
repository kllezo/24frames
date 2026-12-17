"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import s from "./VowsStories.module.css";
import { VOWS_STORIES } from "@/data/vowsStories";

/* The Vows — six client weddings set as magazine spreads. Each spread
   is a 12-column composition: the cover as a tall plate, a second
   photograph from the same day laid over its edge, a large chapter numeral
   and the text set off to the side. Spreads alternate sides, and the inset
   drifts against the scroll where the browser can do that natively
   (CSS scroll-driven animation — no script runs while scrolling). */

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
        {VOWS_STORIES.slice(from, to).map((story, j) => {
          const i = from + j;
          const wide = story.inset.w > story.inset.h;
          const [first, second] = story.names.split(" & ");
          return (
            <li
              key={story.slug}
              className={`${s.card} ${i % 2 ? s.right : s.left} ${wide ? s.insetWide : s.insetTall}`}
              data-reveal
            >
              <Link href={`/stories/${story.slug}`} className={s.link}>
                <div className={s.mediaWrap}>
                  <figure className={s.media}>
                    <picture>
                      <source
                        type="image/avif"
                        srcSet={`${story.image}-mobile.avif 720w, ${story.image}.avif 1160w`}
                        sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 58vw, 44vw"
                      />
                      <source
                        type="image/webp"
                        srcSet={`${story.image}-mobile.webp 720w, ${story.image}.webp 1160w`}
                        sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 58vw, 44vw"
                      />
                      <img
                        src={`${story.image}.jpg`}
                        alt={story.alt}
                        width={1080}
                        height={1350}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: story.position }}
                      />
                    </picture>
                  </figure>
                </div>

                <figure className={s.inset}>
                  <picture>
                    <source type="image/avif" srcSet={`${story.inset.image}-inset.avif`} />
                    <img
                      src={`${story.inset.image}-inset.webp`}
                      alt={story.inset.alt}
                      width={story.inset.w}
                      height={story.inset.h}
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                </figure>

                <div className={s.body}>
                  <p className={s.meta}>
                    <span>
                      {story.category}
                      {story.location ? ` · ${story.location}` : ""}
                    </span>
                  </p>
                  <h3 className={s.names}>
                    {second ? (
                      <>
                        {first} <em className={s.amp}>&amp;</em> {second}
                      </>
                    ) : (
                      story.names
                    )}
                  </h3>
                  <p className={s.desc}>{story.description}</p>
                  <span className={s.cta}>
                    View the story <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
