"use client";

import { useCallback, useEffect, useState } from "react";
import s from "./VowsFilm.module.css";

/* The wedding film inside The Vows — a full-width curved band with the
   poster, the title and a play button. Playing opens the film in a
   centred 16:9 player within the same band; Escape or Close returns it. */

const FILM = {
  title: "Vinitha & Vivekananda",
  label: "Wedding film",
  description: "A beautiful film that unfolds a soulful celebration — where two journeys became one.",
  embed: "https://www.youtube-nocookie.com/embed/LNtlLgfT5uY?autoplay=1&rel=0&playsinline=1&modestbranding=1",
  poster: "/videos/portfolio/vinitha-vivekananda/poster",
};

export default function VowsFilm() {
  const [playing, setPlaying] = useState(false);
  const close = useCallback(() => setPlaying(false), []);

  useEffect(() => {
    if (!playing) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [playing, close]);

  return (
    <div className={`${s.band} ${playing ? s.playing : ""}`}>
      <svg className={s.defs} width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="vowsFilmCurve" clipPathUnits="objectBoundingBox">
            <path d="M 0 0.11 C 0.32 0.18, 0.68 0.02, 1 0.09 L 1 0.89 C 0.68 0.98, 0.32 0.80, 0 0.88 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className={s.stage}>
        <picture>
          <source
            type="image/avif"
            srcSet={`${FILM.poster}-mobile.avif 720w, ${FILM.poster}.avif 1920w`}
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet={`${FILM.poster}-mobile.webp 720w, ${FILM.poster}.webp 1920w`}
            sizes="100vw"
          />
          <img src={`${FILM.poster}.jpg`} alt={`${FILM.title} — wedding film`} className={s.poster} loading="lazy" decoding="async" />
        </picture>
        <div className={s.scrim} aria-hidden="true" />

        <div className={s.content} aria-hidden={playing}>
          <div className={s.text}>
            <span className={s.label}>{FILM.label}</span>
            <h3 className={s.title}>{FILM.title}</h3>
            <p className={s.desc}>{FILM.description}</p>
            <button type="button" className={s.watch} onClick={() => setPlaying(true)} tabIndex={playing ? -1 : 0}>
              Watch the film <span aria-hidden="true">→</span>
            </button>
          </div>
          <button
            type="button"
            className={s.play}
            onClick={() => setPlaying(true)}
            aria-label={`Play the ${FILM.title} wedding film`}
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
                src={FILM.embed}
                title={`${FILM.title} — wedding film`}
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
