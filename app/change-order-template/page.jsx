import { PageShell } from "../../components/SiteChrome";
import SignupForm from "../../components/SignupForm";
import { cardBg, ink, mid, border, navy, sand, teal, green, serif, SITE_URL } from "../../lib/theme";

export const metadata = {
  title: "Free Change Order Form for Contractors (Printable PDF) | ConvoRally",
  description: "A one-page change order form for remodelers, contractors, and the trades. What changed, why, the price, the days it adds, and the customer's signature before the work moves on.",
  alternates: { canonical: `${SITE_URL}/change-order-template` },
  openGraph: {
    title: "Free change order form for contractors",
    description: "One page. What changed, why, the price, the days it adds, and the customer's signature before the work moves on.",
    url: `${SITE_URL}/change-order-template`,
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "ConvoRally: If it's not written, it's not real." }],
  },
};

const covers = [
  { t: "What is changing", d: "Room to describe the work so someone who wasn’t there would understand it." },
  { t: "Why", d: "Customer request, hidden condition, code or inspection, or a selection change." },
  { t: "The price", d: "Original contract, earlier changes, this change, and the new total." },
  { t: "The schedule", d: "Days added and the new completion date." },
  { t: "Payment for the change", d: "With the next draw, when the change is done, or your own terms." },
  { t: "Both signatures", d: "Signed and dated before the work on the change starts." },
];

export default function ChangeOrderTemplatePage() {
  return (
    <PageShell>
      <style>{`.cot-top{display:grid;grid-template-columns:1.05fr 0.95fr;gap:56px;align-items:start}@media (max-width:860px){.cot-top{grid-template-columns:1fr;gap:36px}}`}</style>

      <section style={{ padding: "72px 24px 64px", maxWidth: 1040, margin: "0 auto" }}>
        <div className="cot-top">
          <div>
            <p style={{ fontSize: 15, color: mid, marginBottom: 16 }}>Free for remodelers, contractors, and the trades</p>
            <h1 style={{ fontFamily: serif, fontSize: "clamp(38px, 5.6vw, 60px)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.025em", marginBottom: 20 }}>A change order form you{"’"}ll actually use.</h1>
            <p style={{ fontSize: 19, color: mid, lineHeight: 1.65, marginBottom: 30, maxWidth: 520 }}>One page. Print it and keep a stack in the truck, or fill it in on your computer. It covers what a change order needs so the final invoice matches what everyone agreed to.</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 14, maxWidth: 520 }}>
              {covers.map((c) => (
                <li key={c.t} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <span aria-hidden="true" style={{ width: 22, height: 22, borderRadius: "50%", background: green, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0, marginTop: 2 }}>{"✓"}</span>
                  <p style={{ fontSize: 16, lineHeight: 1.55, color: mid }}><strong style={{ color: ink, fontWeight: 600 }}>{c.t}.</strong> {c.d}</p>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 18, padding: "30px 26px", boxShadow: "0 18px 50px rgba(30,41,59,0.08)" }}>
            <h2 style={{ fontFamily: serif, fontSize: 28, fontWeight: 400, lineHeight: 1.2, marginBottom: 8 }}>Get the form.</h2>
            <p style={{ fontSize: 15, color: mid, lineHeight: 1.6, marginBottom: 22 }}>Enter your email and the download opens right here. We{"’"}ll also send you new field notes when they{"’"}re up. No sales calls.</p>
            <SignupForm
              tag="change-order-form"
              subject="Change order form download"
              source="/change-order-template"
              askName
              askTrade
              buttonLabel="Get the free form"
              successTitle="Here it is."
              successText="Print as many as you need. Fill it out before the work on the change starts, and get it signed."
              download={{ href: "/downloads/convorally-change-order-form.pdf", label: "Download the form (PDF)" }}
            />
          </div>
        </div>
      </section>

      <section style={{ padding: "72px 24px", background: navy, color: "#fff" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 style={{ fontFamily: serif, fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 400, lineHeight: 1.15, marginBottom: 16 }}>Paper works until it{"’"}s in the truck and you{"’"}re in the kitchen.</h2>
          <p style={{ fontSize: 17, color: "rgba(255,255,255,0.75)", lineHeight: 1.7, marginBottom: 28, maxWidth: 620 }}>ConvoRally does the same job from your phone. Write the change in the job chat, price it, and your customer approves it on their phone before the work moves on. Every approval is time-stamped and stays with the job.</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="/#join" style={{ background: "#fff", color: navy, padding: "14px 26px", borderRadius: 10, fontSize: 16, fontWeight: 600, textDecoration: "none" }}>Start with 2 free projects</a>
            <a href="/#how" style={{ color: "#fff", padding: "14px 24px", borderRadius: 10, fontSize: 16, fontWeight: 500, textDecoration: "none", border: "1.5px solid rgba(255,255,255,0.35)" }}>See how it works</a>
          </div>
        </div>
      </section>

      <section style={{ padding: "64px 24px", background: sand }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 style={{ fontFamily: serif, fontSize: 28, fontWeight: 400, marginBottom: 12 }}>How to use it</h2>
          <p style={{ fontSize: 16, color: mid, lineHeight: 1.7, marginBottom: 12 }}>Fill one out every time the scope, the price, or the schedule changes, even when the change is small or free. Get both signatures before the work on that change starts. Give the customer a copy and keep yours with the job file.</p>
          <p style={{ fontSize: 16, color: mid, lineHeight: 1.7 }}>Want the reasoning behind each line? Read <a href="/insights/what-a-change-order-needs-to-say" style={{ color: teal, fontWeight: 500 }}>what a change order needs to say</a>.</p>
          <p style={{ fontSize: 13, color: mid, lineHeight: 1.6, marginTop: 22 }}>This form is a general template, not legal advice. Contract and change order requirements vary by state. Check what yours requires.</p>
        </div>
      </section>
    </PageShell>
  );
}
