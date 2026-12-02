"use client";

import { useEffect, useRef } from "react";
import px from "../planning.module.css";
import { optimised, optimisedSrcSet } from "../ui/optimised";
import type { PlanningService } from "@/lib/commission/planning";

/* One service as a single circle. Opening it raises the partner cards out
   of the photograph into a three-dimensional ring that turns slowly round
   the 24 Frames seal, like a showroom carousel. Drag to spin it; tap a card
   to bring it to the front and open that partner's card beside the ring.
   The back of every card carries the 24 monogram. The page keeps the ring
   still on screen while it opens and closes (see PlanningStage). */

const OPEN_SECONDS = 2;
const SPIN = 6; // degrees a second while open and idle
const RING = 0.38; // ring radius, as a share of the stage width
const TILT = 9; // the ring leans back a little, so it reads as a ring

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
/* Where card k sits on the ring; offset by half a step, so two cards
   flank the seal at the front instead of one hiding it. */
const baseAngle = (k: number, n: number) => (k * 360) / n + 180 / n;

/** "Lakefront venues" → "Lv"; "Farmhouses" → "F". */
const monogram = (name: string) =>
  name
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w, i) => (i === 0 ? w[0].toUpperCase() : w[0].toLowerCase()))
    .join("");

type Drag = { x: number; u: number; last: number; tm: number };

export default function PartnerCarousel({
  service,
  open,
  onToggle,
  eager,
  selected = null,
  onPick,
}: {
  service: PlanningService;
  open: boolean;
  onToggle: () => void;
  eager?: boolean;
  /** Index of the partner whose card is showing, if any. */
  selected?: number | null;
  /** A partner's index, or null when a drag turns the ring away from it. */
  onPick?: (index: number | null) => void;
}) {
  const n = service.partners.length;
  const root = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const live = useRef({ open, selected, onPick });
  const kick = useRef<() => void>(() => {});
  const st = useRef({ t: 0, user: 0, vel: 0, target: null as number | null, drag: null as Drag | null, moved: 0, W: 0, visible: true, reduced: false });

  useEffect(() => {
    live.current = { open, selected, onPick };
  }, [open, selected, onPick]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const s = st.current;
    s.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    s.W = el.offsetWidth;

    const draw = (dt: number) => {
      const { open } = live.current;
      s.t = s.reduced ? (open ? OPEN_SECONDS : 0) : Math.min(OPEN_SECONDS, Math.max(0, s.t + dt * (open ? 1 : -1.8)));
      if (!s.drag) {
        if (s.target !== null) {
          s.user += (s.target - s.user) * (s.reduced ? 1 : Math.min(1, dt * 5));
          if (Math.abs(s.target - s.user) < 0.05) s.user = s.target;
        } else if (open && s.t >= OPEN_SECONDS && !s.reduced) s.user += (s.vel + SPIN) * dt;
        s.vel *= Math.pow(0.05, dt);
      }
      const R = s.W * RING;
      const rise = s.W * 0.14;
      // The cards swing round into place as they rise.
      const ang = -140 * (1 - easeOut(s.t / OPEN_SECONDS)) + s.user;
      slides.current.forEach((c, k) => {
        if (!c) return;
        const p = easeOut(clamp((s.t - 0.15 - k * 0.09) / 1.1));
        const wa = baseAngle(k, n) + ang;
        const front = (Math.cos((wa * Math.PI) / 180) + 1) / 2;
        const o = ((0.38 + 0.62 * front) * clamp(p * 2)).toFixed(3);
        c.style.transform = `rotateY(${wa.toFixed(2)}deg) translateZ(${(R * p).toFixed(1)}px) translateY(${((1 - p) * rise).toFixed(1)}px) scale(${(0.4 + 0.6 * p).toFixed(3)})`;
        (c.firstElementChild as HTMLElement).style.opacity = o;
        (c.lastElementChild as HTMLElement).style.opacity = o;
      });
    };

    let raf = 0;
    let last = 0;
    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      draw(dt);
      const { open } = live.current;
      const busy =
        (open ? s.t < OPEN_SECONDS : s.t > 0) ||
        (s.target !== null && s.user !== s.target) ||
        !!s.drag ||
        Math.abs(s.vel) > 0.5 ||
        (open && s.visible && !s.reduced && s.target === null);
      raf = busy ? requestAnimationFrame(step) : 0;
    };
    kick.current = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(step);
    };

    const ro = new ResizeObserver(() => {
      s.W = el.offsetWidth;
      kick.current();
    });
    ro.observe(el);
    // Only keep turning while the ring is on screen.
    const io = new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting;
      if (s.visible) kick.current();
    });
    io.observe(el);

    const move = (e: PointerEvent) => {
      const d = s.drag;
      if (!d) return;
      const perPx = 220 / Math.max(s.W, 1); // about a third of a turn across the ring
      const dx = e.clientX - d.x;
      s.moved = Math.max(s.moved, Math.abs(dx));
      if (s.moved > 5) s.target = null;
      s.user = d.u + dx * perPx;
      const now = performance.now();
      s.vel = ((e.clientX - d.last) * perPx) / Math.max(0.016, (now - d.tm) / 1000);
      d.last = e.clientX;
      d.tm = now;
      kick.current();
    };
    const up = (e: PointerEvent) => {
      if (!s.drag) return;
      s.drag = null;
      // Turning the ring by hand lets go of the card that was in front.
      const { selected, onPick } = live.current;
      if (e.type === "pointerup" && s.moved > 5 && selected !== null) onPick?.(null);
      kick.current();
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);

    draw(0);
    kick.current();
    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      kick.current = () => {};
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [n]);

  // Opening or closing.
  useEffect(() => {
    const s = st.current;
    if (!open) {
      s.target = null;
      s.vel = 0;
    }
    kick.current();
  }, [open]);

  // A chosen partner turns to the front, the shortest way round.
  useEffect(() => {
    const s = st.current;
    if (selected === null) s.target = null;
    else {
      const b = baseAngle(selected, n);
      s.target = -b + 360 * Math.round((s.user + b) / 360);
    }
    kick.current();
  }, [selected, n]);

  const grab = (e: React.PointerEvent) => {
    if (!open || (e.target as Element).closest("button")) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const s = st.current;
    s.drag = { x: e.clientX, u: s.user, last: e.clientX, tm: performance.now() };
    s.moved = 0;
    s.vel = 0;
  };

  return (
    <div ref={root} className={`${px.carousel} ${open ? px.carouselOpen : ""}`}>
      <span className={px.floor} aria-hidden="true" />
      <div className={px.scene} onPointerDown={grab}>
        <div className={px.ring} style={{ transform: `rotateX(-${TILT}deg)` }}>
          {service.partners.map((p, k) => {
            const pickable = open && !p.placeholder && !!onPick;
            const photo = p.photo ?? (p.image && p.fit !== "contain" ? p.image : undefined);
            const logo = p.image && p.photo ? p.image : undefined;
            return (
              <div
                key={k}
                ref={(node) => void (slides.current[k] = node)}
                className={`${px.slide} ${pickable ? px.slidePick : ""} ${selected === k ? px.slideOn : ""}`}
                onClick={pickable ? () => st.current.moved <= 5 && onPick!(k) : undefined}
                aria-hidden="true"
              >
                {p.placeholder ? (
                  <div className={`${px.face} ${px.faceSoon}`}>
                    <span className={px.soonMark}>24</span>
                    <small className={px.facePerk}>Coming soon</small>
                  </div>
                ) : (
                  <div className={`${px.face} ${logo ? px.faceHasLogo : ""}`}>
                    <div className={px.facePhoto}>
                      <span className={px.facePhotoClip}>
                        {photo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={optimised(photo, 384)} srcSet={optimisedSrcSet(photo, 384)} alt="" loading="lazy" decoding="async" draggable={false} />
                        ) : p.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img className={px.faceLogoOnly} src={optimised(p.image, 256)} srcSet={optimisedSrcSet(p.image, 256)} alt="" loading="lazy" decoding="async" draggable={false} />
                        ) : (
                          <span className={px.faceMono}>{monogram(p.name)}</span>
                        )}
                      </span>
                      {logo && (
                        <span className={px.faceLogo}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={optimised(logo, 256)} srcSet={optimisedSrcSet(logo, 256)} alt="" loading="lazy" decoding="async" draggable={false} className={p.fit === "contain" ? px.logoContain : undefined} />
                        </span>
                      )}
                    </div>
                    <b className={px.faceName}>{p.name}</b>
                    <small className={px.facePerk}>{p.perk ?? ""}</small>
                  </div>
                )}
                <div className={px.back}>
                  <span>24</span>
                </div>
              </div>
            );
          })}

          {/* The circle at the centre of the ring, turned to face the visitor. */}
          <div className={px.bill} style={{ transform: `rotateX(${TILT}deg)` }}>
            <button
              type="button"
              className={px.core}
              onClick={onToggle}
              aria-expanded={open}
              aria-label={open ? `Close ${service.title} partners` : `See ${service.title} partners`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={service.image} alt="" loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />
              {/* Once open, the photograph gives way to the 24 Frames seal. */}
              <span className={px.coreSeal} aria-hidden="true">
                <small>Privileges by</small>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/logo-dark-header.webp" alt="" draggable={false} />
                <i>Close ×</i>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* How tall the stage grows when open; PlanningStage measures it. */}
      <span className={px.openSize} data-open-size aria-hidden="true" />

      {/* Screen readers get the partners as a plain list. */}
      <ul className={px.srOnly}>
        {service.partners.filter((p) => !p.placeholder).map((p, k) => (
          <li key={k}>
            {p.name}
            {p.perk ? ` — ${p.perk}` : ""}
          </li>
        ))}
      </ul>
    </div>
  );
}
