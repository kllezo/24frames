"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DisciplineVideo, DisciplineGalleryImage } from "@/data/disciplines";
import { useScrollLock } from "@/lib/scrollLock";
import styles from "./DisciplineInteractiveMedia.module.css";

gsap.registerPlugin(ScrollTrigger);

interface DisciplineInteractiveMediaProps {
  videos?: DisciplineVideo[];
  gallery: DisciplineGalleryImage[];
  shortTitle: string;
  midGalleryQuote?: {
    text: string;
    align?: "left" | "right" | "center";
  };
}

const DISCIPLINE_EDITORIAL_THOUGHTS: Record<string, string[]> = {
  weddings: [
    "Observational reverence for sacred rituals, family blessings, and the quiet spaces between.",
    "Preserving the emotional truth of your wedding without theatrical interference.",
  ],
  celebrities: [],
  events: [
    "The electric symphony of thousands gathered under celebratory skies.",
  ],
  fashion: [
    "The tactile poetry of handwoven silk and sculptural silhouetting.",
  ],
  cinema: [
    "Stories made to outlive time, captured frame by living frame.",
  ],
};

export default function DisciplineInteractiveMedia({
  videos,
  gallery,
  shortTitle,
  midGalleryQuote,
}: DisciplineInteractiveMediaProps) {
  // Modal states
  const [activeVideo, setActiveVideo] = useState<DisciplineVideo | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  // Lock background scrolling completely (including Lenis) when either modal is active
  useScrollLock(activeVideo !== null || activeImageIndex !== null);

  const containerRef = useRef<HTMLDivElement>(null);
  const featuredScreenRef = useRef<HTMLDivElement>(null);

  // Close handlers
  const handleCloseVideo = useCallback(() => {
    setActiveVideo(null);
  }, []);

  const handleCloseImage = useCallback(() => {
    setActiveImageIndex(null);
  }, []);

  /* ── Cinema Passage & In-Place Image Reveals (No horizontal wipe) ── */
  useEffect(() => {
    const isReduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReduced) return;

    const ctx = gsap.context(() => {
      // 1. Cinema Passage: Featured screen smooth in-place fade
      if (featuredScreenRef.current) {
        gsap.fromTo(
          featuredScreenRef.current,
          { opacity: 0.9, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: featuredScreenRef.current,
              start: "top 85%",
              toggleActions: "play none none none", // plays once and stays; "once" would kill itself mid-refresh and crash a scrolled reload
            },
          }
        );
      }

      // 2. Editorial Gallery Cards: In-place smooth reveals
      const cards = gsap.utils.toArray<HTMLElement>(`.${styles.galleryCard}`);
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.85, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none none", // plays once and stays; "once" would kill itself mid-refresh and crash a scrolled reload
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [gallery]);

  // Keyboard navigation for modals (Escape, Left, Right)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeVideo) handleCloseVideo();
        if (activeImageIndex !== null) handleCloseImage();
      } else if (activeImageIndex !== null) {
        if (e.key === "ArrowLeft") {
          setActiveImageIndex((prev) =>
            prev !== null && prev > 0 ? prev - 1 : gallery.length - 1
          );
        } else if (e.key === "ArrowRight") {
          setActiveImageIndex((prev) =>
            prev !== null && prev < gallery.length - 1 ? prev + 1 : 0
          );
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeVideo, activeImageIndex, gallery.length, handleCloseVideo, handleCloseImage]);

  // Lock body scroll when any modal is open
  useEffect(() => {
    if (activeVideo || activeImageIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeVideo, activeImageIndex]);

  const featuredVideo = videos && videos.length > 0 ? videos[0] : null;
  const secondaryVideos = videos && videos.length > 1 ? videos.slice(1) : [];

  /* Editorial mosaic: blocks of five — one feature frame beside four smaller
     ones, the feature alternating sides; a short final block shares the
     row evenly. */
  // Weddings: an editorial stagger — portrait frames in three columns, the middle one set lower.
  const staggered = shortTitle.toLowerCase() === "weddings";
  // Celebrities: a rhythm of tall portraits and stacked pairs.
  const rhythm = shortTitle.toLowerCase() === "celebrities" && gallery.length === 6;
  const tileClass = (i: number) => {
    if (staggered) return styles.staggerTile;
    if (rhythm) return styles.rhythmTile;
    // A single frame left over would sit alone: lay the last six out as two rows of three.
    if (gallery.length >= 6 && gallery.length % 5 === 1 && i >= gallery.length - 6) return styles.tail3;
    const block = Math.floor(i / 5);
    const pos = i % 5;
    const left = gallery.length - block * 5;
    if (left < 5) return styles[`tail${Math.min(left, 4)}`];
    if (pos === 0) return block % 2 ? styles.featureRight : styles.featureLeft;
    return styles.tileSmall;
  };

  const renderGalleryCard = (item: DisciplineGalleryImage, originalIndex: number) => (
    <article
      key={item.id}
      className={`${styles.galleryCard} ${tileClass(originalIndex) ?? ""}`}
      style={{ order: originalIndex }}
      onClick={() => setActiveImageIndex(originalIndex)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActiveImageIndex(originalIndex);
        }
      }}
      aria-label={`View full frame: ${item.title}`}
    >
      <div className={styles.galleryImgWrap}>
        <picture>
          {item.webp && <source srcSet={item.webp} type="image/webp" />}
          <img
            src={item.image}
            alt={`${item.title} — ${item.caption}`}
            className={styles.galleryImg}
            style={item.focus ? { objectPosition: item.focus } : undefined}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <span className={styles.expandPill} aria-hidden="true">
          EXPAND ↗
        </span>
      </div>
      <p className={styles.cardLine}>
        <b>{item.title}</b>
        <span>{item.caption}</span>
      </p>
    </article>
  );

  const disciplineKey = shortTitle.toLowerCase();
  const customMidQuote = midGalleryQuote?.text;
  const editorialThoughts = customMidQuote
    ? [customMidQuote]
    : (DISCIPLINE_EDITORIAL_THOUGHTS[disciplineKey] || [
        "Moments made to outlive us, preserved frame by living frame.",
      ]);

  const renderEditorialThought = (
    text: string,
    align: "left" | "right" | "center" = midGalleryQuote?.align || "left"
  ) => (
    <div
      key={`thought-${text.slice(0, 15)}`}
      className={`${styles.narrativeNote} ${styles[`align_${align}`]}`}
    >
      <p className={styles.notePoem}>“{text}”</p>
    </div>
  );

  return (
    <>
      {/* ── PHOTOGRAPHIC GALLERY — one even grid, every frame on the same line ── */}
      {gallery.length > 0 && (
        <section
          ref={containerRef}
          className={styles.gallerySection}
          aria-label={`${shortTitle} gallery`}
        >
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>{shortTitle} gallery</h2>
            </div>

            {staggered ? (
              <div className={`${styles.galleryGrid} ${styles.galleryStagger}`}>
                {[0, 1, 2].map((col) => (
                  <div key={col} className={styles.staggerCol}>
                    {gallery.map((item, index) => (index % 3 === col ? renderGalleryCard(item, index) : null))}
                  </div>
                ))}
              </div>
            ) : (
              <div className={`${styles.galleryGrid} ${rhythm ? styles.galleryRhythm : ""}`}>
                {gallery.map((item, index) => renderGalleryCard(item, index))}
              </div>
            )}

            {editorialThoughts[0] && renderEditorialThought(editorialThoughts[0], "center")}
          </div>
        </section>
      )}

      {/* ── FEATURED CINEMATIC MASTERPIECE (WHERE AVAILABLE) ── */}
      {featuredVideo && (
        <section
          className={styles.featuredVideoSection}
          aria-label="Featured Cinema Masterpiece"
        >
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionMeta}>
                <span className={styles.sectionChapter}>FEATURED MOTION PICTURE</span>
                <span className={styles.sectionBadge}>MASTER SELECTION · 4K THEATRICAL</span>
              </div>
              <h2 className={styles.sectionTitle}>The Theatrical Master Film</h2>
              <p className={styles.sectionSubtitle}>
                Crafted with prime anamorphic glass, 32-bit float orchestral sound recording, and custom 24F celluloid color science.
              </p>
            </div>

            {/* Featured 16:9 Screen */}
            <div
              ref={featuredScreenRef}
              className={styles.featuredPlayerCard}
              onClick={() => setActiveVideo(featuredVideo)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveVideo(featuredVideo);
                }
              }}
              aria-label={`Watch featured cinema film: ${featuredVideo.title}`}
            >
              <div className={styles.featuredPosterWrap}>
                <img
                  src={featuredVideo.poster}
                  alt={featuredVideo.title}
                  className={styles.featuredPosterImg}
                  loading="eager"
                />
                <div className={styles.featuredVignette} />

                {/* Prominent Golden Play Affordance */}
                <div className={styles.featuredPlayBtn}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="7 4 19 12 7 20 7 4" />
                  </svg>
                </div>

                <div className={styles.featuredDurationBadge}>
                  {featuredVideo.duration} · 2.39:1 ANAMORPHIC
                </div>
              </div>

              {/* Master Film Meta Strip */}
              <div className={styles.featuredInfoStrip}>
                <div className={styles.featuredMetaCol}>
                  <span className={styles.featuredKicker}>THEATRICAL COMMISSION</span>
                  <h3 className={styles.featuredFilmTitle}>{featuredVideo.title}</h3>
                  <p className={styles.featuredFilmDesc}>{featuredVideo.description}</p>
                </div>

                <div className={styles.featuredSpecsCol}>
                  <div className={styles.specCell}>
                    <span className={styles.specName}>CLIENT &amp; VENUE</span>
                    <span className={styles.specVal}>{featuredVideo.client}</span>
                  </div>
                  <div className={styles.specCell}>
                    <span className={styles.specName}>OPTICAL FORMAT</span>
                    <span className={styles.specVal}>4K DCI · 2.39:1 Scope</span>
                  </div>
                  <div className={styles.specCell}>
                    <span className={styles.specName}>SOUND SYSTEM</span>
                    <span className={styles.specVal}>32-bit Float Orchestral</span>
                  </div>
                  <div className={styles.specCell}>
                    <span className={styles.specName}>COLOR SCIENCE</span>
                    <span className={styles.specVal}>24F Archival Celluloid</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── 2-COLUMN VIDEO GRID (THEATRICAL COMMISSIONS) ── */}
      {secondaryVideos.length > 0 && (
        <section
          className={styles.videoGridSection}
          aria-label="Theatrical Wedding Features Archive"
        >
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <div className={styles.sectionMeta}>
                <span className={styles.sectionChapter}>MOTION ARCHIVE</span>
                <span className={styles.sectionBadge}>
                  {secondaryVideos.length} THEATRICAL COMMISSIONS
                </span>
              </div>
              <h2 className={styles.sectionTitle}>Theatrical Wedding Features</h2>
              <p className={styles.sectionSubtitle}>
                Screened in 4K high-bitrate video with custom color grades and spatial music design.
              </p>
            </div>

            <div className={styles.videoGrid}>
              {secondaryVideos.map((video) => (
                <div
                  key={video.id}
                  className={styles.videoCard}
                  onClick={() => setActiveVideo(video)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveVideo(video);
                    }
                  }}
                  aria-label={`Play cinema film: ${video.title}`}
                >
                  <div className={styles.posterContainer}>
                    <img
                      src={video.poster}
                      alt={video.title}
                      className={styles.posterImg}
                      loading="lazy"
                    />
                    <div className={styles.posterOverlay} />

                    <div className={styles.playButton} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="7 4 19 12 7 20 7 4" />
                      </svg>
                    </div>

                    <div className={styles.durationBadge}>{video.duration}</div>

                    <div className={styles.playHint}>
                      <span>PLAY IN 16:9 LIGHTBOX</span>
                      <span className={styles.playHintIcon}>▶</span>
                    </div>
                  </div>

                  <div className={styles.videoDetails}>
                    <div className={styles.videoHeader}>
                      <h3 className={styles.videoTitle}>{video.title}</h3>
                    </div>
                    <p className={styles.videoDescription}>{video.description}</p>
                    <div className={styles.videoClientRow}>
                      <span className={styles.clientLabel}>COMMISSION</span>
                      <span className={styles.videoClient}>{video.client}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── 16:9 CINEMA LIGHTBOX MODAL ── */}
      {activeVideo && (
        <div
          className={styles.modalBackdrop}
          onClick={handleCloseVideo}
          role="dialog"
          aria-modal="true"
          aria-label={`Watch ${activeVideo.title}`}
        >
          <div
            className={styles.videoModalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div className={styles.modalTitleBlock}>
                <span className={styles.modalBadge}>4K CINEMA MASTER</span>
                <h3 className={styles.modalVideoTitle}>{activeVideo.title}</h3>
                <span className={styles.modalVideoClient}>· {activeVideo.client}</span>
              </div>
              <button
                className={styles.modalCloseBtn}
                onClick={handleCloseVideo}
                aria-label="Close video player (Escape)"
              >
                ✕
              </button>
            </div>

            <div className={styles.videoPlayerWrap}>
              <iframe
                src={`${activeVideo.embedUrl}?autoplay=1&rel=0&modestbranding=1&color=white`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className={styles.videoIframe}
              />
            </div>
          </div>
        </div>
      )}

      {/* ── FULL-SCREEN IMAGE LIGHTBOX MODAL ── */}
      {activeImageIndex !== null && (
        <div
          className={styles.modalBackdrop}
          onClick={handleCloseImage}
          role="dialog"
          aria-modal="true"
          aria-label={`View full frame: ${gallery[activeImageIndex].title}`}
        >
          <div
            className={styles.imageModalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div className={styles.modalTitleBlock}>
                <span className={styles.modalBadge}>
                  FRAME {activeImageIndex + 1} OF {gallery.length}
                </span>
                <h3 className={styles.modalVideoTitle}>
                  {gallery[activeImageIndex].title}
                </h3>
              </div>
              <button
                className={styles.modalCloseBtn}
                onClick={handleCloseImage}
                aria-label="Close image lightbox (Escape)"
              >
                ✕
              </button>
            </div>

            <div className={styles.imageViewerWrap}>
              <img
                src={gallery[activeImageIndex].image}
                alt={gallery[activeImageIndex].title}
                className={styles.modalFullImg}
              />

              <button
                className={`${styles.imageNavBtn} ${styles.imagePrevBtn}`}
                onClick={() =>
                  setActiveImageIndex((prev) =>
                    prev !== null && prev > 0 ? prev - 1 : gallery.length - 1
                  )
                }
                aria-label="Previous frame (Arrow Left)"
              >
                ←
              </button>
              <button
                className={`${styles.imageNavBtn} ${styles.imageNextBtn}`}
                onClick={() =>
                  setActiveImageIndex((prev) =>
                    prev !== null && prev < gallery.length - 1 ? prev + 1 : 0
                  )
                }
                aria-label="Next frame (Arrow Right)"
              >
                →
              </button>
            </div>

            <div className={styles.modalImageFooter}>
              <p className={styles.modalImageCaption}>
                {gallery[activeImageIndex].caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}