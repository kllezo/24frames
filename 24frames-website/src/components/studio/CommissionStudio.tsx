"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./studio.module.css";
import cx from "./cinema.module.css";
import { STAGES, clearStoredConsultation, useStudioStore, type StageId } from "./state/store";
import { firstIncompleteStage, listMissing, stageMissing, type MissingItem } from "./state/requirements";
import type { StudioConfig } from "@/lib/commission/types";
import { coupleNames } from "@/lib/commission/model";
import Ledger from "./Ledger";
import IdleLock from "./ui/IdleLock";
import Overture from "./stages/Overture";
import CoupleStage from "./stages/CoupleStage";
import PlanningStage from "./stages/PlanningStage";
import CelebrationStage from "./stages/CelebrationStage";
import CrewStage from "./stages/CrewStage";
import EnsembleStage from "./stages/EnsembleStage";
import Cinema from "./ui/Cinema";
import { scrollToTop } from "./ui/scroll";
import DeliveryStage from "./stages/DeliveryStage";
import ReviewStage from "./stages/ReviewStage";
import ProposalStage from "./stages/ProposalStage";
import ComposedStage from "./stages/ComposedStage";
import type { PortalInfo, StageProps } from "./stages/types";
import PortalSync from "./PortalSync";
import LockBar from "../portal/LockBar";

export default function CommissionStudio({
  config: initialConfig,
  consultant,
  storageIssue,
  portal,
}: {
  config: StudioConfig;
  consultant: string;
  storageIssue: string | null;
  /** Online client mode: the quotation is saved to the client's account. */
  portal?: PortalInfo;
}) {
  const [config, setConfig] = useState(initialConfig);
  const { state, quote, actions } = useStudioStore(
    config,
    portal ? { storageKey: `${portal.staff ? "tf-desk-quote" : "tf-portal-quote"}-${portal.quoteId}`, initialDraft: portal.initialDraft } : {},
  );
  const [confirmReset, setConfirmReset] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLElement>(null);

  const stageIdx = STAGES.findIndex((s) => s.id === state.stage);
  const current = STAGES[stageIdx];

  // Each stage change returns the reader to its top and moves focus to the
  // stage heading for screen-reader users.
  useEffect(() => {
    scrollToTop();
    stageRef.current?.querySelector<HTMLElement>("h1, h2")?.focus({ preventScroll: true });
  }, [state.stage]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (confirmReset && !d.open) d.showModal();
    if (!confirmReset && d.open) d.close();
  }, [confirmReset]);

  /* Moving forward is only allowed once every step before the target has
     its required details; otherwise the couple is taken to the first step
     that still needs something, with a note of what is missing. */
  const [blocked, setBlocked] = useState<{ stage: StageId; missing: MissingItem[] } | null>(null);
  const firstIncomplete = firstIncompleteStage(state.draft, quote, config);
  /* "Revise" on the commission page sends the couple back to one step;
     that step's Continue then returns them to the commission page rather
     than walking on through every step in between. */
  const revising = useRef(false);
  const go = (requested: StageId) => {
    const from = STAGES.findIndex((s) => s.id === state.stage);
    const commissionIdx = STAGES.findIndex((s) => s.id === "commission");
    let stage = requested;
    if (state.stage === "commission" && STAGES.findIndex((s) => s.id === requested) < commissionIdx) {
      revising.current = true;
    } else if (revising.current && STAGES.findIndex((s) => s.id === requested) === from + 1 && from < commissionIdx) {
      stage = "commission";
    }
    const to = STAGES.findIndex((s) => s.id === stage);
    if (to > 0) {
      for (let i = 1; i < to; i++) {
        const id = STAGES[i].id;
        const missing = stageMissing(id, state.draft, quote, config);
        if (!missing.length) continue;
        if (id !== state.stage) actions.go(id);
        setBlocked({ stage: id, missing });
        const focus = missing.find((m) => m.focus)?.focus;
        if (focus) {
          window.setTimeout(() => {
            const el = document.getElementById(focus);
            el?.scrollIntoView({ block: "center", behavior: "smooth" });
            el?.focus({ preventScroll: true });
          }, id === state.stage ? 0 : 450);
        }
        return;
      }
    }
    setBlocked(null);
    // Back on the commission page (or past it): the revision is done.
    if (to >= commissionIdx) revising.current = false;
    actions.go(stage);
  };
  // The note clears itself once the step is complete, or after a while.
  const stillMissing = blocked ? stageMissing(blocked.stage, state.draft, quote, config) : [];
  useEffect(() => {
    if (!blocked) return;
    const t = window.setTimeout(() => setBlocked(null), 7000);
    return () => window.clearTimeout(t);
  }, [blocked]);
  const props: StageProps = {
    config,
    draft: state.draft,
    quote,
    actions,
    go,
    consultant,
    submitted: state.submitted,
    onConfigRefresh: setConfig,
    portal,
  };

  const names = coupleNames(state.draft.couple, "");
  const inJourney = state.stage !== "overture" && state.stage !== "composed";

  return (
    <div className={`${styles.shell} ${cx.cinema}`} data-stage={state.stage}>
      <Cinema stage={state.stage} frame={current?.frame} title={current?.title} scope={stageRef} />
      <header className={styles.topbar}>
        <button className={styles.brand} onClick={() => go("overture")} aria-label="Return to the opening">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-dark-header.png" alt="24 Frames" />
        </button>
        <div className={styles.topbarCenter}>
          {inJourney && current ? (
            <span className={styles.mono}>
              FRAME {current.frame} <span aria-hidden="true">/</span> {String(STAGES.length - 1).padStart(2, "0")} · {current.title.toUpperCase()}
            </span>
          ) : (
            <span className={styles.mono}>{portal ? `YOUR QUOTATION · ${portal.reference}` : "PRIVATE COMMISSION"}</span>
          )}
          {names && <span className={styles.topbarNames}>{names}</span>}
        </div>
        {portal?.staff ? (
          <nav className={styles.topbarActions} aria-label="Desk">
            <span className={styles.consultant}>Editing for {portal.clientName}</span>
            <a className={styles.btnGhost} href={`/desk?q=${portal.quoteId}`} data-no-transition>
              Back to the desk
            </a>
          </nav>
        ) : portal ? (
          <nav className={styles.topbarActions} aria-label="Your account">
            <PortalSync portal={portal} draft={state.draft} />
            <a className={styles.btnGhost} href="/account" data-no-transition>
              My quotations
            </a>
            <button
              className={styles.btnGhost}
              onClick={async () => {
                await fetch("/api/portal/auth", { method: "DELETE" }).catch(() => null);
                window.location.assign("/account/login");
              }}
            >
              Sign out
            </button>
          </nav>
        ) : (
        <nav className={styles.topbarActions} aria-label="Consultation">
            <span className={styles.consultant} title="Signed-in consultant">
              {consultant}
            </span>
            <a className={styles.btnGhost} href="/quotes" data-no-transition>
              Quotes
            </a>
            <a className={styles.btnGhost} href="/quotebuilder/admin" data-no-transition>
              Admin
            </a>
            <button className={styles.btnGhost} onClick={() => setConfirmReset(true)}>
              New consultation
            </button>
            <button
              className={styles.btnGhost}
              onClick={async () => {
                await fetch("/api/studio/auth", { method: "DELETE" }).catch(() => null);
                window.location.assign("/quotebuilder/login");
              }}
            >
              Sign out
            </button>
          </nav>
        )}
      </header>

      {portal && !portal.staff && !portal.editable && <LockBar portal={portal} />}

      {storageIssue && (
        <div className={styles.banner} role="alert">
          Commission records are unavailable on this server: {storageIssue} Proposals can still be composed and
          downloaded, but they cannot be submitted until storage is configured.
        </div>
      )}

      {state.stage === "overture" ? (
        <Overture {...props} hasProgress={state.reached > 0} />
      ) : state.stage === "composed" ? (
        <ComposedStage {...props} />
      ) : (
        <div className={styles.workspace}>
          <nav className={styles.rail} aria-label="Commission stages">
            <ol>
              {STAGES.slice(1).map((s, i) => {
                const idx = i + 1;
                // A step further on opens only once every step before it is complete.
                const reachable = (idx <= state.reached || idx <= stageIdx + 1) && idx <= firstIncomplete;
                const isCurrent = s.id === state.stage;
                return (
                  <li key={s.id}>
                    <button
                      className={`${styles.railItem} ${isCurrent ? styles.railCurrent : ""} ${idx < stageIdx ? styles.railDone : ""}`}
                      onClick={() => go(s.id)}
                      disabled={!reachable}
                      aria-current={isCurrent ? "step" : undefined}
                    >
                      <span className={styles.railFrame}>{s.frame}</span>
                      <span className={styles.railTitle}>{s.title}</span>
                      <span className={styles.railShort}>{s.short}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className={styles.railFilm} aria-hidden="true">
              <span style={{ height: `${(Math.max(stageIdx, 1) / (STAGES.length - 1)) * 100}%` }} />
            </div>
          </nav>

          <main className={styles.stage} ref={stageRef} key={state.stage}>
            {state.stage === "couple" && <CoupleStage {...props} />}
            {state.stage === "planning" && <PlanningStage {...props} />}
            {state.stage === "celebration" && <CelebrationStage {...props} />}
            {state.stage === "crew" && <CrewStage {...props} />}
            {state.stage === "ensemble" && <EnsembleStage {...props} />}
            {state.stage === "delivery" && <DeliveryStage {...props} />}
            {state.stage === "commission" && <ReviewStage {...props} />}
            {state.stage === "proposal" && <ProposalStage {...props} />}
          </main>

          {/* The running estimate appears once the couple starts casting the crew (Frame 05). */}
          {stageIdx >= STAGES.findIndex((s) => s.id === "ensemble") && (
            <Ledger config={config} draft={state.draft} quote={quote} onReview={() => go("commission")} />
          )}
        </div>
      )}

      <dialog
        data-lenis-prevent
        ref={dialogRef}
        className={styles.dialog}
        onClose={() => setConfirmReset(false)}
        aria-labelledby="reset-title"
      >
        <h2 id="reset-title">Begin a new consultation?</h2>
        <p>
          {names ? `${names}'s` : "The current"} commission will be cleared from this screen.
          {state.submitted ? " It has been submitted and remains in the records." : " It has not been submitted."}
        </p>
        <div className={styles.dialogActions}>
          <button className={styles.btnSecondary} onClick={() => setConfirmReset(false)}>
            Keep working
          </button>
          <button
            className={styles.btnPrimary}
            onClick={() => {
              clearStoredConsultation();
              actions.reset();
              setConfirmReset(false);
            }}
          >
            Clear &amp; begin anew
          </button>
        </div>
      </dialog>

      {blocked && stillMissing.length > 0 && blocked.stage === state.stage && (
        <div className={styles.requiredNote} role="alert">
          <strong>Almost there.</strong>{" "}
          {blocked.stage === "commission"
            ? `Before the proposal: ${listMissing(stillMissing)}.`
            : `Before you continue, please add ${listMissing(stillMissing)}.`}
          <button type="button" onClick={() => setBlocked(null)} aria-label="Dismiss">×</button>
        </div>
      )}

      {!portal && <IdleLock onWipe={() => clearStoredConsultation()} />}
    </div>
  );
}
