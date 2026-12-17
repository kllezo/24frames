"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import s from "./VowsFilm.module.css";

/* A wedding film inside The Vows — a full-width curved band with the
   poster, the title and a play button.

   Playing is one continuous movement: the page glides the band to the
   middle of the screen while its curved edges flatten into a frame sized
   exactly to the film (16:9, never cropped), the poster dims away, and only
   once the frame has settled does the YouTube player fade in — so the heavy
   iframe never competes with the animation. Closing runs the same movement
   in reverse. The curve morph and the height change share one timeline. */

export interface VowsFilmData {
  title: string;
  label: string;
  description: string;
  /** YouTube video id. */
  youtubeId: string;
  /** Poster path without extension; .jpg/.webp/.avif and -mobile variants sit beside it. */
  poster: string;
  /** Which side the words sit on, so they never cover the poster's own artwork. */
  align?: "left" | "right";
  /** object-position for the poster on wide screens. */
  posterPosition?: string;
  /** Show the poster whole and sharp as a framed still over a blurred,
      darkened backdrop of itself — for posters that carry their own title
      art or are too small to stretch across the screen. Needs
      `-ambient.{webp,jpg}` beside the poster. */
  framed?: boolean;
}

export const FILM_VINITHA: VowsFilmData = {
  title: "Vinitha & Vivekananda",
  label: "Wedding film",
  description: "A beautiful film that unfolds a soulful celebration — where two journeys became one.",
  youtubeId: "LNtlLgfT5uY",
  poster: "/videos/portfolio/vinitha-vivekananda/poster",
};

export const FILM_HARISH: VowsFilmData = {
  title: "Harish & Sinduja",
  label: "Couple film · A Place Called Home",
  description: "Mountains, mist and the sky turned upside down — a couple song made far from the city, about finding home in each other.",
  youtubeId: "DiSYUdPxHUw",
  poster: "/videos/portfolio/harish-sinduja/poster",
  framed: true,
};

/* The band's curved outline and the flat frame it becomes, as fractions of
   the box (objectBoundingBox). Same commands in both, so they interpolate. */
const CURVE = [0.11, 0.32, 0.18, 0.68, 0.02, 0.09, 0.89, 0.68, 0.98, 0.32, 0.8, 0.88];
const FLAT = [0, 0.32, 0, 0.68, 0, 0, 1, 0.68, 1, 0.32, 1, 1];
const outline = (v: number[]) =>
  `M 0 ${v[0]} C ${v[1]} ${v[2]}, ${v[3]} ${v[4]}, 1 ${v[5]} L 1 ${v[6]} C ${v[7]} ${v[8]}, ${v[9]} ${v[10]}, 0 ${v[11]} Z`;
const DURATION = 900;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type Phase = "idle" | "opening" | "playing" | "closing";

export default function VowsFilm({ film }: { film: VowsFilmData }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const band = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const poster = useRef<HTMLImageElement>(null);
  const path = useRef<SVGPathElement>(null);
  const restHeight = useRef(0);
  const morph = useRef(0);
  const [frameW, setFrameW] = useState(0);
  const clipId = `vowsFilmCurve${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  /** The frame size that fits the film whole: width, and the stage height around it. */
  const measure = useCallback(() => {
    const st = stage.current;
    if (!st) return { w: 0, h: 0 };
    const W = st.clientWidth;
    const phone = window.innerWidth < 768;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const pad = phone ? 0 : Math.min(36, Math.max(16, W * 0.03));
    const w = Math.round(Math.min(W - 2 * pad, 68.75 * rem, ((window.innerHeight - (phone ? 120 : 170)) * 16) / 9));
    return { w, h: Math.round((w * 9) / 16 + 2 * pad) };
  }, []);

  /** Tween the outline between curve (0) and flat (1). */
  const animateOutline = useCallback((to: 0 | 1) => {
    cancelAnimationFrame(morph.current);
    const p = path.current;
    if (!p) return;
    const from = to === 1 ? CURVE : FLAT;
    const target = to === 1 ? FLAT : CURVE;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      p.setAttribute("d", outline(target));
      return;
    }
    const t0 = performance.now();
    const step = (now: number) => {
      const k = ease(Math.min(1, (now - t0) / DURATION));
      p.setAttribute("d", outline(from.map((v, i) => v + (target[i] - v) * k)));
      if (k < 1) morph.current = requestAnimationFrame(step);
    };
    morph.current = requestAnimationFrame(step);
  }, []);

  const open = useCallback(() => {
    if (phase !== "idle") return;
    const st = stage.current;
    const b = band.current;
    if (!st || !b) return;
    restHeight.current = st.offsetHeight;
    const { w, h } = measure();
    setFrameW(w);
    st.style.height = `${restHeight.current}px`;
    void st.offsetHeight; // commit the starting height before the transition
    st.style.height = `${h}px`;
    setPhase("opening");
    animateOutline(1);
    // Glide the band to the middle of the screen as it opens.
    const top = window.scrollY + b.getBoundingClientRect().top - Math.max(0, (window.innerHeight - h) / 2);
    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
    if (lenis) lenis.scrollTo(top, { duration: DURATION / 1000, easing: ease });
    else window.scrollTo({ top, behavior: "smooth" });
    window.setTimeout(() => setPhase("playing"), DURATION);
  }, [phase, measure, animateOutline]);

  const close = useCallback(() => {
    if (phase !== "playing") return;
    const st = stage.current;
    if (!st) return;
    setPhase("closing");
    st.style.height = `${restHeight.current}px`;
    animateOutline(0);
    window.setTimeout(() => {
      st.style.height = "";
      setPhase("idle");
    }, DURATION);
  }, [phase, animateOutline]);

  // Escape closes; a resize while playing refits the frame.
  useEffect(() => {
    if (phase !== "playing") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onResize = () => {
      const { w, h } = measure();
      setFrameW(w);
      if (stage.current) stage.current.style.height = `${h}px`;
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [phase, close, measure]);

  useEffect(() => () => cancelAnimationFrame(morph.current), []);

  /* Entrance once in view, then a light parallax while the band is on
     screen and idle. Transform only; skipped for reduced motion. */
  useEffect(() => {
    const el = band.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      el.setAttribute("data-shown", "");
      return;
    }
    el.setAttribute("data-armed", "");
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) el.setAttribute("data-shown", "");
    let raf = 0;
    let visible = false;
    const drift = () => {
      raf = 0;
      const img = poster.current;
      if (!img || !visible || el.dataset.phase !== "idle" || el.dataset.framed) return;
      const b = el.getBoundingClientRect();
      const p = (b.top + b.height / 2 - window.innerHeight / 2) / window.innerHeight;
      img.style.translate = `0 ${(p * -5).toFixed(2)}%`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(drift);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) {
          el.setAttribute("data-shown", "");
          onScroll();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const right = film.align === "right";
  const framed = !!film.framed;
  const active = phase !== "idle";

  return (
    <div
      ref={band}
      data-phase={phase}
      data-framed={framed ? "" : undefined}
      className={`${s.band} ${right ? s.alignRight : ""} ${framed ? s.framed : ""} ${active ? s.active : ""}`}
    >
      <svg className={s.defs} width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path ref={path} d={outline(CURVE)} />
          </clipPath>
        </defs>
      </svg>

      <div ref={stage} className={s.stage} style={{ clipPath: `url(#${clipId})`, WebkitClipPath: `url(#${clipId})` }}>
        {framed ? (
          <picture>
            <source type="image/webp" srcSet={`${film.poster}-ambient.webp`} />
            <img ref={poster} src={`${film.poster}-ambient.jpg`} alt="" className={`${s.poster} ${s.ambient}`} loading="lazy" decoding="async" />
          </picture>
        ) : (
          <picture>
            <source type="image/avif" srcSet={`${film.poster}-mobile.avif 720w, ${film.poster}.avif 1920w`} sizes="100vw" />
            <source type="image/webp" srcSet={`${film.poster}-mobile.webp 720w, ${film.poster}.webp 1920w`} sizes="100vw" />
            <img
              ref={poster}
              src={`${film.poster}.jpg`}
              alt={`${film.title} — ${film.label.toLowerCase()}`}
              className={s.poster}
              style={film.posterPosition ? { objectPosition: film.posterPosition } : undefined}
              loading="lazy"
              decoding="async"
            />
          </picture>
        )}
        <div className={s.scrim} aria-hidden="true" />
        <span className={s.sweep} aria-hidden="true" />

        <div className={s.content} aria-hidden={active}>
          <div className={s.text}>
            <span className={s.label}>{film.label}</span>
            <h3 className={s.title}>{film.title}</h3>
            <p className={s.desc}>{film.description}</p>
            <button type="button" className={s.watch} onClick={open} tabIndex={active ? -1 : 0}>
              Watch the film <span aria-hidden="true">→</span>
            </button>
          </div>
          {framed ? (
            <div className={s.still}>
              <picture>
                <source type="image/avif" srcSet={`${film.poster}-mobile.avif 720w, ${film.poster}.avif 1280w`} sizes="(max-width: 767px) 100vw, 40rem" />
                <source type="image/webp" srcSet={`${film.poster}-mobile.webp 720w, ${film.poster}.webp 1280w`} sizes="(max-width: 767px) 100vw, 40rem" />
                <img src={`${film.poster}.jpg`} alt={`${film.title} — ${film.label.toLowerCase()}`} width={1280} height={720} loading="lazy" decoding="async" />
              </picture>
              <span className={s.stillEdge} aria-hidden="true" />
              <button type="button" className={s.play} onClick={open} aria-label={`Play the ${film.title} film`} tabIndex={active ? -1 : 0}>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
          ) : (
            <button type="button" className={s.play} onClick={open} aria-label={`Play the ${film.title} film`} tabIndex={active ? -1 : 0}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          )}
        </div>

        {phase === "playing" && (
          <div className={s.player}>
            <div className={s.frame} style={{ width: frameW || undefined }}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
                title={`${film.title} — ${film.label}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <button type="button" className={s.close} onClick={close} aria-label="Close the film">
              Close <span aria-hidden="true">✕</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
