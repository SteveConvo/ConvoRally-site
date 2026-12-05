"use client";
// Email capture used on Field notes and the change order form page.
// Each signup is emailed to sales@convorally.com through Formspree, tagged so
// you can tell where it came from.
import { useState } from "react";
import { cardBg, ink, mid, soft, border, navy, red, serif, sans, FORMSPREE_URL } from "../lib/theme";

export default function SignupForm({
  tag,                       // Formspree tag, e.g. "field-notes-subscribe"
  subject,                   // email subject line Steve sees
  askName = false,
  askTrade = false,
  buttonLabel = "Sign up",
  successTitle = "You’re on the list.",
  successText = "",
  download = null,           // { href, label } shown after signing up
  source = "",               // which page or article the signup came from
  dark = false,
}) {
  const [form, setForm] = useState({ name: "", email: "", work: "" });
  const [state, setState] = useState("idle"); // idle | sending | done | failed
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const ready = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());

  const submit = async (e) => {
    e.preventDefault();
    if (!ready || state === "sending") return;
    setState("sending");
    let ok = false;
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: form.email.trim(), name: form.name.trim(), work: form.work, source, _form: tag, _subject: subject }),
      });
      ok = res.ok;
    } catch (err) { ok = false; }
    if (ok && typeof window !== "undefined" && typeof window.gtag === "function") {
      try { window.gtag("event", "generate_lead", { form_name: tag }); } catch (err) {}
    }
    // If there's a download, hand it over even when the signup didn't go through.
    setState(ok || download ? "done" : "failed");
  };

  const text = dark ? "#fff" : ink;
  const sub = dark ? "rgba(255,255,255,0.72)" : mid;
  const input = { padding: "14px 16px", borderRadius: 10, border: `1px solid ${dark ? "rgba(255,255,255,0.25)" : border}`, fontSize: 16, fontFamily: sans, width: "100%", background: dark ? "rgba(255,255,255,0.08)" : cardBg, color: text };
  const label = { fontSize: 14, fontWeight: 600, color: text, display: "block" };

  if (state === "done") {
    return (
      <div role="status" style={{ background: dark ? "rgba(255,255,255,0.08)" : cardBg, border: `1px solid ${dark ? "rgba(255,255,255,0.18)" : border}`, borderRadius: 14, padding: "26px 24px" }}>
        <h3 style={{ fontFamily: serif, fontSize: 26, fontWeight: 400, color: text, marginBottom: 8 }}>{successTitle}</h3>
        {successText ? <p style={{ fontSize: 15, color: sub, lineHeight: 1.6 }}>{successText}</p> : null}
        {download ? (
          <a href={download.href} download style={{ display: "inline-block", marginTop: 18, background: dark ? "#fff" : navy, color: dark ? navy : "#fff", padding: "14px 26px", borderRadius: 10, fontSize: 16, fontWeight: 600, textDecoration: "none" }}>{download.label}</a>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {askName ? (
        <label style={label}>Your name <span style={{ color: dark ? "rgba(255,255,255,0.5)" : soft, fontWeight: 400 }}>(optional)</span>
          <input type="text" autoComplete="name" value={form.name} onChange={update("name")} style={{ ...input, marginTop: 6 }} />
        </label>
      ) : null}
      <label style={label}>Email
        <input type="email" autoComplete="email" inputMode="email" required value={form.email} onChange={update("email")} style={{ ...input, marginTop: 6 }} />
      </label>
      {askTrade ? (
        <label style={label}>What kind of work do you do? <span style={{ color: dark ? "rgba(255,255,255,0.5)" : soft, fontWeight: 400 }}>(optional)</span>
          <select value={form.work} onChange={update("work")} style={{ ...input, marginTop: 6 }}>
            <option value="">Choose one</option>
            <option value="remodeling">Remodeling</option>
            <option value="general-contracting">General contracting</option>
            <option value="repair-handyman">Repair or handyman</option>
            <option value="trade-sub">Trade sub (plumbing, electrical, HVAC, etc.)</option>
            <option value="other">Something else</option>
          </select>
        </label>
      ) : null}
      <button type="submit" disabled={!ready || state === "sending"} style={{ background: ready ? (dark ? "#fff" : navy) : (dark ? "rgba(255,255,255,0.25)" : border), color: dark ? navy : "#fff", border: "none", borderRadius: 10, padding: "15px 0", fontSize: 16, fontWeight: 600, cursor: ready ? "pointer" : "default", fontFamily: sans }}>
        {state === "sending" ? "Sending…" : buttonLabel}
      </button>
      {state === "failed" ? (
        <p role="alert" style={{ fontSize: 14, color: dark ? "#FCA5A5" : red, lineHeight: 1.5 }}>That didn{"’"}t go through. Try again, or email sales@convorally.com and we{"’"}ll add you.</p>
      ) : null}
    </form>
  );
}
