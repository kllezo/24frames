import Link from "next/link";
import VowsStories from "./VowsStories";
import VowsFilm from "./VowsFilm";
import s from "./VowsSection.module.css";

/* The Vows — the chapter heading, six client wedding stories, the wedding
   film, and a closing line. */
export default function VowsSection() {
  return (
    <section id="vows-stories" className={s.section} aria-labelledby="vows-title" data-header-theme="light">
      <div id="vows" className={s.vows}>
        <header className={s.head}>
          <div>
            <h2 id="vows-title" className={s.title}>
              The <span className={s.cursive}>Vows</span>
            </h2>
            <p className={s.subtitle}>Love, in its truest form.</p>
          </div>
          <div className={s.intro}>
            <p>Six celebrations from our archive — each one a story we were trusted to tell.</p>
            <Link href="/stories" className={s.all}>
              All wedding stories <span aria-hidden="true">→</span>
            </Link>
          </div>
        </header>
        <div className={s.rule} aria-hidden="true" />
        <div id="stories-showcase" className={s.anchor} aria-hidden="true" />

        <VowsStories />
      </div>

      <VowsFilm />

      <div className={s.ending}>
        <span className={s.brand}>24 Frames Photography</span>
        <span className={s.line} aria-hidden="true" />
        <span className={s.phrase}>Real people. Timeless stories.</span>
        <span className={s.line} aria-hidden="true" />
        <Link href="/disciplines/weddings" className={s.more}>
          Wedding photography &amp; films <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
