"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import s from "./VowsFilm.module.css";

/* A wedding film inside The Vows — a full-width curved band with the
   poster, the title and a play button. As the band scrolls in, the poster
   settles from a slow push-in and the words rise into place; while it is
   on screen the poster drifts gently against the scroll. Playing opens the
   film in a centred 16:9 player within the same band; Escape or Close
   returns it. Both films on the page share this one treatment. */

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
  align: "right",
  posterPosition: "40% 50%",
};

export default function VowsFilm({ film }: { film: VowsFilmData }) {
  const [playing, setPlaying] = useState(false);
  const close = useCallback(() => setPlaying(false), []);
  const band = useRef<HTMLDivElement>(null);
  const poster = useRef<HTMLImageElement>(null);
  const clipId = `vowsFilmCurve${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    if (!playing) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [playing, close]);

  /* Entrance once in view, then a light parallax while the band is on
     screen. Transform only; skipped entirely for reduced motion. */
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
      if (!img || !visible) return;
      const b = el.getBoundingClientRect();
      const p = (b.top + b.height / 2 - window.innerHeight / 2) / window.innerHeight; // -1..1 around centre
      img.style.translate = `0 ${(p * -6).toFixed(2)}%`;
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

  return (
    <div ref={band} className={`${s.band} ${right ? s.alignRight : ""} ${playing ? s.playing : ""}`}>
      <svg className={s.defs} width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M 0 0.11 C 0.32 0.18, 0.68 0.02, 1 0.09 L 1 0.89 C 0.68 0.98, 0.32 0.80, 0 0.88 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className={s.stage} style={{ clipPath: playing ? undefined : `url(#${clipId})`, WebkitClipPath: playing ? undefined : `url(#${clipId})` }}>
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
        <div className={s.scrim} aria-hidden="true" />
        <span className={s.sweep} aria-hidden="true" />

        <div className={s.content} aria-hidden={playing}>
          <div className={s.text}>
            <span className={s.label}>{film.label}</span>
            <h3 className={s.title}>{film.title}</h3>
            <p className={s.desc}>{film.description}</p>
            <button type="button" className={s.watch} onClick={() => setPlaying(true)} tabIndex={playing ? -1 : 0}>
              Watch the film <span aria-hidden="true">→</span>
            </button>
          </div>
          <button
            type="button"
            className={s.play}
            onClick={() => setPlaying(true)}
            aria-label={`Play the ${film.title} film`}
            tabIndex={playing ? -1 : 0}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>

        {playing && (
          <div className={s.player}>
            <div className={s.frame}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0&playsinline=1&modestbranding=1`}
                title={`${film.title} — ${film.label}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <button type="button" className={s.close} onClick={close} aria-label="Close the film">
              Close ✕
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
