import { PageShell } from "../../components/SiteChrome";
import SignupForm from "../../components/SignupForm";
import { getArticles } from "../../lib/insights";
import { formatDate } from "../../lib/article-format";
import { cardBg, ink, mid, soft, border, navy, sand, serif, SITE_URL } from "../../lib/theme";

export const metadata = {
  title: "Field Notes — Change Orders and Job Stories from a Working Contractor | ConvoRally",
  description: "Stories from real jobs and plain advice on change orders, approvals, and getting paid for the work you do. Written by a licensed contractor in the field since 1998.",
  alternates: { canonical: `${SITE_URL}/insights` },
  openGraph: {
    title: "Field Notes — ConvoRally",
    description: "Stories from real jobs and plain advice on change orders, approvals, and getting paid for the work you do.",
    url: `${SITE_URL}/insights`,
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "ConvoRally: If it's not written, it's not real." }],
  },
};

export default function InsightsPage() {
  const articles = getArticles();
  const [lead, ...rest] = articles;

  return (
    <PageShell>
      <style>{`
        .fn-lead{display:grid;grid-template-columns:1.1fr 0.9fr;gap:40px;align-items:center}
        .fn-card:hover h2,.fn-card:hover h3{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}
        @media (max-width:820px){.fn-lead{grid-template-columns:1fr;gap:22px}}
      `}</style>

      <header style={{ padding: "72px 24px 44px", maxWidth: 1000, margin: "0 auto" }}>
        <h1 style={{ fontFamily: serif, fontSize: "clamp(40px, 6vw, 64px)", fontWeight: 400, lineHeight: 1.04, letterSpacing: "-0.025em", marginBottom: 18 }}>Field notes.</h1>
        <p style={{ fontSize: 19, color: mid, lineHeight: 1.65, maxWidth: 600 }}>Stories from real jobs and plain advice on change orders, approvals, and getting paid for the work you do. Written by a licensed contractor, in the field since 1998.</p>
      </header>

      <main style={{ padding: "0 24px 80px", maxWidth: 1000, margin: "0 auto" }}>
        {articles.length === 0 ? (
          <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: "36px 28px", maxWidth: 560 }}>
            <h2 style={{ fontFamily: serif, fontSize: 28, fontWeight: 400, marginBottom: 8 }}>First notes are on the way.</h2>
            <p style={{ fontSize: 16, color: mid, lineHeight: 1.65 }}>Leave your email below and we{"’"}ll send them when they{"’"}re up.</p>
          </div>
        ) : (
          <>
            <a href={`/insights/${lead.slug}`} className="fn-card" style={{ display: "block", textDecoration: "none", color: ink, background: cardBg, border: `1px solid ${border}`, borderRadius: 18, padding: "34px 32px", marginBottom: 20 }}>
              <div className={lead.cover ? "fn-lead" : undefined}>
                <div>
                  <p style={{ fontSize: 13, color: soft, marginBottom: 12 }}>{formatDate(lead.date)}{lead.author ? ` · ${lead.author}` : ""}</p>
                  <h2 style={{ fontFamily: serif, fontSize: "clamp(30px, 4vw, 42px)", fontWeight: 400, lineHeight: 1.12, letterSpacing: "-0.015em", marginBottom: 14 }}>{lead.title}</h2>
                  {lead.summary ? <p style={{ fontSize: 17, color: mid, lineHeight: 1.65, maxWidth: 620 }}>{lead.summary}</p> : null}
                  <p style={{ fontSize: 15, fontWeight: 600, color: navy, marginTop: 20 }}>Read it {"→"}</p>
                </div>
                {lead.cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={lead.cover} alt={lead.coverAlt || ""} style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: 12, border: `1px solid ${border}` }} />
                ) : null}
              </div>
            </a>

            {rest.length > 0 ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
                {rest.map((a) => (
                  <a key={a.slug} href={`/insights/${a.slug}`} className="fn-card" style={{ display: "flex", flexDirection: "column", textDecoration: "none", color: ink, background: cardBg, border: `1px solid ${border}`, borderRadius: 16, overflow: "hidden" }}>
                    {a.cover ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={a.cover} alt={a.coverAlt || ""} loading="lazy" style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", borderBottom: `1px solid ${border}` }} />
                    ) : null}
                    <div style={{ padding: "24px 22px 26px", display: "flex", flexDirection: "column", flex: 1 }}>
                      <p style={{ fontSize: 13, color: soft, marginBottom: 10 }}>{formatDate(a.date)}</p>
                      <h3 style={{ fontFamily: serif, fontSize: 25, fontWeight: 400, lineHeight: 1.2, marginBottom: 10 }}>{a.title}</h3>
                      {a.summary ? <p style={{ fontSize: 15, color: mid, lineHeight: 1.6 }}>{a.summary}</p> : null}
                      <p style={{ fontSize: 14, fontWeight: 600, color: navy, marginTop: "auto", paddingTop: 18 }}>Read it {"→"}</p>
                    </div>
                  </a>
                ))}
              </div>
            ) : null}
          </>
        )}
      </main>

      <section style={{ padding: "64px 24px", background: sand }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 40, alignItems: "start" }}>
          <div>
            <h2 style={{ fontFamily: serif, fontSize: "clamp(28px, 3.6vw, 36px)", fontWeight: 400, lineHeight: 1.15, marginBottom: 12 }}>Get new field notes by email.</h2>
            <p style={{ fontSize: 16, color: mid, lineHeight: 1.65, maxWidth: 440 }}>One email when there{"’"}s a new story or a tool worth having. No sales calls.</p>
            <p style={{ fontSize: 15, color: mid, lineHeight: 1.65, maxWidth: 440, marginTop: 18 }}>Want something useful today? <a href="/change-order-template" style={{ color: navy, fontWeight: 600 }}>Get the free change order form.</a></p>
          </div>
          <SignupForm tag="field-notes-subscribe" subject="Field notes signup" source="/insights" buttonLabel="Send me new field notes" successText="We'll email you when the next one is up." />
        </div>
      </section>
    </PageShell>
  );
}
