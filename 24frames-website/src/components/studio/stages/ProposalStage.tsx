"use client";

import { useMemo, useState } from "react";
import st from "../stages.module.css";
import styles from "../proposal.module.css";
import base from "../studio.module.css";
import { StageFooter, StageHeader } from "./StageChrome";
import ProposalPreview, { downloadBlob, useProposalPdf } from "../ProposalPreview";
import { validateDraftForSubmit } from "@/lib/commission/validation";
import { buildWhatsAppMessage } from "@/lib/commission/message";
import { formatINR } from "@/lib/commission/format";
import { coupleNames } from "@/lib/commission/model";
import type { CommissionRecord, StudioConfig } from "@/lib/commission/types";
import type { StageProps } from "./types";

export default function ProposalStage(props: StageProps) {
  if (props.portal) return <ClientProposal {...props} />;
  return <StudioProposal {...props} />;
}

/* Online client: send the composed quotation to the studio for pricing. */
function ClientProposal({ config, draft, quote, go, consultant, portal }: StageProps) {
  const issues = validateDraftForSubmit(draft, config);
  const messages = Array.from(new Set(issues.map((i) => i.message)));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const issuedAt = useMemo(() => new Date().toISOString(), []);
  const { state, render } = useProposalPdf({ draft, quote, config, reference: portal!.reference, issuedAt, consultant, deliverables: portal!.deliverables ?? null, coupleShoot: portal!.coupleShoot ?? null });
  const alreadySent = portal!.status !== "draft";

  async function send() {
    setBusy(true);
    setError(null);
    if (portal!.staff) {
      // The desk's copy of the quotation is updated in place — no duplicate is created.
      try {
        const res = await fetch(`/api/portal/quotes/${portal!.quoteId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "revise", draft }),
        });
        const data = (await res.json().catch(() => ({}))) as { error?: string; issues?: { message: string }[] };
        if (res.ok) {
          try {
            sessionStorage.removeItem(`tf-desk-quote-${portal!.quoteId}`);
          } catch {
            /* storage unavailable */
          }
          window.location.assign(`/desk?q=${portal!.quoteId}&revised=1`);
          return;
        }
        if (res.status === 401) {
          window.location.assign("/desk/login");
          return;
        }
        setError([data.error ?? `Could not save (${res.status}).`, ...(data.issues?.map((i) => i.message) ?? [])].join(" "));
      } catch {
        setError("The server could not be reached. Nothing was changed — please try again.");
      } finally {
        setBusy(false);
      }
      return;
    }
    try {
      const res = await fetch(`/api/portal/quotes/${portal!.quoteId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: alreadySent ? "save" : "submit", draft }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; issues?: { message: string }[] };
      if (res.ok && alreadySent) {
        // Already with the studio: tell the relationship manager about the changes.
        await fetch(`/api/portal/quotes/${portal!.quoteId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "share_update", note: "", via: "studio" }),
        }).catch(() => null);
        window.location.assign(`/account/submitted?ref=${encodeURIComponent(portal!.reference)}&changes=1`);
        return;
      }
      if (res.ok) {
        window.location.assign(`/account/submitted?ref=${encodeURIComponent(portal!.reference)}`);
        return;
      }
      if (res.status === 401) {
        window.location.assign(`/account/login?next=/account/quote/${portal!.quoteId}`);
        return;
      }
      setError([data.error ?? `Could not send (${res.status}).`, ...(data.issues?.map((i) => i.message) ?? [])].join(" "));
    } catch {
      setError("We couldn't reach 24 Frames. Your selections are saved — please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={st.stageInner}>
      <StageHeader
        frame="08"
        kicker="Frame 08 · Your quotation"
        title={<>Your quotation, composed <em>for {coupleNames(draft.couple, "you")}.</em></>}
        lead="Preview it exactly as it will be shared. Send it to 24 Frames — our team will review your selections, confirm the details with you and share your final quotation here."
      />
      <div className={styles.proposalGrid}>
        <ProposalPreview state={state} onRetry={render} draftLabel={`ESTIMATE · ${portal!.reference}`} />
        <aside className={styles.submitPanel}>
          <p className={base.kicker}>Estimated investment</p>
          <p className={styles.submitTotal}>{formatINR(quote.grandTotal)}</p>
          <p className={st.muted}>24 Frames confirms your final price after reviewing your selections.</p>
          {messages.length > 0 ? (
            <div className={st.checklist} role="status">
              <p><b>To send, please complete:</b></p>
              <ul>{messages.map((m) => <li key={m}>{m}</li>)}</ul>
            </div>
          ) : null}
          {portal!.staff ? (
            <>
              <button className={`${base.btnPrimaryLg} ${styles.submitBtn}`} onClick={send} disabled={busy || messages.length > 0}>
                {busy ? "Saving…" : "Save to the desk quotation"}
              </button>
              <p className={st.muted}>
                Updates {portal!.reference} in place. If the estimate changes, the quotation returns to sales to be priced and sent again.
              </p>
            </>
          ) : portal!.editable ? (
            <button className={`${base.btnPrimaryLg} ${styles.submitBtn}`} onClick={send} disabled={busy || messages.length > 0}>
              {busy ? "Sending…" : alreadySent ? `Send my changes to ${portal!.manager?.name.split(" ")[0] ?? "24 Frames"}` : "Send to 24 Frames"}
            </button>
          ) : (
            <p className={st.muted}>We are finalising this quotation. You can edit it again once it is shared with you.</p>
          )}
          {error && <p className={base.error} role="alert">{error}</p>}
          <button
            className={base.btnSecondary}
            disabled={state.status !== "ready"}
            onClick={() => state.status === "ready" && downloadBlob(state.blob, state.filename)}
          >
            Download estimate PDF
          </button>
          <p className={styles.fine}>Your quotation is saved to your account — you can return and change it any time.</p>
        </aside>
      </div>
      <StageFooter onBack={() => go("commission")} backLabel="Back to the summary" />
    </div>
  );
}

function StudioProposal({ config, draft, quote, actions, go, consultant, onConfigRefresh }: StageProps) {
  const issues = validateDraftForSubmit(draft, config);
  const messages = Array.from(new Set(issues.map((i) => i.message)));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const issuedAt = useMemo(() => new Date().toISOString(), []);
  const { state, render } = useProposalPdf({ draft, quote, config, reference: null, issuedAt, consultant });
  const message = buildWhatsAppMessage(draft, quote, config, null);

  async function submit() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/studio/commissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ draft, expectedGrandTotal: quote.grandTotal, configVersion: config.version }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        record?: CommissionRecord;
        error?: string;
        code?: string;
        config?: StudioConfig;
        issues?: { message: string }[];
      };
      if (res.status === 201 && data.record) {
        actions.submitted(data.record);
        return;
      }
      if (res.status === 409 && data.code === "pricing_changed" && data.config) {
        onConfigRefresh(data.config);
      }
      if (res.status === 401) {
        setError("Your session has expired. Sign in again — this commission is kept on this screen.");
      } else {
        setError(
          [data.error ?? `Submission failed (${res.status}).`, ...(data.issues?.map((i) => i.message) ?? [])].join(" "),
        );
      }
    } catch {
      setError("The server could not be reached. Nothing was submitted — please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={st.stageInner}>
      <StageHeader
        frame="08"
        kicker="Frame 08 · The Proposal"
        title={<>A proposal, composed <em>for {coupleNames(draft.couple, "you")}.</em></>}
        lead="Preview the proposal exactly as it will be shared. Submitting records the commission and issues its reference."
      />

      <div className={styles.proposalGrid}>
        <ProposalPreview state={state} onRetry={render} draftLabel="DRAFT PREVIEW · REFERENCE ISSUED ON SUBMISSION" />

        <aside className={styles.submitPanel}>
          <p className={base.kicker}>Estimated commission</p>
          <p className={styles.submitTotal}>{formatINR(quote.grandTotal)}</p>
          <p className={st.muted}>
            {quote.postProduction.tierLabel ? `${quote.postProduction.priorityName} · ${quote.postProduction.tierLabel}` : "No delivery timeline chosen"}
          </p>

          {messages.length > 0 ? (
            <div className={st.checklist} role="status">
              <p><b>To submit, please complete:</b></p>
              <ul>{messages.map((m) => <li key={m}>{m}</li>)}</ul>
            </div>
          ) : null}

          <button className={`${base.btnPrimaryLg} ${styles.submitBtn}`} onClick={submit} disabled={busy || messages.length > 0}>
            {busy ? "Recording your commission…" : "Submit my commission"}
          </button>
          {error && <p className={base.error} role="alert">{error}</p>}

          <button
            className={base.btnSecondary}
            disabled={state.status !== "ready"}
            onClick={() => state.status === "ready" && downloadBlob(state.blob, state.filename)}
          >
            Download draft PDF
          </button>

          <details className={styles.messagePreview}>
            <summary>WhatsApp message preview</summary>
            <pre>{message}</pre>
          </details>
          <p className={styles.fine}>
            Submitting stores this commission in the records. The PDF and WhatsApp message are prepared next —
            nothing is sent automatically.
          </p>
        </aside>
      </div>

      <StageFooter onBack={() => go("commission")} backLabel="Back to the commission" />
    </div>
  );
}
