import Link from "next/link";
import { Metadata } from "next";
import { STORIES_LIST } from "@/data/stories";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import styles from "./StoriesIndex.module.css";

export const metadata: Metadata = {
  title: "Archival Wedding Stories — 24 Frames Photography",
  description:
    "An intimate anthology of sacred promises, royal celebrations, and handpicked client archives documented by 24 Frames Photography.",
};

export default function StoriesPage() {
  return (
    <>
      <Navigation />

      <main className={styles.main}>
        {/* ── Page Header ────────────────────────────────────────── */}
        <header className={styles.headerSection} data-header-theme="dark">
          <div className={styles.headerPattern} />
          <div className={styles.container}>
            <div className={styles.headerContent}>
              <Link href="/#vows" className={styles.topBackLink}>
                <span>←</span> The Vows
              </Link>
              <span className={styles.label}>Curated commissions</span>
              <h1 className={styles.title}>Client Wedding <em>Stories</em></h1>
            </div>
          </div>
        </header>

        {/* ── Stories mosaic ─────────────────────────────────────
            Eight celebrations set as an interlocking mosaic of plates of
            different sizes, titles laid over the photographs, with a
            ninth tile that invites the next story. */}
        <section className={styles.storiesSection} data-header-theme="light">
          <div className={styles.container}>
            <div className={styles.mosaicHead}>
              <p className={styles.mosaicCount}>
                <span>{String(STORIES_LIST.length).padStart(2, "0")}</span> celebrations, told in full
              </p>
              <span className={styles.mosaicRule} aria-hidden="true" />
              <p className={styles.mosaicNote}>Select a plate to step inside the story.</p>
            </div>

            <div className={styles.mosaic}>
              {STORIES_LIST.map((story, i) => (
                <Link
                  key={story.slug}
                  href={`/stories/${story.slug}`}
                  className={styles.tile}
                  aria-label={`View ${story.title} story`}
                >
                  <picture className={styles.tileMedia}>
                    <source srcSet={story.coverWebp} type="image/webp" />
                    <img
                      src={story.coverImage}
                      alt={story.title}
                      style={{ objectPosition: story.coverPosition || "center 20%" }}
                      loading={i < 3 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </picture>
                  <span className={styles.tileShade} aria-hidden="true" />
                  <span className={styles.tileFrame} aria-hidden="true" />

                  <span className={styles.tileNo} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {story.year && <span className={styles.tileYear}>{story.year}</span>}

                  <span className={styles.tileBody}>
                    <span className={styles.tileCategory}>{story.category}</span>
                    <span className={styles.tileTitle}>{story.title}</span>
                    <span className={styles.tileSubtitle}>{story.subtitle}</span>
                    <span className={styles.tileExcerpt}>{story.narrativeOverview}</span>
                    <span className={styles.tileCta}>
                      Step inside the story <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </Link>
              ))}

              <Link href="/inquire" className={styles.inviteTile}>
                <span className={styles.inviteKicker}>Your celebration</span>
                <span className={styles.inviteTitle}>
                  The next story <em>could be yours</em>
                </span>
                <span className={styles.inviteCta}>
                  Begin a commission <span aria-hidden="true">→</span>
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
