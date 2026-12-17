/* One-time password reset links. There is no email service, so a team
   member creates the link and shares it (WhatsApp, a call). Only the
   SHA-256 of the token is stored; links work once and expire in 48 hours. */

import { createHash, randomBytes } from "node:crypto";
import { getDoc, putDoc } from "./store";

export interface PasswordReset {
  id: string; // sha256(token)
  accountId: string;
  createdBy: string;
  createdAt: string;
  expiresAt: string;
  usedAt: string | null;
}

const TTL_MS = 48 * 60 * 60 * 1000;
const hash = (token: string) => createHash("sha256").update(token).digest("hex");

export async function createReset(accountId: string, by: string): Promise<string> {
  const token = randomBytes(24).toString("base64url");
  const now = Date.now();
  await putDoc<PasswordReset>("reset", {
    id: hash(token),
    accountId,
    createdBy: by,
    createdAt: new Date(now).toISOString(),
    expiresAt: new Date(now + TTL_MS).toISOString(),
    usedAt: null,
  });
  return token;
}

/** The reset a token points to, if it is still usable. */
export async function findReset(token: string): Promise<PasswordReset | null> {
  if (!/^[\w-]{20,64}$/.test(token)) return null;
  const r = await getDoc<PasswordReset>("reset", hash(token));
  if (!r || r.usedAt || Date.parse(r.expiresAt) < Date.now()) return null;
  return r;
}

export async function markResetUsed(r: PasswordReset) {
  await putDoc<PasswordReset>("reset", { ...r, usedAt: new Date().toISOString() });
}
