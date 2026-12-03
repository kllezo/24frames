"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import s from "./OurStory.module.css";

/* Our Story — a short documentary of 24 Frames in seven scenes. Every fact
   here comes from the studio's own published sources: Phani Gogireddy's
   Instagram posts, the 24 Frames reel announcing the new office, and the
   recognitions already shown on the site. Motion is driven by one
   IntersectionObserver (reveals) and one rAF scroll reader (parallax and
   the timeline line) — transform and opacity only, nothing hijacks scroll. */

const HEADLINE = ["Every", "frame", "has", "a", "beginning."];

const MILESTONES: { year: string; title: string; text: string }[] = [
  { year: "2012", title: "Behind the camera", text: "Phani Gogireddy begins his journey as an assistant cameraman — learning light, lenses and patience on Telugu film sets." },
  { year: "2023", title: "Nikon creator", text: "Welcomed into the Nikon India creator family as an official association." },
  { year: "2023", title: "Indian Eminent Awards", text: "24 Frames is named Best Photography Service in Hyderabad, conferred by Shri Akunuri Murali, IAS." },
  { year: "2024", title: "In print", text: "A full-page Hyderabad Spotlight feature in The Times of India, and the cover of GenNext-India magazine." },
  { year: "2025", title: "Excellence in luxury weddings", text: "Excellence in Luxury Wedding Photography, presented by Dia Mirza at Novotel HICC, Hyderabad." },
  { year: "2025", title: "A home of our own", text: "The new 24 Frames office opens — and with it Alankara Event Decor Company — inaugurated by Manchu Manoj." },
  { year: "2026", title: "One year on", text: "Manchu Manoj and Bhuma Mounika return to the office, to spend a day with the whole 24 Frames team." },
  { year: "2026", title: "On the TEDx stage", text: "Phani shares his photography and entrepreneurship journey at TEDx KLH University." },
];

type Photo = { src: string; alt: string; caption: string; shape: "wide" | "tall" };
const VISIT: Photo[] = [
  { src: "visit-01", alt: "Phani Gogireddy embracing Manchu Manoj as he arrives at the 24 Frames office", caption: "A welcome a year in the making", shape: "wide" },
  { src: "visit-03", alt: "Manchu Manoj seated in a vehicle outside the office, smiling", caption: "The arrival", shape: "tall" },
  { src: "visit-04", alt: "Guests looking at the framed photographs on the office's teal wall", caption: "The wall of frames", shape: "wide" },
  { src: "visit-08", alt: "Manchu Manoj writing a message on the office whiteboard", caption: "A note for the team", shape: "wide" },
  { src: "visit-14", alt: "Manchu Manoj and Bhuma Mounika standing together in the office", caption: "Manoj & Mounika", shape: "tall" },
  { src: "visit-06", alt: "Phani Gogireddy presenting a gift to Manchu Manoj and Bhuma Mounika", caption: "With gratitude", shape: "wide" },
  { src: "visit-10", alt: "Phani with Manchu Manoj and Bhuma Mounika seated at a desk, laughing", caption: "An unhurried afternoon", shape: "wide" },
  { src: "visit-13", alt: "Manchu Manoj holding a framed painting presented by the team", caption: "A frame to keep", shape: "wide" },
  { src: "visit-11", alt: "Phani Gogireddy with Manchu Manoj and Bhuma Mounika in the office corridor", caption: "Together, one year on", shape: "wide" },
];

export default function OurStory() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((i) => i.setAttribute("data-in", ""));
      el.setAttribute("data-static", "");
      return;
    }
    el.setAttribute("data-armed", "");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }
      }),
      { rootMargin: "0px 0px -12% 0px", threshold: 0.06 },
    );
    items.forEach((i) => io.observe(i));

    // Parallax layers and the timeline's growing line, read once per frame.
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
    const line = el.querySelector<HTMLElement>("[data-timeline]");
    const fill = el.querySelector<HTMLElement>("[data-timeline-fill]");
    let raf = 0;
    const frame = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const l of layers) {
        const r = l.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const depth = Number(l.dataset.depth) || 0.1;
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        l.style.translate = `0 ${(p * depth * -100).toFixed(2)}px`;
      }
      if (line && fill) {
        const r = line.getBoundingClientRect();
        const prog = Math.min(1, Math.max(0, (vh * 0.62 - r.top) / r.height));
        fill.style.transform = `scaleY(${prog.toFixed(4)})`;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };
    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <main ref={root} className={s.page}>
      {/* 1 — Opening */}
      <section className={s.hero} data-header-theme="dark" aria-labelledby="os-title">
        <div className={s.heroMedia} data-depth="0.35">
          <picture>
            <source type="image/avif" srcSet="/images/portfolio/karthik-falaknama/cover-mobile.avif 720w, /images/portfolio/karthik-falaknama/cover.avif 1920w" sizes="100vw" />
            <source type="image/webp" srcSet="/images/portfolio/karthik-falaknama/cover-mobile.webp 720w, /images/portfolio/karthik-falaknama/cover.webp 1920w" sizes="100vw" />
            <img src="/images/portfolio/karthik-falaknama/cover.jpg" alt="" fetchPriority="high" />
          </picture>
        </div>
        <div className={s.heroShade} aria-hidden="true" />
        <div className={s.heroInner}>
          <p className={s.heroKicker}>Our story · 24 Frames</p>
          <h1 id="os-title" className={s.heroTitle}>
            {HEADLINE.map((w, i) => (
              <span key={i} className={s.word}>
                <span style={{ animationDelay: `${0.25 + i * 0.12}s` }}>{w}</span>
              </span>
            ))}
          </h1>
          <p className={s.heroLead}>
            From an assistant cameraman on Telugu film sets to more than a thousand weddings with his team —
            this is how 24 Frames came to be.
          </p>
        </div>
        <span className={s.scrollCue} aria-hidden="true"><i /></span>
      </section>

      {/* 2 — The beginning */}
      <section className={s.beginning} aria-labelledby="os-begin">
        <div className={s.beginText}>
          <p className={s.kicker} data-reveal>Chapter I · The beginning</p>
          <h2 id="os-begin" className={s.h2} data-reveal>It started <em>behind</em> someone else&apos;s camera.</h2>
          <p className={s.body} data-reveal>
            In 2012, Phani Gogireddy began his journey as an assistant cameraman. Years on film sets taught him what a frame can hold — how light falls
            across a face, how long to wait for a look, how a single image can carry a whole feeling.
          </p>
          <p className={s.body} data-reveal>
            He brought that cinema craft to real celebrations. In his own words, ten years of hard work built one chapter of the story — the chapter
            that became 24 Frames.
          </p>
          <p className={s.sign} data-reveal>Phani Gogireddy <span>Founder &amp; Managing Director</span></p>
        </div>
        <figure className={s.beginFigure} data-reveal data-mask>
          <div className={s.beginImg} data-depth="0.12">
            <picture>
              <source type="image/avif" srcSet="/images/founder-portrait-v2-mobile.avif 720w, /images/founder-portrait-v2.avif 1200w" sizes="(max-width: 767px) 100vw, 40vw" />
              <source type="image/webp" srcSet="/images/founder-portrait-v2-mobile.webp 720w, /images/founder-portrait-v2.webp 1200w" sizes="(max-width: 767px) 100vw, 40vw" />
              <img src="/images/founder-portrait-v2.jpg" alt="Phani Gogireddy, founder of 24 Frames" loading="lazy" />
            </picture>
          </div>
          <figcaption>Phani Gogireddy</figcaption>
        </figure>
      </section>

      {/* 3 — The vision */}
      <section className={s.vision} data-header-theme="dark" aria-labelledby="os-vision">
        <p className={s.kickerLight} data-reveal>Chapter II · The vision behind the frames</p>
        <blockquote className={s.quote} data-reveal>
          <p id="os-vision">“From reel to real, every dream pursued with heart becomes a timeless shot.”</p>
          <cite>— Phani Gogireddy</cite>
        </blockquote>
        <ol className={s.principles}>
          {[
            ["Feeling before form", "We take the time to know your families first — so that on the day, it never feels like being photographed."],
            ["Cinema craft", "The light, framing and patience of Telugu cinema, brought to real celebrations."],
            ["Made to last", "Photographs and films composed to be handed down — memories kept for the generations still to come."],
          ].map(([t, d], i) => (
            <li key={t} data-reveal style={{ transitionDelay: `${i * 0.12}s` }}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 4 — The journey */}
      <section className={s.journey} aria-labelledby="os-journey">
        <header className={s.journeyHead}>
          <p className={s.kicker} data-reveal>Chapter III · The journey</p>
          <h2 id="os-journey" className={s.h2} data-reveal>Fourteen years, <em>frame by frame.</em></h2>
        </header>
        <ol className={s.timeline} data-timeline>
          <span className={s.timelineTrack} aria-hidden="true"><span data-timeline-fill /></span>
          {MILESTONES.map((m, i) => (
            <li key={i} className={i % 2 ? s.right : s.left} data-reveal>
              <span className={s.dot} aria-hidden="true" />
              <div className={s.milestone}>
                <span className={s.year}>{m.year}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 5 — The inauguration */}
      <section className={s.inauguration} aria-labelledby="os-inaug">
        <header className={s.inaugHead}>
          <p className={s.kicker} data-reveal>Chapter IV · The office Manchu Manoj opened</p>
          <h2 id="os-inaug" className={s.h2} data-reveal>A beginning, <em>blessed.</em></h2>
          <p className={s.body} data-reveal>
            In 2025, Manchu Manoj inaugurated the new 24 Frames office — with just a day&apos;s notice — and with it the launch of Alankara Event Decor
            Company. Exactly one year later, he and Bhuma Mounika walked back in to spend an afternoon with the team. These photographs are from that
            return visit.
          </p>
        </header>
        <div className={s.gallery}>
          {VISIT.map((p, i) => (
            <figure key={p.src} className={`${s.shot} ${p.shape === "tall" ? s.tall : ""}`} data-reveal data-mask style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
              <div className={s.shotImg}>
                <picture>
                  <source type="image/webp" srcSet={`/images/our-story/${p.src}-mobile.webp 900w, /images/our-story/${p.src}.webp 1800w`} sizes="(max-width: 767px) 100vw, 45vw" />
                  <img src={`/images/our-story/${p.src}.jpg`} alt={p.alt} loading="lazy" decoding="async" />
                </picture>
              </div>
              <figcaption><span>{String(i + 1).padStart(2, "0")}</span>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className={s.source} data-reveal>Photographs shared by Phani Gogireddy on Instagram, May 18, 2026.</p>
      </section>

      {/* 6 — The people */}
      <section className={s.people} aria-labelledby="os-people">
        <figure className={s.peopleFigure} data-reveal data-mask>
          <div className={s.shotImg} data-depth="0.1">
            <picture>
              <source type="image/webp" srcSet="/images/our-story/visit-02-mobile.webp 900w, /images/our-story/visit-02.webp 1800w" sizes="(max-width: 767px) 100vw, 55vw" />
              <img src="/images/our-story/visit-02.jpg" alt="The 24 Frames team at work in the office" loading="lazy" />
            </picture>
          </div>
        </figure>
        <div className={s.peopleText}>
          <p className={s.kicker} data-reveal>Chapter V · The people and the passion</p>
          <h2 id="os-people" className={s.h2} data-reveal>Not one photographer — <em>a family.</em></h2>
          <p className={s.body} data-reveal>
            Behind every 24 Frames wedding is a team: cinematographers, photographers, editors and the people who plan each day with you. Phani
            signs his letters &ldquo;&amp; the 24 Frames team&rdquo; for a reason.
          </p>
          <p className={s.body} data-reveal>
            Between the deadlines, the team shares its own milestones too — from a founder&apos;s talk on the TEDx stage to the small, everyday
            celebrations of a studio that has grown up together.
          </p>
        </div>
      </section>

      {/* 7 — The legacy: three prints fanned on a forest-green table, the invitation beside them. */}
      <section className={s.legacy} data-header-theme="dark" aria-labelledby="os-legacy">
        <div className={s.prints} data-reveal aria-hidden="true">
          {[
            ["/images/stories/jaswanth-and-sai-swetha/cover", "50% 60%"],
            ["/images/stories/bellam-srikonda/IMG_6339", "50% 22%"],
            ["/images/stories/vidya-sagar-and-harshitha/cover-v2", "50% 55%"],
          ].map(([src, pos], i) => (
            <span key={src} className={s.print} style={{ ["--i" as string]: i - 1 } as React.CSSProperties}>
              <img src={`${src}.webp`} alt="" loading="lazy" decoding="async" style={{ objectPosition: pos }} />
            </span>
          ))}
        </div>
        <div className={s.legacyText}>
          <p className={s.kickerLight} data-reveal>Chapter VI · The legacy continues</p>
          <h2 id="os-legacy" className={s.legacyTitle} data-reveal>The next chapter <em>is yours.</em></h2>
          <p className={s.legacyLead} data-reveal>
            Every story in our archive began with a single conversation. Tell us about your celebration — we&apos;ll take it from there.
          </p>
          <div className={s.ctaRow} data-reveal>
            <Link href="/inquire" className={s.cta}>Begin your commission <span aria-hidden="true">→</span></Link>
            <Link href="/stories" className={s.ctaGhost}>Explore the wedding stories</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
