"use client";

import Link from "next/link";
import { useState } from "react";
import cx from "../studio/cinema.module.css";
import base from "../studio/studio.module.css";
import qx from "../studio/quotes/quotes.module.css";
import px from "./portal.module.css";

/* Opened from a one-time reset link a 24 Frames team member shared. */
export default function ResetPassword({ token }: { token: string }) {
  const [password, setPassword] = useState("");
  const [again, setAgain] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(token ? null : "This reset link is incomplete. Ask 24 Frames for a new one.");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== again) return setError("The two passwords don't match.");
    setBusy(true);
    setError(null);
    const res = await fetch("/api/portal/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "use", token, password }),
    }).catch(() => null);
    const data = res ? ((await res.json().catch(() => ({}))) as { next?: string; error?: string }) : {};
    if (res?.ok && data.next) {
      window.location.assign(data.next);
      return;
    }
    setBusy(false);
    setError(data.error ?? "That didn't go through. Please try again.");
  }

  return (
    <div className={`${cx.cinema} ${qx.page} ${px.authPage}`}>
      <aside className={px.authArt} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/portfolio/karthik-gayathri/cover-wf.jpg" alt="" />
        <span className={px.authArtCaption}>Photography · Cinema · Legacies</span>
      </aside>
      <form className={`${qx.gate} ${px.authForm}`} onSubmit={submit}>
        <Link href="/" className={px.authLockup} aria-label="24 Frames — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-dark-header.png" alt="" />
        </Link>
        <p className={base.kicker}>Your account</p>
        <h1 className={qx.gateTitle}>Set a new password</h1>
        <label className={cx.lux}>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder=" " maxLength={200} autoComplete="new-password" required disabled={!token} />
          <span>New password</span>
        </label>
        <label className={cx.lux}>
          <input type="password" value={again} onChange={(e) => setAgain(e.target.value)} placeholder=" " maxLength={200} autoComplete="new-password" required disabled={!token} />
          <span>Type it again</span>
        </label>
        <p className={qx.fine}>At least 8 characters, with letters and a number.</p>
        {error && <p className={qx.error} role="alert">{error}</p>}
        <button className={base.btnPrimary} disabled={busy || !token}>
          {busy ? "One moment…" : "Save and sign in"}
        </button>
        <p className={qx.fine}>
          <a href="/account/login">Back to sign-in</a>
        </p>
      </form>
    </div>
  );
}
