"use client";

import { useState } from "react";
import base from "../studio/studio.module.css";
import qx from "../studio/quotes/quotes.module.css";

/* Creates a one-time password reset link (48 hours) and offers to copy it
   or send it on WhatsApp — there is no email service to send it for us. */
export default function ResetLinkButton({ accountId, name, phone }: { accountId: string; name: string; phone?: string }) {
  const [busy, setBusy] = useState(false);
  const [link, setLink] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  async function create() {
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/portal/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create", accountId }),
    }).catch(() => null);
    const data = res ? ((await res.json().catch(() => ({}))) as { link?: string; error?: string }) : {};
    setBusy(false);
    if (res?.ok && data.link) setLink(data.link);
    else setMsg(data.error ?? "That didn't go through. Please try again.");
  }

  const digits = (phone ?? "").replace(/\D/g, "");
  const wa = digits.length === 10 ? `91${digits}` : digits;
  const text = link ? `Hi ${name}, here is your secure link to set a new 24 Frames password (it works once, for 48 hours): ${link}` : "";

  if (!link) {
    return (
      <span>
        <button type="button" className={base.btnGhost} disabled={busy} onClick={create}>
          {busy ? "Creating…" : "Password reset link"}
        </button>
        {msg && <span className={qx.error}> {msg}</span>}
      </span>
    );
  }
  return (
    <span style={{ display: "inline-flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center" }}>
      <button
        type="button"
        className={base.btnSecondary}
        onClick={() => navigator.clipboard?.writeText(text).then(() => setMsg("Copied."), () => setMsg(link))}
      >
        Copy reset link
      </button>
      {wa && (
        <a className={base.btnSecondary} href={`https://wa.me/${wa}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">
          Send on WhatsApp
        </a>
      )}
      <span className={qx.fine}>{msg ?? "Works once, for 48 hours."}</span>
    </span>
  );
}
