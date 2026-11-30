"use client";
import { useState, useEffect, useRef } from "react";

const LOGO_SRC = "/cr-logo.png";
const bg = "#F3F2EF"; const cardBg = "#FFFFFF"; const ink = "#1C1917"; const mid = "#6B6560";
const soft = "#A8A29E"; const border = "#E2DFDA"; const sand = "#ECEAE5";
const teal = "#0EA5B7"; const navy = "#1E293B"; const gold = "#D97706";
const serif = "'Instrument Serif', Georgia, serif";

function useInView(t = 0.12) { const r = useRef(null); const [v, s] = useState(false); useEffect(() => { const e = r.current; if (!e) return; const o = new IntersectionObserver(([i]) => { if (i.isIntersecting) { s(true); o.unobserve(e); } }, { threshold: t }); o.observe(e); return () => o.disconnect(); }, [t]); return [r, v]; }
function FadeIn({ children, delay = 0 }) { const [r, v] = useInView(); return (<div ref={r} className="cr-fade" style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(16px)", transition: `opacity 0.6s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.6s cubic-bezier(.22,1,.36,1) ${delay}s` }}>{children}</div>); }

const quickSteps = [
  { title: "Send a quick estimate", desc: "Price the job from your phone and send it. When the customer accepts, that’s the starting line everyone works from." },
  { title: "Write the change order", desc: "Something changes on site. Write it in the job chat: what changed, why, the price, and any days it adds." },
  { title: "Get the customer’s approval", desc: "They approve it on their phone before the work moves on. The approval is time-stamped and stays with the job." },
  { title: "Invoice and get paid", desc: "Send the invoice with every approved change already in the record. Get paid by card or ACH." },
];

const groups = [
  {
    label: "The record",
    title: "Everyone keeps their own record.",
    intro: "This is what sets ConvoRally apart. Every person on a job keeps a copy of what they were part of.",
    points: [
      "Every project gets its own chat channels: one with the homeowner, one with a sub, one for your own notes.",
      "Each person keeps what they shared and what was shared with them. Your sub has proof of what they agreed to. So do you.",
      "Add someone to a chat without them seeing what was said before they joined. What they share with you stays with you.",
      "Photos, files, and messages stay with the job and are searchable from your phone.",
    ],
  },
  {
    label: "Estimating",
    title: "Estimate once, reuse everywhere.",
    intro: "Stop rebuilding the same bathroom estimate from scratch every time.",
    points: [
      "Save your line items and task cards: labor, materials, allowances, the way you actually price work.",
      "Use the same task cards to build different kinds of estimates, from a quick repair to a full remodel.",
      "Save estimate templates for the jobs you do over and over.",
      "Turn an accepted estimate into a smart contract the customer signs.",
    ],
  },
  {
    label: "Running the job",
    title: "Run the job in phases.",
    intro: "Your task cards become the plan. The plan becomes the record.",
    points: [
      "Build the job’s workflow in phases from your task cards.",
      "Track your crew’s hours against each task, so you know where the time actually went.",
      "Manage subs and vendors in the same workflow, each in their own channel.",
      "Everyone gets an acknowledgment when a schedule changes, a task is finished, or work is ready for payment.",
      "Scheduling syncs with your Google Calendar.",
    ],
  },
  {
    label: "Getting paid",
    title: "Bill with a paper trail.",
    intro: "The final invoice should never be a surprise to anyone.",
    points: [
      "Every approved change is already in the record when it’s time to bill.",
      "Get paid by card, ACH, or check.",
      "When someone questions a charge, pull up the approval in under a minute.",
    ],
  },
];

export default function HowItWorksPage() {
  useEffect(() => { const l = document.createElement("link"); l.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap"; l.rel = "stylesheet"; document.head.appendChild(l); }, []);
  const h2 = { fontFamily: serif, fontSize: "clamp(30px, 4.2vw, 44px)", fontWeight: 400, lineHeight: 1.15, letterSpacing: "-0.015em" };

  return (
    <div style={{ background: bg, color: ink, minHeight: "100vh", fontFamily: "'DM Sans', sans-serif", overflowX: "hidden" }}>
      <style>{`
        a:focus-visible{outline:2px solid ${teal};outline-offset:2px}
        .cr-group{display:grid;grid-template-columns:0.9fr 1.1fr;gap:48px}
        @media (max-width:860px){.cr-group{grid-template-columns:1fr;gap:20px}.cr-nav{padding:12px 20px 0!important}.cr-hlinks{order:3;width:100%;gap:26px!important;padding:2px 0 12px}}
        @media (prefers-reduced-motion:reduce){.cr-fade{opacity:1!important;transform:none!important;transition:none!important}}
      `}</style>

      <nav className="cr-nav" style={{ padding: "12px 40px", display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${border}` }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}><img src={LOGO_SRC} alt="ConvoRally" style={{ width: 36, height: 36, objectFit: "contain" }} /><span style={{ fontFamily: serif, fontSize: 21, color: ink }}>ConvoRally</span></a>
        <div className="cr-hlinks" style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <a href="/" style={{ color: ink, textDecoration: "none", fontSize: 15, fontWeight: 600 }}>Home</a>
          <a href="/#pricing" style={{ color: ink, textDecoration: "none", fontSize: 15, fontWeight: 600 }}>Pricing</a>
          <a href="/#how" style={{ color: ink, textDecoration: "none", fontSize: 15, fontWeight: 600 }}>How it works</a>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <a href="/#join" style={{ background: navy, color: "#fff", padding: "9px 20px", borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>Start free</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ padding: "90px 24px 60px", maxWidth: 760, margin: "0 auto" }}>
        <FadeIn>
          <h1 style={{ fontFamily: serif, fontSize: "clamp(40px, 5.6vw, 64px)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.025em", marginBottom: 20 }}>Start simple. Grow into it.</h1>
          <p style={{ fontSize: 19, color: mid, lineHeight: 1.65 }}>Most contractors start with quick estimates and change orders. When you{"’"}re ready, the same system runs the whole job: contracts, phases, subs, vendors, scheduling, and payment.</p>
        </FadeIn>
      </section>

      {/* QUICK FLOW */}
      <section style={{ padding: "70px 24px", background: cardBg }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <FadeIn><p style={{ fontSize: 13, fontWeight: 600, color: teal, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Where most people start</p>
            <h2 style={{ ...h2, marginBottom: 36 }}>The quick tools</h2></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 24 }}>
            {quickSteps.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.05}><div>
                <span style={{ fontFamily: serif, fontSize: 36, lineHeight: 1, color: teal }}>{i + 1}</span>
                <h3 style={{ fontSize: 17, fontWeight: 600, margin: "10px 0 6px" }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: mid, lineHeight: 1.65 }}>{s.desc}</p>
              </div></FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FULL SYSTEM */}
      <section style={{ padding: "90px 24px 30px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <FadeIn><p style={{ fontSize: 13, fontWeight: 600, color: gold, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>When you{"’"}re ready for more</p>
            <h2 style={{ ...h2, marginBottom: 10 }}>The full system</h2>
            <p style={{ fontSize: 17, color: mid, lineHeight: 1.7, maxWidth: 620 }}>Everything below is included in the Full plan. You don{"’"}t have to use all of it. Turn things on as your jobs need them.</p></FadeIn>
        </div>
      </section>

      {groups.map((g, gi) => (
        <section key={g.title} style={{ padding: "50px 24px", background: gi % 2 ? sand : "transparent" }}>
          <div className="cr-group" style={{ maxWidth: 1000, margin: "0 auto" }}>
            <FadeIn><div>
              <p style={{ fontSize: 13, fontWeight: 600, color: mid, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>{g.label}</p>
              <h3 style={{ fontFamily: serif, fontSize: "clamp(26px, 3vw, 34px)", fontWeight: 400, lineHeight: 1.2, marginBottom: 12 }}>{g.title}</h3>
              <p style={{ fontSize: 16, color: mid, lineHeight: 1.65 }}>{g.intro}</p>
            </div></FadeIn>
            <FadeIn delay={0.06}><ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {g.points.map((pt) => (
                <li key={pt} style={{ display: "flex", gap: 12, padding: "12px 0", borderTop: `1px solid ${border}`, fontSize: 15, lineHeight: 1.6 }}>
                  <span aria-hidden="true" style={{ color: teal, fontWeight: 700 }}>{"✓"}</span><span>{pt}</span>
                </li>
              ))}
            </ul></FadeIn>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section style={{ background: navy, color: "#fff", padding: "80px 24px", marginTop: 50 }}>
        <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <h2 style={{ ...h2, marginBottom: 14 }}>It{"’"}s not project management. It{"’"}s proof.</h2>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.72)", lineHeight: 1.7, marginBottom: 30 }}>Start free on two real jobs. No card needed.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="/#join" style={{ background: "#fff", color: navy, padding: "14px 28px", borderRadius: 10, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>Start with 2 free projects</a>
              <a href="/#pricing" style={{ color: "#fff", padding: "14px 28px", borderRadius: 10, fontSize: 15, fontWeight: 500, textDecoration: "none", border: "1.5px solid rgba(255,255,255,0.25)" }}>See pricing</a>
            </div>
          </FadeIn>
        </div>
      </section>

      <footer style={{ padding: "44px 24px", textAlign: "center" }}>
        <p style={{ fontFamily: serif, fontSize: 22, marginBottom: 16 }}>If it{"’"}s not written, it{"’"}s not real.</p>
        <a href="/" style={{ fontSize: 13, color: mid, textDecoration: "none" }}>{"←"} Back to ConvoRally.com</a>
      </footer>
    </div>
  );
}
