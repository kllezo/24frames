"use client";

import { optimised, optimisedSrcSet } from "../ui/optimised";
import { useEffect, useMemo, useRef, useState } from "react";
import { shutter } from "../ui/shutter";
import { scrollToElement } from "../ui/scroll";
import cx from "../cinema.module.css";
import st from "../stages.module.css";
import base from "../studio.module.css";
import { StageFooter, StageHeader } from "./StageChrome";
import { roleParts, roman } from "@/lib/commission/format";
import { eventDisplayName } from "@/lib/commission/model";

const NUMBER_WORDS: Record<number, string> = { 2: "Two", 3: "Three", 4: "Four", 5: "Five", 6: "Six", 7: "Seven", 8: "Eight", 9: "Nine", 10: "Ten" };
import { storyFor } from "@/lib/commission/stories";
import type { StageProps } from "./types";

/* Frame 03 — the crew on a single screen. A name on the left brings
   that person forward on the right; nothing to scroll through. */
/* Frame 04 — the crew as medallions on a gilded orbit. The
   portraits sit around a fine gold circle; the chosen one rests at the
   crown, enlarged and in colour, and its story is set inside the orbit
   like the words on a crest. Tap a medallion, swipe, or use the arrows:
   the whole orbit turns, and every medallion stays upright as it travels. */
/* The focus scale of a lens barrel: fine ticks every 3°, a long tick
   every 15°, and distance marks every 30°. It turns with the orbit. */
const LENS_TICKS = Array.from({ length: 120 }, (_, i) => ({ a: i * 3, major: i % 5 === 0 }));
const LENS_MARKS = ["∞", "30", "15", "10", "7", "5", "3", "2", "1.5", "1.2", "1", "0.8"].map((label, i) => ({ a: i * 30, label }));

export default function CrewStage({ config, draft, go }: StageProps) {
  const services = useMemo(
    () => config.services.filter((s) => s.active).sort((a, b) => a.order - b.order),
    [config.services],
  );
  const n = Math.max(1, services.length);
  const step = 360 / n;
  const [active, setActive] = useState(0);
  // The way forward unlocks once they've met every member of the crew.
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const choose = (i: number) => {
    setActive(i);
    setSeen((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));
  };
  const [turn, setTurn] = useState(0);
  const turnRef = useRef(0);
  const section = useRef<HTMLElement>(null);
  const activeRef = useRef(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; start: number } | null>(null);
  const moved = useRef(false);

  const norm = (i: number) => ((i % n) + n) % n;

  /* How each medallion looks at a given orbit angle: it grows and comes
     into colour as it nears the crown, and fades away round the back. */
  const look = (i: number, t: number) => {
    let ang = (i * step + t) % 360;
    if (ang > 180) ang -= 360;
    if (ang < -180) ang += 360;
    const dist = Math.abs(ang) / step;
    const scale = 1 + 1.05 * Math.max(0, 1 - dist);
    const opacity = dist < 0.5 ? 1 : dist <= 2.3 ? Math.max(0.35, 0.95 - (dist - 1) * 0.35) : 0;
    return { scale, opacity };
  };

  /* While a finger or trackpad is turning the orbit, paint straight onto
     the page once per frame instead of re-rendering the whole stage on
     every pointer event — that re-render is what made the spin stutter. */
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const live = useRef<number | null>(null);
  const frame = useRef(0);
  const paintTurn = (t: number) => {
    live.current = t;
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const v = live.current;
      const el = section.current;
      if (v === null || !el) return;
      el.style.setProperty("--turn", `${v}deg`);
      items.current.forEach((b, i) => {
        if (!b) return;
        const { scale, opacity } = look(i, v);
        b.style.setProperty("--s", scale.toFixed(3));
        b.style.opacity = String(opacity);
      });
    });
  };
  /** Settle on a final angle: React state and the painted page agree again. */
  const settleTurn = (t: number) => {
    live.current = null;
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = 0;
    const el = section.current;
    if (el) el.style.setProperty("--turn", `${t}deg`);
    items.current.forEach((b, i) => {
      if (!b) return;
      const { scale, opacity } = look(i, t);
      b.style.setProperty("--s", scale.toFixed(3));
      b.style.opacity = String(opacity);
    });
    turnRef.current = t;
    setTurn(t);
  };
  /** Turn the orbit the short way round so medallion i rests at the crown. */
  function go1(i: number) {
    const target = norm(i);
    let delta = (norm(active) - target) * step;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    if (target !== norm(active)) shutter();
    settleTurn(turnRef.current + delta);
    choose(target);
  }
  /** Degrees the orbit turns per pixel of finger travel, so the medallion
      under the finger follows it along the arc. */
  const degPerPx = () => {
    const r = Math.min(400, Math.max(170, window.innerWidth * (window.innerWidth <= 640 ? 0.38 : 0.36)));
    return 57.3 / r;
  };
  function onDown(e: React.PointerEvent) {
    if ((e.target as HTMLElement).closest("[data-no-drag]")) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { x: e.clientX, start: turnRef.current };
    moved.current = false;
  }
  function onMove(e: React.PointerEvent) {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 6 && !moved.current) {
      moved.current = true;
      setDragging(true);
      try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
    }
    if (moved.current) paintTurn(drag.current.start + dx * degPerPx());
  }
  function onUp(e: React.PointerEvent) {
    if (!drag.current) return;
    const { x, start } = drag.current;
    drag.current = null;
    setDragging(false);
    if (!moved.current) return;
    const dx = e.clientX - x;
    const delta = dx * degPerPx();
    // Any deliberate swipe moves at least one medallion; longer swipes move more.
    const steps = Math.abs(dx) < 24 ? 0 : Math.sign(delta) * Math.max(1, Math.round(Math.abs(delta) / step));
    const snapped = start + steps * step;
    if (steps) shutter();
    settleTurn(snapped);
    choose(norm(Math.round(-snapped / step)));
    window.setTimeout(() => { moved.current = false; }, 0);
  }

  // Trackpad: a sideways two-finger swipe turns the orbit, then it settles.

  // On a tall screen the lens starts below the fold. Once the stage has
  // settled, glide down so the lens and its story are in view — unless the
  // person has already started scrolling themselves.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    // Only a deliberate scroll down to the lens cancels the glide; a nudge of
    // the wheel or a key press while reading no longer does.
    const t = window.setTimeout(() => {
      const top = el.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.3) scrollToElement(el, -110);
    }, 3500);
    return () => window.clearTimeout(t);
  }, []);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    let settle = 0;
    let from: number | null = null;
    let travel = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 1) return;
      e.preventDefault();
      if (from === null) { from = turnRef.current; travel = 0; }
      travel += e.deltaX;
      setDragging(true);
      const next = (live.current ?? turnRef.current) - e.deltaX * degPerPx();
      paintTurn(next);
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        setDragging(false);
        // A deliberate swipe always moves at least one medallion.
        const start = from ?? turnRef.current;
        const delta = (live.current ?? turnRef.current) - start;
        const steps = Math.abs(travel) < 30 ? 0 : Math.sign(delta || -travel) * Math.max(1, Math.round(Math.abs(delta) / step));
        from = null;
        const snapped = Math.round(start / step) * step + steps * step;
        const idx = norm(Math.round(-snapped / step));
        if (idx !== activeRef.current) shutter();
        settleTurn(snapped);
        choose(idx);
      }, 140);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(settle);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const need = services.length;
  const svc = services[active];
  const occasions = draft.events.slice(0, 3);

  return (
    <div className={st.stageInner}>
      <div className={cx.crewHead}>
        <StageHeader
          frame="04"
          kicker="Frame 04 · The Crew"
          title={<>Know your crew <em>before you choose.</em></>}
          lead={`${NUMBER_WORDS[need] ?? need} kinds of photographers and filmmakers, each seeing your day differently. Understand what each one brings — then pick who joins every occasion.`}
        />
        <div className={cx.crewGate} aria-live="polite">
          {seen.size >= need ? (
            <button type="button" className={`${base.btnPrimary} ${cx.crewNext}`} onClick={() => go("ensemble")}>
              Choose your crew
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M14 6l6 6-6 6" /></svg>
            </button>
          ) : (
            <>
              <span className={cx.crewDots} aria-hidden="true">
                {Array.from({ length: need }, (_, i) => <i key={i} className={i < seen.size ? cx.crewDotOn : ""} />)}
              </span>
              <p className={cx.crewProgress}>{seen.size} of {need} explored</p>
              <p className={cx.crewScrollHint}>Swipe the lens to meet the others →</p>
            </>
          )}
        </div>
      </div>

      <section
        ref={section}
        className={`${cx.med} ${dragging ? cx.medDragging : ""}`}
        aria-label="The crew"
        data-dragging={dragging ? "" : undefined}
        style={{ "--turn": `${turn}deg` } as React.CSSProperties}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go1(active + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go1(active - 1); }
        }}
      >
        <div className={cx.medStage}>
          {seen.size < need && (
            <>
              {/* A small label with a curved arrow beneath it, flowing right to left. */}
              <span className={cx.spinCue} aria-hidden="true">
                <span className={cx.spinLabel}>Spin the lens</span>
              </span>
              {/* The arrow is a short arc of a circle around the lens, so it bends with the ring. */}
              <svg className={cx.spinArc} viewBox="-100 -100 200 200" aria-hidden="true">
                <path className={cx.spinTrack} d="M 10.03 -95.47 A 96 96 0 0 0 -10.03 -95.47" />
                <path className={cx.spinFlow} d="M 10.03 -95.47 A 96 96 0 0 0 -10.03 -95.47" />
                <g transform="translate(-10.03 -95.47) rotate(-6)">
                  <path className={cx.spinHead} d="M 1.25 -1.1 L -0.35 0 L 1.25 1.1" />
                </g>
              </svg>
            </>
          )}
          <span className={cx.medKnurl} aria-hidden="true" />
          <span className={cx.medIndex} aria-hidden="true" />
          <svg className={cx.medLens} viewBox="-500 -500 1000 1000" aria-hidden="true">
            <circle r="499" className={cx.medLensRim} />
            <circle r="440" className={cx.medLensRim} />
            {LENS_TICKS.map((t) => (
              <line key={t.a} x1="0" y1={-499} x2="0" y2={t.major ? -462 : -478} transform={`rotate(${t.a})`} className={t.major ? cx.medTickMajor : cx.medTick} />
            ))}
            {LENS_MARKS.map((m) => (
              <text key={m.a} x="0" y="-420" transform={`rotate(${m.a})`} className={cx.medMark}>{m.label}</text>
            ))}
          </svg>
          <div className={cx.medWheel}>
            {services.map((s, i) => {
              const on = i === active;
              const { scale, opacity } = look(i, turn);
              return (
                <button
                  key={s.id}
                  ref={(b) => { items.current[i] = b; }}
                  type="button"
                  className={`${cx.medItem} ${on ? cx.medOn : ""}`}
                  style={{ "--a": `${i * step}deg`, "--s": scale.toFixed(3), opacity, pointerEvents: opacity ? undefined : "none" } as React.CSSProperties}
                  onClick={() => { if (!moved.current) go1(i); }}
                  aria-label={s.name}
                  aria-pressed={on}
                  tabIndex={opacity ? 0 : -1}
                >
                  <span className={cx.medInner}>
                    <span className={cx.medDisc}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={optimised(s.image, 384)} srcSet={optimisedSrcSet(s.image, 384)} alt="" draggable={false} loading="eager" decoding="async" />
                    </span>
                    <span className={cx.medNo}>{roman(i)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {svc && (
          <div className={cx.medInfo}>
            <div key={svc.id} className={cx.medInfoBody} aria-live="polite">
              <p className={cx.fanEpithet}>{svc.epithet}</p>
              <h2 className={cx.spotName}>{roleParts(svc.name).title}{roleParts(svc.name).plain && <small className={cx.rolePlain}>({roleParts(svc.name).plain})</small>}</h2>
              <p className={cx.spotIntro}>{svc.introduction}</p>
              {occasions.length > 0 && (
                <ul className={cx.spotAt}>
                  {occasions.map((e) => {
                    const story = storyFor(svc.id, e.type, eventDisplayName(e, config));
                    return story ? (
                      <li key={e.id}><span>{eventDisplayName(e, config)}</span>{story.headline}</li>
                    ) : null;
                  })}
                </ul>
              )}
            </div>
            <div className={cx.medNav} data-no-drag>
              <button type="button" className={cx.reelArrow} onClick={() => go1(active - 1)} aria-label="Previous">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <span className={cx.reelCount}>{roman(active)} <small>/ {roman(n - 1)}</small></span>
              <button type="button" className={cx.reelArrow} onClick={() => go1(active + 1)} aria-label="Next">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
            <div className={cx.medCta} data-no-drag aria-live="polite">
              {seen.size >= need ? (
                <button type="button" className={`${base.btnPrimary} ${cx.crewNext}`} onClick={() => go("ensemble")}>
                  Choose your crew
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M14 6l6 6-6 6" /></svg>
                </button>
              ) : (
                <p className={cx.medCtaNote}>Meet all {(NUMBER_WORDS[need] ?? String(need)).toLowerCase()} to choose your crew · {seen.size} of {need}</p>
              )}
            </div>
          </div>
        )}
      </section>

      <StageFooter onBack={() => go("celebration")} backLabel="Occasions" />
    </div>
  );
}
