import { body, json, leadVisible, portalError, requireRole, sameOrigin } from "@/lib/portal/guard";
import { getAccount, updateAccount } from "@/lib/portal/store";
import { hashPassword, passwordProblem } from "@/lib/portal/password";
import { createReset, findReset, markResetUsed } from "@/lib/portal/reset";
import { PORTAL_COOKIE, portalCookieOptions, signPortal } from "@/lib/portal/session";
import { publicOrigin } from "@/lib/site";

/* create — a team member makes a one-time reset link for someone:
     the founder for anyone, sales for the clients they look after.
   use    — the person sets a new password with the link and is signed in. */
export async function POST(request: Request) {
  if (!sameOrigin(request)) return json({ error: "Not allowed." }, 403);
  const b = await body<{ action?: string; accountId?: string; token?: string; password?: string }>(request, 4000);
  try {
    if (b?.action === "create") {
      const me = await requireRole("owner", "sales");
      if (me instanceof Response) return me;
      const target = b.accountId ? await getAccount(b.accountId) : null;
      if (!target) return json({ error: "Account not found." }, 404);
      const allowed = me.role === "owner" ? target.id !== me.id : target.role === "client" && leadVisible(me, target.managerId);
      if (!allowed) return json({ error: me.role === "owner" ? "Use your own sign-in to change your password." : "You can create reset links for your own clients." }, 403);
      if (target.email.endsWith("@no-email.invalid")) {
        return json({ error: "This client has no email address yet — they can't sign in until they sign up with one." }, 409);
      }
      const token = await createReset(target.id, me.name);
      return json({ link: `${publicOrigin(request)}/account/reset?t=${token}`, name: target.name, phone: target.phone, expiresInHours: 48 });
    }
    if (b?.action === "use") {
      const reset = await findReset(String(b.token ?? ""));
      if (!reset) return json({ error: "This reset link has expired or was already used. Ask 24 Frames for a new one." }, 410);
      const problem = passwordProblem(String(b.password ?? ""));
      if (problem) return json({ error: problem }, 422);
      const account = await getAccount(reset.accountId);
      if (!account || !account.active) return json({ error: "This account is no longer active." }, 410);
      const updated = (await updateAccount(account.id, { passwordHash: await hashPassword(String(b.password)), pendingSignup: false })) ?? account;
      await markResetUsed(reset);
      const token = await signPortal(updated.id, updated.role);
      if (!token) return json({ error: "Sign-in is not configured on this server." }, 503);
      const res = json({ ok: true, next: updated.role === "client" ? "/account" : "/desk", email: updated.email });
      res.cookies.set(PORTAL_COOKIE, token, portalCookieOptions(updated.role));
      return res;
    }
    return json({ error: "Unknown request." }, 400);
  } catch (err) {
    return portalError(err);
  }
}
