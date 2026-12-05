"use client";
import { useState, useEffect, useRef } from "react";

const LOGO_SRC = "/cr-logo.png";
const bg = "#F3F2EF"; const cardBg = "#FFFFFF"; const ink = "#1C1917"; const mid = "#6B6560";
const soft = "#A8A29E"; const border = "#E2DFDA"; const sand = "#ECEAE5";
const red = "#D93025"; const teal = "#0EA5B7"; const gold = "#D97706"; const navy = "#1E293B"; const green = "#15803D";
const serif = "'Instrument Serif', Georgia, serif";

function useInView(t = 0.12) { const r = useRef(null); const [v, s] = useState(false); useEffect(() => { const e = r.current; if (!e) return; const o = new IntersectionObserver(([i]) => { if (i.isIntersecting) { s(true); o.unobserve(e); } }, { threshold: t }); o.observe(e); return () => o.disconnect(); }, [t]); return [r, v]; }
function FadeIn({ children, delay = 0 }) { const [r, v] = useInView(); return (<div ref={r} className="cr-fade" style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(16px)", transition: `opacity 0.6s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.6s cubic-bezier(.22,1,.36,1) ${delay}s` }}>{children}</div>); }

const pains = [
  { title: "“While you’re here…”", desc: "The homeowner asks for one more thing during the walkthrough. You say yes in the driveway. Nobody writes it down." },
  { title: "Hidden damage after demo", desc: "You pull the old railing and the post bases are rotted. The fix is real work, and it was never in the estimate." },
  { title: "Code and inspection surprises", desc: "The inspector wants a footing nobody planned for. Now there’s an engineer, a drawing, and weeks of waiting." },
  { title: "Allowances that don’t cover it", desc: "The HVAC allowance assumed tying into the existing system. Then the new room turns out to be mostly glass." },
  { title: "Material that runs short", desc: "Matching old siding takes more than you figured. Every extra supply-house trip is time and money." },
  { title: "Favors you never bill", desc: "Picking up the tile they bought. Managing the sub they hired directly. Small things that quietly eat a day." },
  { title: "“Don’t worry about it”", desc: "The customer tells your sub to skip the gas line for now. Two months later: “Why isn’t that done?”" },
  { title: "The final invoice", desc: "The total is over the estimate and nobody remembers how it got there. You eat the cost or you fight about it." },
];

const findPains = [
  { title: "“Was that a text, an email, or a call?”", desc: "You know the customer approved it. You just can’t remember where, and you’re scrolling three apps to find it." },
  { title: "Buried in somebody’s phone", desc: "The photo of the rotted framing, the spec sheet, the engineer’s drawing. It exists somewhere, just not where you are." },
  { title: "The customer’s waiting on the line", desc: "They’re standing in the store asking for the cabinet dimensions, and you’re digging instead of answering." },
];

const steps = [
  { title: "Send a quick estimate", desc: "Price the job from your phone. When the customer accepts, that’s the starting line everyone works from." },
  { title: "Something changes", desc: "Write the change order right in the job chat: what changed, why, the price, and any days it adds." },
  { title: "The customer approves it", desc: "They see it on their phone and approve it before the work moves on. No more yes-in-the-driveway." },
  { title: "It’s locked in the record", desc: "Every approval is time-stamped and stays with the job. Nobody has to remember it." },
  { title: "Bill with a paper trail", desc: "When it’s time to invoice, every approved change is already in the record. The final number has a reason behind every dollar." },
];

const stories = [
  { title: "Both spouses remembered it differently.", what: "On a sunroom and kitchen remodel, the homeowners disagreed with each other, and with us, about what had been approved.", how: "Steve copied every documented conversation from the job into one document and sent it to both of them.", outcome: "The argument ended. Nobody had to win it from memory." },
  { title: "A faucet change that never reached the contractor.", what: "The designer and homeowner switched the kitchen faucet by email. The countertop had already been drilled for the original.", how: "The job record showed the original selection was still the approved spec.", outcome: "No new countertop. No backsplash rework." },
  { title: "Wrong cut, quick proof, fast fix.", what: "The countertop installers cut the cooktop opening to the wrong size and were ready to install it.", how: "The original specs came up in seconds, showing exactly what had been communicated.", outcome: "They recut it to the right size. No new top, no delay." },
  { title: "The right dimensions, right when she needed them.", what: "A homeowner was at the hardware store picking out cabinet handles and needed exact cabinet sizes.", how: "The dimensions were already saved in the job record. She pulled them up on her phone.", outcome: "No trip back home. No phone call. No guessing." },
];

const powers = [
  { title: "Everyone keeps their own record", desc: "Every person on the job keeps a copy of what they were part of: what they shared and what was shared with them. Your sub has proof of what they agreed to. So do you." },
  { title: "Bring people in without opening the whole file", desc: "Add a sub, vendor, or designer to a chat without them seeing what was said before they joined. What they share with you stays with you." },
  { title: "Estimate once, reuse everywhere", desc: "Build line items and task cards once. Turn them into estimates, templates, and contracts without starting from scratch on every job." },
  { title: "Run the job in phases", desc: "Your task cards become the phases of the job. Track crew hours by task, manage subs and vendors, and get notified when a schedule changes or work is ready for payment." },
];

const plans = [
  { name: "Free", price: "$0", per: "", who: "Try it on real jobs", items: ["2 active projects", "Quick estimates", "Quick invoices", "Job chat", "No card needed"] },
  { name: "Quick", price: "$49", per: "/month", who: "Repair, handyman, and smaller remodelers", items: ["Unlimited projects", "Quick estimates and quick invoices", "Quick change orders with customer approval (rolling out now)", "Job chat with photos and files", "Get paid by card or ACH"] },
  { name: "Full", price: "$149", per: "/month", who: "Remodelers and GCs running subs and vendors", items: ["Everything in Quick", "Change orders inside the full workflow", "Smart contracts", "Workflows and phases built from task cards", "Sub and vendor management, crew hours by task", "Estimate templates and forms", "Scheduling synced with Google Calendar", "Invoicing by card, ACH, or check"] },
];

const navTabs = [{ label: "The problem", href: "#problem" }, { label: "How it works", href: "#how" }, { label: "Features", href: "/how-it-works" }, { label: "Field notes", href: "/insights" }, { label: "Pricing", href: "#pricing" }];
const mobileTabs = [{ label: "Pricing", href: "#pricing" }, { label: "How it works", href: "#how" }, { label: "Features", href: "/how-it-works" }, { label: "Field notes", href: "/insights" }];

const trades = [
  { title: "Remodelers", desc: "Kitchens, baths, additions, sunrooms: the jobs where one change leads to three more." },
  { title: "General contractors", desc: "Keep homeowners, designers, engineers, and subs working from the same approved scope." },
  { title: "Repair and handyman businesses", desc: "Lots of small jobs, lots of “while you’re here.” Get the yes in writing in a minute." },
  { title: "Trade subs", desc: "Plumbing, electrical, HVAC, roofing, siding. Document the extra before you’re told to just do it." },
];

export default function ConvoRallyHome() {
  const [scrollY, setScrollY] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", business: "", work: "", plan: "", today: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  useEffect(() => { const l = document.createElement("link"); l.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap"; l.rel = "stylesheet"; document.head.appendChild(l); const f = () => setScrollY(window.scrollY); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const ready = form.name.trim() && form.email.includes("@");
  const submit = async () => {
    if (!ready || sending) return;
    setSending(true);
    try { await fetch("https://formspree.io/f/xeeplzoa", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...form, _form: "founding-25", _subject: "Founding 25 signup" }) }); } catch (e) {}
    setSent(true); setSending(false);
  };
  const input = { padding: "14px 16px", borderRadius: 10, border: `1px solid ${border}`, fontSize: 15, fontFamily: "'DM Sans', sans-serif", width: "100%", background: cardBg, color: ink };
  const h2 = { fontFamily: serif, fontSize: "clamp(30px, 4.2vw, 44px)", fontWeight: 400, lineHeight: 1.15, letterSpacing: "-0.015em" };

  return (
    <div style={{ background: bg, color: ink, minHeight: "100vh", fontFamily: "'DM Sans', sans-serif", overflowX: "hidden" }}>
      <style>{`
        html{scroll-behavior:smooth}
        a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid ${teal};outline-offset:2px}
        .cr-navlinks{display:flex;gap:28px;align-items:center}
        .cr-mtabs{display:none}
        .cr-hero{display:grid;grid-template-columns:1.15fr 0.85fr;gap:56px;align-items:center}
        @media (max-width:860px){.cr-hero{grid-template-columns:1fr;gap:40px}.cr-navlinks a.cr-hide{display:none}.cr-nav{padding:12px 20px 0!important;background:rgba(243,242,239,0.97)!important;border-bottom:1px solid ${border}!important}.cr-mtabs{display:flex;width:100%;gap:26px;overflow-x:auto;margin-top:8px;-webkit-overflow-scrolling:touch;scrollbar-width:none}.cr-mtabs::-webkit-scrollbar{display:none}.cr-mtabs a{padding:10px 0 12px;white-space:nowrap}}
        @media (prefers-reduced-motion:reduce){.cr-fade{opacity:1!important;transform:none!important;transition:none!important}html{scroll-behavior:auto}}
      `}</style>

      {/* NAV */}
      <nav className="cr-nav" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "12px 40px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", background: scrollY > 50 ? "rgba(243,242,239,0.95)" : "transparent", backdropFilter: scrollY > 50 ? "blur(20px)" : "none", borderBottom: scrollY > 50 ? `1px solid ${border}` : "1px solid transparent", transition: "all 0.3s" }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}><img src={LOGO_SRC} alt="ConvoRally" style={{ width: 36, height: 36, objectFit: "contain" }} /><span style={{ fontFamily: serif, fontSize: 21, color: ink }}>ConvoRally</span></a>
        <div className="cr-navlinks">
          {navTabs.map((t) => (<a key={t.label} className="cr-hide" href={t.href} style={{ color: mid, textDecoration: "none", fontSize: 14, fontWeight: 500 }}>{t.label}</a>))}
          <a href="#join" style={{ background: navy, color: "#fff", padding: "9px 20px", borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap" }}>Start free</a>
        </div>
        <div className="cr-mtabs">
          {mobileTabs.map((t) => (<a key={t.label} href={t.href} style={{ color: ink, textDecoration: "none", fontSize: 15, fontWeight: 600 }}>{t.label}</a>))}
        </div>
      </nav>

      {/* HERO */}
      <section style={{ padding: "150px 24px 90px", maxWidth: 1080, margin: "0 auto" }}>
        <div className="cr-hero">
          <div>
            <FadeIn><p style={{ fontSize: 15, color: mid, marginBottom: 18 }}>Change orders for remodelers, contractors, and the trades</p></FadeIn>
            <FadeIn delay={0.06}><h1 style={{ fontFamily: serif, fontSize: "clamp(44px, 6.4vw, 78px)", fontWeight: 400, lineHeight: 1.02, letterSpacing: "-0.03em", marginBottom: 26 }}>If it{"’"}s not written, it{"’"}s not real.</h1></FadeIn>
            <FadeIn delay={0.12}><p style={{ fontSize: 19, color: mid, maxWidth: 540, lineHeight: 1.65, marginBottom: 34 }}>Every change on the job gets written down, priced, and approved by your customer before the work moves on. So the final invoice matches what everyone agreed to.</p></FadeIn>
            <FadeIn delay={0.18}>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 18 }}>
                <a href="#join" style={{ background: navy, color: "#fff", padding: "15px 32px", borderRadius: 10, fontSize: 16, fontWeight: 600, textDecoration: "none", boxShadow: "0 4px 20px rgba(30,41,59,0.15)" }}>Start with 2 free projects</a>
                <a href="#how" style={{ color: ink, padding: "15px 28px", borderRadius: 10, fontSize: 16, fontWeight: 500, textDecoration: "none", border: `1.5px solid ${border}` }}>See how a change order works</a>
              </div>
              <p style={{ fontSize: 14, color: soft }}>Built by a licensed contractor, in the field since 1998.</p>
            </FadeIn>
          </div>

          <FadeIn delay={0.24}>
            <div aria-label="Example change order" style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, boxShadow: "0 18px 50px rgba(30,41,59,0.10)", overflow: "hidden", transform: "rotate(-1.2deg)" }}>
              <div style={{ background: navy, color: "#fff", padding: "14px 22px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontFamily: serif, fontSize: 20 }}>Change order #3</span>
                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Example</span>
              </div>
              <div style={{ padding: "20px 22px 22px" }}>
                <p style={{ fontSize: 16, fontWeight: 600, marginBottom: 6 }}>Rebuild rotted front porch post bases</p>
                <p style={{ fontSize: 14, color: mid, lineHeight: 1.55, marginBottom: 18 }}>Found when the old railing came off. Not visible at the estimate walkthrough. Photos attached.</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
                  <div style={{ background: bg, borderRadius: 10, padding: "10px 14px" }}><p style={{ fontSize: 12, color: soft }}>Price</p><p style={{ fontSize: 20, fontWeight: 600 }}>+$1,850</p></div>
                  <div style={{ background: bg, borderRadius: 10, padding: "10px 14px" }}><p style={{ fontSize: 12, color: soft }}>Schedule</p><p style={{ fontSize: 20, fontWeight: 600 }}>+2 days</p></div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, borderTop: `1px solid ${border}`, paddingTop: 14 }}>
                  <span aria-hidden="true" style={{ width: 26, height: 26, borderRadius: "50%", background: green, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700 }}>{"✓"}</span>
                  <p style={{ fontSize: 14, color: ink }}><strong style={{ fontWeight: 600 }}>Approved by homeowner</strong><span style={{ color: mid }}> before work started</span></p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section id="problem" style={{ padding: "90px 24px", background: cardBg, scrollMarginTop: 110 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <FadeIn><div style={{ maxWidth: 640, marginBottom: 48 }}>
            <h2 style={h2}>Jobs don{"’"}t go sideways all at once.</h2>
            <p style={{ fontSize: 17, color: mid, lineHeight: 1.7, marginTop: 16 }}>They go sideways one small change at a time. Each one is fair. Most get approved standing in the driveway. Then the final bill shows up and nobody remembers how it got there.</p>
          </div></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
            {pains.map((p, i) => (
              <FadeIn key={p.title} delay={(i % 4) * 0.05}><div style={{ background: bg, borderTop: `3px solid ${i === pains.length - 1 ? red : navy}`, borderRadius: "0 0 12px 12px", padding: "22px 20px", height: "100%" }}>
                <h3 style={{ fontFamily: serif, fontSize: 21, fontWeight: 400, lineHeight: 1.25, marginBottom: 8, color: i === pains.length - 1 ? red : ink }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: mid, lineHeight: 1.6 }}>{p.desc}</p>
              </div></FadeIn>
            ))}
          </div>
          <FadeIn><p style={{ fontFamily: serif, fontSize: "clamp(22px, 2.6vw, 28px)", lineHeight: 1.35, maxWidth: 680, marginTop: 52 }}>That isn{"’"}t a bad customer or a bad contractor. It{"’"}s a missing record. Nobody remembers a whole summer of small decisions.</p></FadeIn>
        </div>
      </section>

      {/* WHAT IT COSTS */}
      <section style={{ padding: "80px 24px", background: navy, color: "#fff" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <FadeIn><h2 style={{ ...h2, maxWidth: 620, marginBottom: 40 }}>When a change isn{"’"}t written down, somebody pays for it.</h2></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 32 }}>
            {[
              { t: "You eat it", d: "Hours of real work and material, given away because you can’t prove it was approved." },
              { t: "You fight about it", d: "You bill it anyway and a good relationship turns into an argument over who said what." },
              { t: "You wait for it", d: "The last check gets held while everyone argues about the punch list and the extras." },
            ].map((x) => (
              <FadeIn key={x.t}><div style={{ borderLeft: `2px solid ${gold}`, paddingLeft: 20 }}>
                <h3 style={{ fontFamily: serif, fontSize: 24, fontWeight: 400, marginBottom: 8 }}>{x.t}</h3>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.72)", lineHeight: 1.65 }}>{x.d}</p>
              </div></FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FINDING IT */}
      <section style={{ padding: "90px 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <FadeIn><div style={{ maxWidth: 640, marginBottom: 40 }}>
            <h2 style={h2}>And when you need to prove it, you can{"’"}t find it.</h2>
          </div></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {findPains.map((p, i) => (
              <FadeIn key={p.title} delay={i * 0.05}><div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 12, padding: "22px 20px", height: "100%" }}>
                <h3 style={{ fontFamily: serif, fontSize: 21, fontWeight: 400, lineHeight: 1.25, marginBottom: 8 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: mid, lineHeight: 1.6 }}>{p.desc}</p>
              </div></FadeIn>
            ))}
          </div>
          <FadeIn><p style={{ fontSize: 18, lineHeight: 1.6, maxWidth: 680, marginTop: 36 }}><strong style={{ fontWeight: 600 }}>In ConvoRally, everything stays with the job.</strong> <span style={{ color: mid }}>Find the approval, the photo, or the spec in under a minute, right from your phone.</span></p></FadeIn>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" style={{ padding: "90px 24px", background: cardBg, scrollMarginTop: 110 }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <FadeIn><h2 style={{ ...h2, marginBottom: 14 }}>How a change order works in ConvoRally</h2>
            <p style={{ fontSize: 17, color: mid, lineHeight: 1.7, marginBottom: 40 }}>Fast enough to do on the jobsite, before the work moves on. That{"’"}s the whole point.</p></FadeIn>
          <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {steps.map((s, i) => (
              <FadeIn key={s.title}><li style={{ display: "flex", gap: 22, padding: "24px 0", borderTop: `1px solid ${border}` }}>
                <span style={{ fontFamily: serif, fontSize: 34, lineHeight: 1, color: teal, minWidth: 30 }}>{i + 1}</span>
                <div><h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 6 }}>{s.title}</h3><p style={{ fontSize: 15, color: mid, lineHeight: 1.65 }}>{s.desc}</p></div>
              </li></FadeIn>
            ))}
          </ol>
        </div>
      </section>

      {/* STORIES */}
      <section style={{ padding: "90px 24px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <FadeIn><h2 style={{ ...h2, maxWidth: 620, marginBottom: 40 }}>What a clear record looks like on a real job.</h2></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {stories.map((s) => (
              <FadeIn key={s.title}><div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 14, padding: "26px 22px", height: "100%", display: "flex", flexDirection: "column" }}>
                <h3 style={{ fontFamily: serif, fontSize: 21, fontWeight: 400, lineHeight: 1.3, marginBottom: 14 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: mid, lineHeight: 1.6, marginBottom: 10 }}><strong style={{ color: ink, fontWeight: 600 }}>What happened:</strong> {s.what}</p>
                <p style={{ fontSize: 14, color: mid, lineHeight: 1.6, marginBottom: 14 }}><strong style={{ color: ink, fontWeight: 600 }}>The record:</strong> {s.how}</p>
                <p style={{ fontSize: 14, color: ink, fontWeight: 600, lineHeight: 1.55, marginTop: "auto" }}>{s.outcome}</p>
              </div></FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* START SIMPLE */}
      <section style={{ padding: "90px 24px", background: navy, color: "#fff" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <FadeIn><div style={{ maxWidth: 640, marginBottom: 44 }}>
            <h2 style={h2}>Start simple. Grow into it.</h2>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.72)", lineHeight: 1.7, marginTop: 16 }}>Most contractors start with quick estimates and change orders. When you{"\u2019"}re ready, the same system runs the whole job.</p>
          </div></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 28 }}>
            {powers.map((p) => (
              <FadeIn key={p.title}><div style={{ borderTop: `2px solid ${teal}`, paddingTop: 18 }}>
                <h3 style={{ fontFamily: serif, fontSize: 22, fontWeight: 400, lineHeight: 1.25, marginBottom: 10 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.72)", lineHeight: 1.65 }}>{p.desc}</p>
              </div></FadeIn>
            ))}
          </div>
          <FadeIn><a href="/how-it-works" style={{ display: "inline-block", marginTop: 40, color: "#fff", fontSize: 15, fontWeight: 600, textDecoration: "none", borderBottom: "1px solid rgba(255,255,255,0.4)", paddingBottom: 2 }}>See everything ConvoRally does {"\u2192"}</a></FadeIn>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section style={{ padding: "90px 24px", background: cardBg }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <FadeIn><h2 style={{ ...h2, marginBottom: 36 }}>Built for the people who do the work.</h2></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 28 }}>
            {trades.map((t) => (
              <FadeIn key={t.title}><div><h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 6 }}>{t.title}</h3><p style={{ fontSize: 15, color: mid, lineHeight: 1.6 }}>{t.desc}</p></div></FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section style={{ padding: "80px 24px", background: sand }}>
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <FadeIn>
            <p style={{ fontFamily: serif, fontSize: "clamp(21px, 2.4vw, 25px)", lineHeight: 1.5, marginBottom: 20 }}>{"“"}I{"’"}ve been a licensed contractor since 1998. I built ConvoRally because I kept watching verbal approvals pile up into end-of-job billing fights, on my own jobs, with customers I liked.{"”"}</p>
            <p style={{ fontSize: 16, color: mid, lineHeight: 1.7, marginBottom: 26 }}>Steve still runs Batts Builders, a remodeling and construction company in Greensboro, North Carolina. ConvoRally is built and tested on real jobs.</p>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}><div style={{ width: 44, height: 44, borderRadius: "50%", background: navy, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: serif, fontSize: 18, color: "#fff" }}>SB</div><div><p style={{ fontSize: 15, fontWeight: 600 }}>Steve Batts</p><p style={{ fontSize: 13, color: mid }}>Founder, ConvoRally · Owner, Batts Builders</p></div></div>
            <a href="/why" style={{ display: "inline-block", marginTop: 22, fontSize: 15, color: navy, fontWeight: 600, textDecoration: "none" }}>Why I built it {"→"}</a>
          </FadeIn>
        </div>
      </section>

      {/* PRICING / FOUNDING 25 */}
      <section id="pricing" style={{ padding: "90px 24px", scrollMarginTop: 110 }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <FadeIn><h2 style={{ ...h2, marginBottom: 14 }}>It{"\u2019"}s not project management. It{"\u2019"}s proof.</h2>
            <p style={{ fontSize: 17, color: mid, lineHeight: 1.7, maxWidth: 620, marginBottom: 40 }}>One unbilled change costs more than a year of ConvoRally. Start free on two real jobs. Upgrade when it{"\u2019"}s earned it.</p></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 18 }}>
            {plans.map((pl, i) => (
              <FadeIn key={pl.name} delay={i * 0.06}><div style={{ background: cardBg, border: `1px solid ${pl.name === "Full" ? navy : border}`, borderRadius: 16, padding: "28px 24px", height: "100%", display: "flex", flexDirection: "column" }}>
                <h3 style={{ fontFamily: serif, fontSize: 26, fontWeight: 400 }}>{pl.name}</h3>
                <p style={{ fontSize: 14, color: mid, margin: "4px 0 16px", minHeight: 42, lineHeight: 1.5 }}>{pl.who}</p>
                <p style={{ marginBottom: 18 }}><span style={{ fontSize: 38, fontWeight: 600, letterSpacing: "-0.02em" }}>{pl.price}</span><span style={{ fontSize: 15, color: mid }}>{pl.per}</span></p>
                {pl.items.map((f) => (<p key={f} style={{ fontSize: 14, lineHeight: 1.5, padding: "8px 0", borderTop: `1px solid ${border}` }}>{f}</p>))}
                <a href="#join" style={{ marginTop: "auto", paddingTop: 20, display: "block", textDecoration: "none" }}><span style={{ display: "block", textAlign: "center", background: pl.name === "Full" ? navy : "transparent", color: pl.name === "Full" ? "#fff" : navy, border: `1.5px solid ${navy}`, padding: "12px 0", borderRadius: 10, fontSize: 15, fontWeight: 600 }}>{pl.name === "Free" ? "Start free" : `Choose ${pl.name}`}</span></a>
              </div></FadeIn>
            ))}
          </div>
          <FadeIn><div style={{ background: navy, color: "#fff", borderRadius: 16, padding: "32px 28px", marginTop: 20 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 28, alignItems: "start" }}>
              <div>
                <h3 style={{ fontFamily: serif, fontSize: 30, fontWeight: 400, marginBottom: 8 }}>Founding 25</h3>
                <p style={{ fontSize: 15, color: "rgba(255,255,255,0.75)", lineHeight: 1.65 }}>The first 25 contractors lock in founder pricing for as long as their account stays active. Start on Quick and move to Full anytime at the founder rate. Every founder gets a setup call where Steve builds your starter templates with you.</p>
              </div>
              <div style={{ display: "grid", gap: 12 }}>
                <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 12, padding: "16px 18px" }}>
                  <p style={{ fontSize: 15, fontWeight: 600 }}>Quick <span style={{ fontSize: 26, marginLeft: 6 }}>$29</span><span style={{ color: "rgba(255,255,255,0.6)", fontWeight: 400 }}>/month</span> <span style={{ color: "rgba(255,255,255,0.5)", fontWeight: 400, textDecoration: "line-through", marginLeft: 6 }}>$49</span></p>
                </div>
                <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: 12, padding: "16px 18px" }}>
                  <p style={{ fontSize: 15, fontWeight: 600 }}>Full <span style={{ fontSize: 26, marginLeft: 6 }}>$99</span><span style={{ color: "rgba(255,255,255,0.6)", fontWeight: 400 }}>/month</span> <span style={{ color: "rgba(255,255,255,0.5)", fontWeight: 400, textDecoration: "line-through", marginLeft: 6 }}>$149</span></p>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.75)", lineHeight: 1.55, marginTop: 6 }}>Plus every new feature we add to the Full plan, at no extra cost.</p>
                </div>
                <a href="#join" style={{ display: "block", textAlign: "center", background: "#fff", color: navy, padding: "13px 0", borderRadius: 10, fontSize: 15, fontWeight: 600, textDecoration: "none" }}>Claim a spot</a>
              </div>
            </div>
            <p style={{ fontSize: 12.5, color: "rgba(255,255,255,0.55)", lineHeight: 1.6, marginTop: 22, borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 16 }}>Founder pricing ends if the account is canceled. Founders can pause up to 3 months a year without losing their rate. Payment processing fees and third-party usage costs (such as text messages) aren{"\u2019"}t included. Founder plans include generous storage for photos and documents; large video storage and video calling may carry usage fees.</p>
          </div></FadeIn>
          <FadeIn><p style={{ fontSize: 14, color: mid, textAlign: "center", marginTop: 22 }}>No contract. No card to start. Change plans or cancel any month. Photos and documents included on every plan; large video storage may carry usage fees.</p></FadeIn>
        </div>
      </section>

      {/* SIGNUP */}
      <section id="join" style={{ padding: "90px 24px", background: cardBg, scrollMarginTop: 110 }}>
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <FadeIn><h2 style={{ ...h2, marginBottom: 12 }}>Join the Founding 25.</h2>
            <p style={{ fontSize: 16, color: mid, lineHeight: 1.7, marginBottom: 32 }}>Tell us a little about your business. Steve will reach out personally to get your first project set up.</p></FadeIn>
          {sent ? (
            <div role="status" style={{ background: bg, border: `1px solid ${border}`, borderRadius: 16, padding: "36px 28px" }}>
              <h3 style={{ fontFamily: serif, fontSize: 28, fontWeight: 400, marginBottom: 8 }}>You{"’"}re on the list.</h3>
              <p style={{ fontSize: 15, color: mid, lineHeight: 1.6 }}>Thanks, {form.name.split(" ")[0]}. Steve will be in touch to set up your first free project.</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <label style={{ fontSize: 14, fontWeight: 600 }}>Your name<input type="text" autoComplete="name" value={form.name} onChange={update("name")} style={{ ...input, marginTop: 6 }} /></label>
              <label style={{ fontSize: 14, fontWeight: 600 }}>Email<input type="email" autoComplete="email" value={form.email} onChange={update("email")} style={{ ...input, marginTop: 6 }} /></label>
              <label style={{ fontSize: 14, fontWeight: 600 }}>Business name <span style={{ color: soft, fontWeight: 400 }}>(optional)</span><input type="text" autoComplete="organization" value={form.business} onChange={update("business")} style={{ ...input, marginTop: 6 }} /></label>
              <label style={{ fontSize: 14, fontWeight: 600 }}>What kind of work do you do?
                <select value={form.work} onChange={update("work")} style={{ ...input, marginTop: 6 }}>
                  <option value="">Choose one</option>
                  <option value="remodeling">Remodeling</option>
                  <option value="general-contracting">General contracting</option>
                  <option value="repair-handyman">Repair or handyman</option>
                  <option value="trade-sub">Trade sub (plumbing, electrical, HVAC, etc.)</option>
                  <option value="other">Something else</option>
                </select>
              </label>
              <label style={{ fontSize: 14, fontWeight: 600 }}>Which plan are you leaning toward? <span style={{ color: soft, fontWeight: 400 }}>(optional)</span>
                <select value={form.plan} onChange={update("plan")} style={{ ...input, marginTop: 6 }}>
                  <option value="">Not sure yet</option>
                  <option value="free">Free</option>
                  <option value="quick">Quick</option>
                  <option value="full">Full</option>
                  <option value="founding-25">Founding 25</option>
                </select>
              </label>
              <label style={{ fontSize: 14, fontWeight: 600 }}>How do you handle change orders today? <span style={{ color: soft, fontWeight: 400 }}>(optional)</span><textarea rows={3} value={form.today} onChange={update("today")} placeholder="Paper forms, texts, a handshake, nothing at all..." style={{ ...input, marginTop: 6, resize: "vertical" }} /></label>
              <button onClick={submit} disabled={!ready || sending} style={{ background: ready ? navy : border, color: "#fff", border: "none", borderRadius: 10, padding: "16px 0", fontSize: 16, fontWeight: 600, cursor: ready ? "pointer" : "default", fontFamily: "'DM Sans', sans-serif", marginTop: 6 }}>{sending ? "Sending…" : "Claim my Founding 25 spot"}</button>
              <p style={{ fontSize: 13, color: soft }}>Name and email are required. Rather talk first? <a href="/demo" style={{ color: teal, textDecoration: "none", fontWeight: 500 }}>Book a walkthrough.</a></p>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "52px 24px 36px", maxWidth: 1000, margin: "0 auto" }}>
        <p style={{ fontFamily: serif, fontSize: "clamp(22px, 3vw, 30px)", textAlign: "center", marginBottom: 28 }}>If it{"’"}s not written, it{"’"}s not real.</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "12px 24px", flexWrap: "wrap", marginBottom: 24 }}>
          {[{ l: "Field notes", h: "/insights" }, { l: "Free change order form", h: "/change-order-template" }, { l: "How it works", h: "/how-it-works" }, { l: "Why ConvoRally", h: "/why" }, { l: "Pricing", h: "#pricing" }, { l: "Book a demo", h: "/demo" }, { l: "sales@convorally.com", h: "mailto:sales@convorally.com" }].map((x) => (<a key={x.l} href={x.h} style={{ fontSize: 13, color: mid, textDecoration: "none" }}>{x.l}</a>))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, borderTop: `1px solid ${border}`, paddingTop: 20 }}><div style={{ display: "flex", alignItems: "center", gap: 8 }}><img src={LOGO_SRC} alt="" style={{ width: 22, height: 22, objectFit: "contain" }} /><span style={{ fontFamily: serif, fontSize: 15, color: mid }}>ConvoRally</span></div><p style={{ fontSize: 12, color: mid }}>{"©"} 2026 ConvoRally</p></div>
      </footer>
    </div>
  );
}
