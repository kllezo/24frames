"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import cx from "../studio/cinema.module.css";
import base from "../studio/studio.module.css";
import qx from "../studio/quotes/quotes.module.css";
import px from "./portal.module.css";

type Mode = "login" | "signup" | "setup" | "activate" | "recover";

/* One sign-in surface for the whole portal.
   · clients: sign in or create an account to compose their quotation
   · studio:  sales & founder sign in; the very first visit sets up the
              founder account with the studio PIN */
export default function PortalAuth({
  audience,
  next,
  initialMode,
  storageIssue = null,
  invite = null,
  price = null,
  priceProblem = null,
}: {
  audience: "client" | "staff";
  next: string;
  initialMode: Mode;
  storageIssue?: string | null;
  /** A relationship manager's invite link (clients). */
  invite?: string | null;
  /** A custom price link (clients) — applied at sign-up or sign-in. */
  price?: string | null;
  /** Why a custom price link can't be used here, shown instead of silently falling back to normal rates. */
  priceProblem?: string | null;
}) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [invitedBy, setInvitedBy] = useState<string | null>(null);
  useEffect(() => {
    if (!invite) return;
    fetch(`/api/portal/invite?token=${encodeURIComponent(invite)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { manager?: { name: string } } | null) => setInvitedBy(d?.manager?.name ?? null))
      .catch(() => null);
  }, [invite]);
  const [f, setF] = useState({ name: "", email: "", phone: "", location: "", password: "", pin: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF((v) => ({ ...v, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/portal/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: mode,
          ...f,
          ...(invite && mode === "signup" ? { invite } : {}),
          ...(price && (mode === "signup" || mode === "login") ? { price } : {}),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; next?: string; role?: string };
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      const dest = data.role === "client" ? (audience === "client" ? next : "/account") : "/desk";
      window.location.assign(dest);
    } catch {
      setError("We couldn't reach 24 Frames. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  const copy = {
    client: {
      login: { kicker: "The client lounge", title: <>Your celebration, <em>right where you left it.</em></>, cta: "Sign in" },
      signup: { kicker: "Begin your commission", title: <>Every frame begins <em>with a conversation.</em></>, cta: "Create my account" },
      setup: { kicker: "", title: null, cta: "" },
      activate: { kicker: "", title: null, cta: "" },
      recover: { kicker: "", title: null, cta: "" },
    },
    staff: {
      login: { kicker: "The team desk", title: <>Every quotation, <em>in one place.</em></>, cta: "Enter the desk" },
      signup: { kicker: "", title: null, cta: "" },
      setup: { kicker: "First visit", title: <>Set up the <em>founder account.</em></>, cta: "Create founder account" },
      activate: { kicker: "Authorised by the founder", title: <>Activate your <em>desk access.</em></>, cta: "Activate my access" },
      recover: { kicker: "Founder account", title: <>Reset with the <em>access PIN.</em></>, cta: "Set new password" },
    },
  }[audience][mode];

  return (
    <div className={`${cx.cinema} ${qx.page} ${px.authPage}`}>
      <aside className={px.authArt} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={audience === "client" ? "/images/portfolio/karthik-gayathri/cover-wf.jpg" : "/images/proposal/workflow-photo.jpg"} alt="" />
        {audience === "client" && (
          <figure className={px.authInset}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/stories/sirish-and-harshitha/IMG_6346-wf.jpg" alt="" />
          </figure>
        )}
        <span className={px.authArtCaption}>Photography · Cinema · Legacies</span>
      </aside>

      <form className={`${qx.gate} ${px.authForm}`} onSubmit={submit}>
        <Link href="/" className={px.authLockup} aria-label="Plan your events with 24 Frames — home">
          <span className={px.authPlan} aria-hidden="true">
            <span>Plan your events</span>
            <em>with</em>
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-dark-header.png" alt="" />
        </Link>
        <p className={base.kicker}>{copy.kicker}</p>
        <h1 className={qx.gateTitle}>{copy.title}</h1>
        {priceProblem && (
          <p className={qx.error} role="alert">
            {priceProblem}
          </p>
        )}
        {price && !priceProblem && !invitedBy && (
          <p className={px.invited}>
            A personal invitation from 24 Frames. Sign in — or create your account — to compose your quotation with us.
          </p>
        )}
        {invitedBy && (
          <p className={px.invited}>
            Invited by <b>{invitedBy}</b>, your relationship manager at 24 Frames. Create your account to compose your
            quotation — {invitedBy.split(" ")[0]} will see it the moment you send it.
          </p>
        )}

        {audience === "client" && (
          <div className={`${base.segmented} ${px.authSwitch}`} role="tablist" aria-label="Account">
            <button type="button" role="tab" aria-selected={mode === "login"} className={mode === "login" ? base.segOn : ""} onClick={() => setMode("login")}>
              Sign in
            </button>
            <button type="button" role="tab" aria-selected={mode === "signup"} className={mode === "signup" ? base.segOn : ""} onClick={() => setMode("signup")}>
              Create account
            </button>
          </div>
        )}

        {audience === "staff" && mode !== "setup" && (
          <div className={`${base.segmented} ${px.authSwitch}`} role="tablist" aria-label="Desk access">
            <button type="button" role="tab" aria-selected={mode === "login"} className={mode === "login" ? base.segOn : ""} onClick={() => setMode("login")}>
              Sign in
            </button>
            <button type="button" role="tab" aria-selected={mode === "activate"} className={mode === "activate" ? base.segOn : ""} onClick={() => setMode("activate")}>
              First time here?
            </button>
          </div>
        )}
        {mode === "recover" && (
          <p className={qx.fine}>
            For the founder account: your email, the access PIN and a new password.{" "}
            <button type="button" className={base.btnText} onClick={() => setMode("login")}>Back to sign-in</button>
          </p>
        )}
        {mode === "activate" && (
          <p className={qx.fine}>Use the exact email the founder authorised. Unauthorised emails can&apos;t get in.</p>
        )}

        {storageIssue && <p className={qx.error}>Accounts are unavailable on this server: {storageIssue}</p>}

        {(mode === "signup" || mode === "setup" || mode === "activate") && (
          <label className={cx.lux}>
            <input value={f.name} onChange={set("name")} placeholder=" " maxLength={80} autoComplete="name" required />
            <span>{mode === "setup" ? "Founder's name" : "Your name"}</span>
          </label>
        )}
        <label className={cx.lux}>
          <input type="email" value={f.email} onChange={set("email")} placeholder=" " maxLength={120} autoComplete="email" required />
          <span>Email</span>
        </label>
        {(mode === "signup" || mode === "activate") && (
          <label className={cx.lux}>
            <input type="tel" value={f.phone} onChange={set("phone")} placeholder=" " maxLength={20} autoComplete="tel" required={mode === "signup"} />
            <span>Mobile / WhatsApp</span>
          </label>
        )}
        {mode === "signup" && (
          <label className={cx.lux}>
            <input value={f.location} onChange={set("location")} placeholder=" " maxLength={120} autoComplete="address-level2" required />
            <span>City / location</span>
          </label>
        )}
        <label className={cx.lux}>
          <input
            type="password"
            value={f.password}
            onChange={set("password")}
            placeholder=" "
            maxLength={200}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            required
          />
          <span>{mode === "login" ? "Password" : mode === "recover" ? "New password" : "Choose a password"}</span>
        </label>
        {mode !== "login" && <p className={qx.fine}>At least 8 characters, with letters and a number.</p>}
        {mode === "login" && (
          <details className={px.forgot}>
            <summary>Forgot your password?</summary>
            {audience === "client" ? (
              <p>
                Message us and your relationship manager will send you a secure reset link.{" "}
                <a href="https://wa.me/919160656734?text=Hi%2024%20Frames%2C%20I%20need%20a%20password%20reset%20link%20for%20my%20account." target="_blank" rel="noreferrer">
                  Ask on WhatsApp
                </a>
              </p>
            ) : (
              <p>
                Team members: ask the founder for a reset link — it&apos;s on the Access page of the desk. Founder:{" "}
                <button type="button" className={base.btnText} onClick={() => setMode("recover")}>reset with the access PIN</button>.
              </p>
            )}
          </details>
        )}
        {(mode === "setup" || mode === "recover") && (
          <label className={cx.lux}>
            <input type="password" inputMode="numeric" value={f.pin} onChange={set("pin")} placeholder=" " maxLength={32} autoComplete="off" required />
            <span>Access PIN</span>
          </label>
        )}

        {error && <p className={qx.error} role="alert">{error}</p>}
        <button className={base.btnPrimary} disabled={busy}>
          {busy ? "One moment…" : copy.cta}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M14 6l6 6-6 6" /></svg>
        </button>

        <p className={qx.fine}>
          {audience === "client" ? (
            <>24 Frames team? <a href="/desk/login">Sign in to the desk</a>.</>
          ) : (
            <>Planning your wedding? <a href="/account/login">Client sign-in</a>.</>
          )}
        </p>
      </form>
    </div>
  );
}
