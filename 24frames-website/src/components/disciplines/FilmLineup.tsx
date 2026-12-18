"use client";

import { useState } from "react";
import styles from "@/app/disciplines/[slug]/DisciplineDetail.module.css";

export interface LineupFilm {
  youtubeId: string;
  title: string;
  caption: string;
}

/* A feature film on the left and the rest beside it. Choosing a film from
   the lineup moves it into the large player (and starts it); the one that
   was playing joins the lineup. */
export default function FilmLineup({ films }: { films: LineupFilm[] }) {
  const [active, setActive] = useState(0);
  const [chosen, setChosen] = useState(false);
  const lead = films[active];
  const rest = films.filter((_, i) => i !== active);

  return (
    <div className={`${styles.filmsGrid} ${styles.filmsLineup}`}>
      <figure className={`${styles.film} ${styles.filmLead}`} style={{ "--side": rest.length } as React.CSSProperties}>
        <div className={styles.filmFrame}>
          <iframe
            key={lead.youtubeId}
            src={`https://www.youtube-nocookie.com/embed/${lead.youtubeId}?rel=0&modestbranding=1${chosen ? "&autoplay=1" : ""}`}
            title={`${lead.title} — ${lead.caption}`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <figcaption>
          <b>{lead.title}</b>
          <span>{lead.caption}</span>
        </figcaption>
      </figure>
      {rest.map((f) => (
        <figure key={f.youtubeId} className={`${styles.film} ${styles.filmSide}`}>
          <button
            type="button"
            className={styles.filmPick}
            onClick={() => {
              setActive(films.indexOf(f));
              setChosen(true);
            }}
            aria-label={`Play ${f.title} in the large player`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${f.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
            <span className={styles.filmPlay} aria-hidden="true" />
          </button>
          <figcaption>
            <b>{f.title}</b>
            <span>{f.caption}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
