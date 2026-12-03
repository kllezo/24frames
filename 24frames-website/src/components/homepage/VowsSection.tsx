import Link from "next/link";
import VowsStories from "./VowsStories";
import VowsFilm, { FILM_HARISH, FILM_VINITHA } from "./VowsFilm";
import { VOWS_STORIES } from "@/data/vowsStories";
import s from "./VowsSection.module.css";

/* The Vows — an archive of six client weddings. The chapter heading over
   a faint script watermark, a contents line naming each couple, the couple
   film, the six stories, the wedding film, and a closing line. */
export default function VowsSection() {
  return (
    <section id="vows-stories" className={s.section} aria-labelledby="vows-title" data-header-theme="light">
      <div id="vows" className={s.vows}>
        <div className={s.opening}>
          <span className={s.watermark} aria-hidden="true">Vows</span>
          <header className={s.head}>
            <div>
              <p className={s.kicker}>Chapter I · The archive</p>
              <h2 id="vows-title" className={s.title}>
                The <span className={s.cursive}>Vows</span>
              </h2>
              <p className={s.subtitle}>Love, in its truest form.</p>
            </div>
            <div className={s.intro}>
              <p>Six celebrations from our archive — each one a story we were trusted to tell, from the first look to the last dance.</p>
              <Link href="/stories" className={s.all}>
                All wedding stories <span aria-hidden="true">→</span>
              </Link>
            </div>
          </header>

          <div className={s.rule} aria-hidden="true">
            <span />
            <i>✦</i>
            <span />
          </div>

          {/* The contents of the archive, like the opening page of an album. */}
          <nav className={s.contents} aria-label="The six wedding stories">
            <ol>
              {VOWS_STORIES.map((story, i) => (
                <li key={story.slug}>
                  <Link href={`/stories/${story.slug}`}>
                    <span className={s.contentsNo}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={s.contentsName}>{story.names}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div id="stories-showcase" className={s.anchor} aria-hidden="true" />
        <VowsStories from={0} to={2} />
        <VowsFilm film={FILM_HARISH} />
        <VowsStories from={2} />
      </div>

      <VowsFilm film={FILM_VINITHA} />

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
