/* Shared lead handling for the desk: who looks after a new lead, and filing
   quote-builder commissions as desk quotations. */

import { randomBytes } from "node:crypto";
import { deskAllowed } from "./guard";
import { createAccount, findAccountByEmail, getAccount, getQuote, insertQuote, listClients, listStaff, updateAccount, DuplicateEmailError } from "./store";
import { hashPassword } from "./password";
import { notify } from "./notify";
import { coupleNames } from "@/lib/commission/model";
import { getCommission, listCommissions } from "@/lib/studio/server/repository";
import type { CommissionRecord } from "@/lib/commission/types";
import type { PortalAccount, PortalQuote } from "./types";

/** The active salesperson with the fewest leads (founder if nobody else). */
export async function pickManager(): Promise<PortalAccount | null> {
  const staff: PortalAccount[] = [];
  for (const s of await listStaff()) if (s.active && (await deskAllowed(s))) staff.push(s);
  const sales = staff.filter((s) => s.role === "sales");
  const pool = sales.length ? sales : staff;
  if (!pool.length) return null;
  const clients = await listClients();
  const load = (id: string) => clients.filter((c) => c.managerId === id).length;
  return [...pool].sort((a, b) => load(a.id) - load(b.id) || a.createdAt.localeCompare(b.createdAt))[0];
}

const digits = (p: string) => p.replace(/\D/g, "").slice(-10);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** The team member whose name was typed at quote-builder sign-in, if any. */
async function staffNamed(name: string): Promise<PortalAccount | null> {
  const n = name.trim().toLowerCase();
  if (!n || n === "studio") return null;
  const staff = (await listStaff()).filter((s) => s.active);
  return (
    staff.find((s) => s.name.trim().toLowerCase() === n) ??
    staff.find((s) => s.name.trim().toLowerCase().split(/\s+/)[0] === n.split(/\s+/)[0]) ??
    null
  );
}

/** The couple's client record: matched by email, then phone, else created. */
async function clientFor(record: CommissionRecord, manager: PortalAccount | null): Promise<PortalAccount> {
  const c = record.draft.couple;
  const email = c.email.trim().toLowerCase();
  const realEmail = EMAIL.test(email) ? email : "";
  if (realEmail) {
    const found = await findAccountByEmail(realEmail);
    if (found?.role === "client") return found;
  }
  const phone = digits(c.phone);
  if (phone.length >= 6) {
    // The same phone is the same couple — unless the quote carries a different real email.
    const found = (await listClients()).find((a) => digits(a.phone) === phone);
    const placeholder = found?.email.endsWith("@no-email.invalid") ?? false;
    if (found && (!realEmail || placeholder)) return found;
  }
  // No email on the quote (or it belongs to a team member): a placeholder
  // address that can never receive mail or be used to sign in.
  const addr = realEmail && !(await findAccountByEmail(realEmail)) ? realEmail : `quote-${record.reference.toLowerCase()}@no-email.invalid`;
  try {
    const created = await createAccount({
      role: "client",
      name: coupleNames(c, "Unnamed couple"),
      email: addr,
      phone: c.phone,
      location: c.city,
      passwordHash: await hashPassword(randomBytes(24).toString("base64url")),
      createdBy: manager?.id ?? null,
    });
    return (await updateAccount(created.id, { lastLoginAt: null, pendingSignup: !!realEmail, source: "walk_in" })) ?? created;
  } catch (err) {
    if (err instanceof DuplicateEmailError) {
      const found = await findAccountByEmail(addr);
      if (found) return found;
    }
    throw err;
  }
}

/* A quotation submitted in the quote builder, filed on the desk as a
   quotation "With sales". Safe to call again: the desk quotation shares
   the commission's id, so it is only ever filed once. */
export async function fileCommissionOnDesk(record: CommissionRecord): Promise<PortalQuote> {
  const existing = await getQuote(record.id);
  if (existing) return existing;

  const consultant = await staffNamed(record.consultant);
  let client = await clientFor(record, consultant);
  let manager = client.managerId ? await getAccount(client.managerId) : null;
  if (!manager) {
    manager = consultant ?? (await pickManager());
    if (manager) client = (await updateAccount(client.id, { managerId: manager.id })) ?? client;
  }

  const by = consultant?.name ?? record.consultant ?? "Quote builder";
  const role = consultant?.role ?? "sales";
  const at = record.createdAt;
  const q: PortalQuote = {
    id: record.id,
    reference: record.reference,
    clientId: client.id,
    clientName: client.name,
    clientEmail: client.email.endsWith("@no-email.invalid") ? "" : client.email,
    clientPhone: client.phone || record.draft.couple.phone,
    status: "submitted",
    draft: record.draft,
    quote: record.quote,
    configVersion: record.configVersion,
    finalPrice: null,
    salesNote: `Built in the quote builder by ${record.consultant}.`,
    salesOwner: null,
    founderComment: "",
    decidedBy: null,
    decidedAt: null,
    history: [
      { at, by, role, action: "created" },
      { at, by, role, action: "submitted" },
    ],
    createdAt: at,
    updatedAt: at,
    managerId: manager?.id ?? null,
    managerName: manager?.name ?? null,
    attention: null,
    consultations: [],
    revision: 0,
    sharedRevision: 0,
    lastSharedAt: at,
  };
  await insertQuote(q);
  if (manager && manager.id !== consultant?.id) {
    await notify([manager.id], "lead_assigned", `New quotation ${q.reference} for ${q.clientName}, built in the quote builder by ${record.consultant}.`, {
      quoteId: q.id,
      clientId: client.id,
    });
  }
  return q;
}

/* Quote-builder commissions that never reached the desk (everything
   submitted before the two were joined) are filed the next time the team
   opens the desk. Runs at most once a minute per server. */
let lastSync = 0;
let running: Promise<void> | null = null;
export function syncStudioCommissions(knownIds: Set<string>): Promise<void> {
  if (running) return running;
  if (Date.now() - lastSync < 60_000) return Promise.resolve();
  lastSync = Date.now();
  running = (async () => {
    try {
      for (const row of await listCommissions("")) {
        if (knownIds.has(row.id)) continue;
        const record = await getCommission(row.id);
        if (record) await fileCommissionOnDesk(record);
      }
    } catch (err) {
      console.error("[portal] quote builder sync failed", err);
    } finally {
      running = null;
    }
  })();
  return running;
}
