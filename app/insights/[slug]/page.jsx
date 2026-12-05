import { notFound } from "next/navigation";
import { PageShell } from "../../../components/SiteChrome";
import SignupForm from "../../../components/SignupForm";
import Markdown from "../../../lib/markdown";
import { getArticles, getArticle } from "../../../lib/insights";
import { formatDate } from "../../../lib/article-format";
import { ink, mid, soft, border, navy, sand, serif, SITE_URL } from "../../../lib/theme";

// Only articles that exist when the site is built get a page.
export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }) {
  const a = getArticle(params.slug);
  if (!a) return {};
  const url = `${SITE_URL}/insights/${a.slug}`;
  const image = a.cover || "/og/home.png";
  return {
    title: `${a.title} | ConvoRally Field Notes`,
    description: a.summary || undefined,
    alternates: { canonical: url },
    openGraph: { title: a.title, description: a.summary || undefined, url, type: "article", publishedTime: a.date || undefined, images: [{ url: image }] },
    twitter: { card: "summary_large_image", title: a.title, description: a.summary || undefined, images: [image] },
  };
}

export default function ArticlePage({ params }) {
  const a = getArticle(params.slug);
  if (!a) notFound();
  const more = getArticles().filter((x) => x.slug !== a.slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.summary || undefined,
    datePublished: a.date || undefined,
    author: a.author === "ConvoRally" ? { "@type": "Organization", name: "ConvoRally" } : { "@type": "Person", name: a.author },
    publisher: { "@type": "Organization", name: "ConvoRally", url: SITE_URL },
    image: a.cover ? `${SITE_URL}${a.cover}` : undefined,
    mainEntityOfPage: `${SITE_URL}/insights/${a.slug}`,
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <article style={{ padding: "56px 24px 40px", maxWidth: 700, margin: "0 auto" }}>
        <a href="/insights" style={{ fontSize: 14, color: mid, textDecoration: "none", fontWeight: 500 }}>{"←"} Field notes</a>
        <h1 style={{ fontFamily: serif, fontSize: "clamp(36px, 5.4vw, 54px)", fontWeight: 400, lineHeight: 1.08, letterSpacing: "-0.02em", margin: "22px 0 18px" }}>{a.title}</h1>
        {a.summary ? <p style={{ fontSize: 20, color: mid, lineHeight: 1.6, marginBottom: 18 }}>{a.summary}</p> : null}
        <p style={{ fontSize: 14, color: soft, paddingBottom: 26, borderBottom: `1px solid ${border}`, marginBottom: 34 }}>{[a.author, formatDate(a.date)].filter(Boolean).join(" · ")}</p>
        {a.cover ? (
          <figure style={{ margin: "0 0 36px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={a.cover} alt={a.coverAlt || ""} style={{ display: "block", width: "100%", height: "auto", borderRadius: 12, border: `1px solid ${border}` }} />
            {a.coverAlt ? <figcaption style={{ fontSize: 14, color: mid, lineHeight: 1.5, marginTop: 10 }}>{a.coverAlt}</figcaption> : null}
          </figure>
        ) : null}
        <Markdown body={a.body} />
      </article>

      {/* What to do next */}
      <section style={{ padding: "0 24px 72px", maxWidth: 700, margin: "0 auto" }}>
        <div style={{ background: navy, color: "#fff", borderRadius: 18, padding: "34px 30px" }}>
          <h2 style={{ fontFamily: serif, fontSize: "clamp(26px, 3.4vw, 32px)", fontWeight: 400, lineHeight: 1.2, marginBottom: 10 }}>Get the change in writing before the work moves on.</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.75)", lineHeight: 1.65, marginBottom: 24 }}>ConvoRally puts the change order, the price, and your customer{"’"}s approval in one record, right from your phone. Your first two projects are free.</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="/#join" style={{ background: "#fff", color: navy, padding: "14px 26px", borderRadius: 10, fontSize: 16, fontWeight: 600, textDecoration: "none" }}>Start with 2 free projects</a>
            <a href="/change-order-template" style={{ color: "#fff", padding: "14px 24px", borderRadius: 10, fontSize: 16, fontWeight: 500, textDecoration: "none", border: "1.5px solid rgba(255,255,255,0.35)" }}>Get the free paper form</a>
          </div>
        </div>
      </section>

      <section style={{ padding: "64px 24px", background: sand }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 44, alignItems: "start" }}>
          <div>
            <h2 style={{ fontFamily: serif, fontSize: 28, fontWeight: 400, lineHeight: 1.2, marginBottom: 10 }}>Get new field notes by email.</h2>
            <p style={{ fontSize: 15, color: mid, lineHeight: 1.65, marginBottom: 20, maxWidth: 420 }}>One email when there{"’"}s a new story or a tool worth having. No sales calls.</p>
            <SignupForm tag="field-notes-subscribe" subject="Field notes signup" source={`/insights/${a.slug}`} buttonLabel="Send me new field notes" successText="We'll email you when the next one is up." />
          </div>
          {more.length > 0 ? (
            <div>
              <h2 style={{ fontSize: 14, fontWeight: 600, color: mid, marginBottom: 6 }}>Keep reading</h2>
              {more.map((m) => (
                <a key={m.slug} href={`/insights/${m.slug}`} style={{ display: "block", textDecoration: "none", color: ink, padding: "18px 0", borderBottom: `1px solid ${border}` }}>
                  <p style={{ fontFamily: serif, fontSize: 23, lineHeight: 1.25, marginBottom: 6 }}>{m.title}</p>
                  {m.summary ? <p style={{ fontSize: 14, color: mid, lineHeight: 1.55 }}>{m.summary}</p> : null}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </PageShell>
  );
}
