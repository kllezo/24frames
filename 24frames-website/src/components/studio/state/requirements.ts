/* What each step of the quotation needs before the couple can move on.
   One list per step, used by every way forward — the Continue buttons,
   the step rail and the running total — so nothing can be skipped. */

import type { CommissionDraft, CommissionQuote, StudioConfig } from "@/lib/commission/types";
import { eventDisplayName } from "@/lib/commission/model";
import { isPastDate } from "@/lib/commission/format";
import { PHONE_RE, validateDraftForSubmit } from "@/lib/commission/validation";
import { STAGES, type StageId } from "./store";

export interface MissingItem {
  /** Plain words for the notice, e.g. "a phone number". */
  label: string;
  /** Id of the field to bring into view, when there is one. */
  focus?: string;
}

export function stageMissing(stage: StageId, draft: CommissionDraft, quote: CommissionQuote, config: StudioConfig): MissingItem[] {
  const missing: MissingItem[] = [];
  const c = draft.couple;
  switch (stage) {
    case "couple": {
      if (!c.brideName.trim() && !c.groomName.trim()) missing.push({ label: "the couple's name", focus: "bride-name" });
      if (!c.phone.trim()) missing.push({ label: "a phone number", focus: "couple-phone" });
      else if (!PHONE_RE.test(c.phone.trim())) missing.push({ label: "a valid phone number", focus: "couple-phone" });
      if (isPastDate(c.weddingDate)) missing.push({ label: "a wedding date that hasn't passed", focus: "couple-approx-date" });
      else if (!c.weddingDate && !c.approximateDate.trim()) missing.push({ label: "the wedding date (exact or approximate)", focus: "couple-approx-date" });
      break;
    }
    case "celebration": {
      if (draft.events.length === 0) {
        missing.push({ label: "at least one occasion" });
        break;
      }
      const past = draft.events.filter((e) => isPastDate(e.date));
      if (past.length) missing.push({ label: `a new date for ${eventDisplayName(past[0], config)} (it has passed)` });
      // With an exact wedding date, every occasion needs its own date too.
      if (c.weddingDate) {
        const undated = draft.events.filter((e) => !e.date);
        if (undated.length) missing.push({ label: `a date for ${eventDisplayName(undated[0], config)}${undated.length > 1 ? ` and ${undated.length - 1} more` : ""}` });
      }
      break;
    }
    case "ensemble": {
      // Every occasion needs its crew before the delivery step.
      const uncast = occasionsWithoutCrew(draft, quote);
      if (uncast.length) {
        const names = uncast.map((e) => eventDisplayName(e, config));
        const list = names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
        missing.push({ label: `a crew for ${list}` });
      }
      break;
    }
    case "delivery":
      if (!draft.deliveryTierId) missing.push({ label: "a delivery timeline" });
      break;
    case "commission": {
      const issues = validateDraftForSubmit(draft, config);
      issues.slice(0, 3).forEach((i) => missing.push({ label: i.message.replace(/\.$/, "").toLowerCase() }));
      break;
    }
    default:
      break;
  }
  return missing;
}

/** Occasions that have no professional chosen yet, in order. */
export function occasionsWithoutCrew(draft: CommissionDraft, quote: CommissionQuote) {
  const cast = new Set(quote.lines.map((l) => l.eventId));
  return draft.events.filter((e) => !cast.has(e.id));
}

/** Index (in STAGES) of the first step that still needs something, or Infinity when all are complete. */
export function firstIncompleteStage(draft: CommissionDraft, quote: CommissionQuote, config: StudioConfig): number {
  for (let i = 1; i < STAGES.length; i++) {
    if (stageMissing(STAGES[i].id, draft, quote, config).length) return i;
  }
  return Infinity;
}

/** "a, b and c" */
export function listMissing(items: MissingItem[]): string {
  const labels = items.map((i) => i.label);
  if (labels.length <= 1) return labels.join("");
  return `${labels.slice(0, -1).join(", ")} and ${labels[labels.length - 1]}`;
}
