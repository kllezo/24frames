import type { CoupleShoot, Deliverable } from "@/lib/commission/deliverables";
import type { CommissionDraft, CommissionQuote, CommissionRecord, StudioConfig } from "@/lib/commission/types";
import type { StageId, StudioActions } from "../state/store";
import type { ManagerCard } from "@/lib/portal/types";

export interface StageProps {
  config: StudioConfig;
  draft: CommissionDraft;
  quote: CommissionQuote;
  actions: StudioActions;
  go: (stage: StageId) => void;
  consultant: string;
  submitted: CommissionRecord | null;
  onConfigRefresh: (config: StudioConfig) => void;
  portal?: PortalInfo;
}

/** The online client portal: this quotation lives in the client's account. */
export interface PortalInfo {
  quoteId: string;
  reference: string;
  status: string;
  editable: boolean;
  clientName: string;
  initialDraft: CommissionDraft | null;
  /** Their relationship manager, once assigned. */
  manager: ManagerCard | null;
  /** Saved changes the team hasn't been told about yet. */
  unshared: boolean;
  /** Deliverables the sales team tailored for this couple (null = the standard list). */
  deliverables?: Deliverable[] | null;
  /** The couple shoot the team tailored for this couple (null = the standard offer). */
  coupleShoot?: CoupleShoot | null;
  /** A team member editing the selections from the desk (no client autosave). */
  staff?: boolean;
}
