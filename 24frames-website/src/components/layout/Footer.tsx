"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import styles from "./Footer.module.css";

/* The closing credits — the site ends the way a film does: on deep forest
   green, a strip of film running across the top, the invitation set large,
   the credits in four quiet columns and the name of the house cut into the
   bottom edge. The only motion is the marquee and the seal, and both rest
   whenever the footer is off screen or motion is reduced. */

const EXPLORE_LINKS = [
  { label: "The Vows", href: "/#vows" },
  { label: "Stories", href: "/stories" },
  { label: "The Collection", href: "/#collection" },
  { label: "Our Story", href: "/our-story" },
  { label: "The Artist", href: "/#artist" },
  { label: "Client Gallery", href: "/client-gallery" },
];

const SOCIAL = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/24framesphotography_official/",
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@24framesphotography",
    icon: (
      <>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
      </>
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919160656734",
    icon: (
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    ),
  },
];

const MARQUEE = ["People", "Films", "Legacies", "Hyderabad", "Pan-India", "International"];

interface FooterProps {
  hideCommissionCta?: boolean;
}

export default function Footer({ hideCommissionCta = false }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);

  // The marquee and seal only turn while the footer is on screen, so the
  // rest of the page never pays for them.
  useEffect(() => {
    const el = footerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.setAttribute("data-live", "");
        else el.removeAttribute("data-live");
      },
      { rootMargin: "80px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: { duration?: number }) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const marqueeRun = (key: string) => (
    <span className={styles.marqueeRun} key={key} aria-hidden={key !== "a"}>
      {MARQUEE.map((w) => (
        <span key={w} className={styles.marqueeItem}>
          {w}
          <span className={styles.marqueeStar}>✦</span>
        </span>
      ))}
    </span>
  );

  return (
    <footer ref={footerRef} className={styles.footer} role="contentinfo">
      {/* A strip of film across the top edge */}
      <div className={styles.filmStrip} aria-hidden="true" />

      <div className={styles.container}>
        {/* ── The invitation ── */}
        <div className={styles.invite}>
          <p className={styles.kicker}>
            <span className={styles.kickerLine} aria-hidden="true" />
            People · Films · Legacies
          </p>

          <div className={styles.inviteRow}>
            <h2 className={styles.planLine}>
              <span className={styles.planWords}>Plan your events</span>{" "}
              <span className={styles.planWith}>
                <em>with</em>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className={styles.logo}
                  src="/images/logo-light-mobile.webp"
                  alt="24 Frames"
                  width={720}
                  height={155}
                  loading="lazy"
                  decoding="async"
                />
              </span>
            </h2>

            {hideCommissionCta ? (
              <span className={styles.considered}>Your story, considered.</span>
            ) : (
              <Link href="/inquire" className={styles.seal} aria-label="Begin a commission">
                <svg className={styles.sealRing} viewBox="0 0 200 200" aria-hidden="true">
                  <defs>
                    <path id="footer-seal-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                  </defs>
                  <text>
                    <textPath href="#footer-seal-path" startOffset="0" textLength="486" lengthAdjust="spacing">
                      Begin a commission ✦ Begin a commission ✦
                    </textPath>
                  </text>
                </svg>
                <span className={styles.sealCore} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="6" y1="18" x2="18" y2="6" />
                    <polyline points="8 6 18 6 18 16" />
                  </svg>
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* ── The motto, running like a credit roll ── */}
      <div className={styles.marquee}>
        <div className={styles.marqueeTrack}>
          {marqueeRun("a")}
          {marqueeRun("b")}
        </div>
      </div>

      <div className={styles.container}>
        {/* ── The credits ── */}
        <div className={styles.credits}>
          <div className={styles.col}>
            <p className={styles.colHead}>
              <span>01</span> Contact
            </p>
            <a href="mailto:hello@24framesphotography.in" className={styles.emailBig}>
              Email <span aria-hidden="true">→</span>
            </a>
            <a href="mailto:hello@24framesphotography.in" className={styles.line}>
              hello@24framesphotography.in
            </a>
            <a href="tel:+919160656734" className={styles.line}>
              +91 91606 56734
            </a>
          </div>

          <nav className={styles.col} aria-label="Explore">
            <p className={styles.colHead}>
              <span>02</span> Explore
            </p>
            <ul className={styles.navList}>
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.navLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className={styles.col}>
            <p className={styles.colHead}>
              <span>03</span> The Atelier
            </p>
            <p className={styles.atelierName}>24 Frames</p>
            <a
              href="https://maps.app.goo.gl/ttz9jqZsHW9cSJdt9"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.address}
              aria-label="View the 24 Frames atelier on Google Maps"
            >
              <span>Jubilee Hills, Hyderabad</span>
              <span>Telangana 500033, India</span>
              <span className={styles.mapLink}>View on map ↗</span>
            </a>
            <p className={styles.consult}>Private consultations by bespoke appointment.</p>
          </address>

          <div className={styles.col}>
            <p className={styles.colHead}>
              <span>04</span> Connect
            </p>
            <ul className={styles.socialList}>
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {s.icon}
                    </svg>
                    <span>{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>© {currentYear} 24 Frames Photography &amp; Cinema. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <Link href="/client-gallery">Client Archive</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/inquire">Inquire</Link>
          </div>
          <button type="button" onClick={handleScrollToTop} className={styles.toTop} aria-label="Back to the top">
            <span>Back to top</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="19" x2="12" y2="5" />
              <polyline points="5 12 12 5 19 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* The name of the house, cut into the bottom edge */}
      <p className={styles.wordmark} aria-hidden="true">
        24 Frames
      </p>
    </footer>
  );
}
