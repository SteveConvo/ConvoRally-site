// Top bar and footer shared by the newer pages.
import { bg, ink, mid, border, navy, serif, sans } from "../lib/theme";

const LOGO_SRC = "/cr-logo.png";

const links = [
  { label: "Field notes", href: "/insights" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Pricing", href: "/#pricing" },
];

export function SiteNav() {
  return (
    <>
      <style>{`
        .crx-nav{padding:12px 40px;display:flex;justify-content:space-between;align-items:center;gap:16px;border-bottom:1px solid ${border};background:${bg}}
        .crx-links{display:flex;gap:26px;align-items:center}
        .crx-links a.crx-text{color:${mid};text-decoration:none;font-size:14px;font-weight:500}
        .crx-links a.crx-text:hover{color:${ink}}
        .crx-page a:focus-visible,.crx-page button:focus-visible,.crx-page input:focus-visible,.crx-page textarea:focus-visible,.crx-page select:focus-visible{outline:2px solid #0EA5B7;outline-offset:2px}
        @media (max-width:760px){.crx-nav{padding:12px 20px}.crx-links{gap:16px}.crx-links a.crx-hide{display:none}}
      `}</style>
      <nav className="crx-nav" aria-label="Main">
        <a href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_SRC} alt="" style={{ width: 34, height: 34, objectFit: "contain" }} />
          <span style={{ fontFamily: serif, fontSize: 20, color: ink }}>ConvoRally</span>
        </a>
        <div className="crx-links">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className={`crx-text${i > 0 ? " crx-hide" : ""}`}>{l.label}</a>
          ))}
          <a href="/#join" style={{ background: navy, color: "#fff", padding: "9px 20px", borderRadius: 8, fontSize: 14, fontWeight: 600, textDecoration: "none", whiteSpace: "nowrap" }}>Start free</a>
        </div>
      </nav>
    </>
  );
}

export function SiteFooter() {
  const items = [
    { l: "Field notes", h: "/insights" },
    { l: "Free change order form", h: "/change-order-template" },
    { l: "How it works", h: "/how-it-works" },
    { l: "Why ConvoRally", h: "/why" },
    { l: "Pricing", h: "/#pricing" },
    { l: "Book a demo", h: "/demo" },
    { l: "sales@convorally.com", h: "mailto:sales@convorally.com" },
  ];
  return (
    <footer style={{ padding: "52px 24px 36px", maxWidth: 1000, margin: "0 auto" }}>
      <p style={{ fontFamily: serif, fontSize: "clamp(22px, 3vw, 30px)", textAlign: "center", marginBottom: 28, color: ink }}>If it{"’"}s not written, it{"’"}s not real.</p>
      <div style={{ display: "flex", justifyContent: "center", gap: "12px 24px", flexWrap: "wrap", marginBottom: 24 }}>
        {items.map((x) => (<a key={x.l} href={x.h} style={{ fontSize: 13, color: mid, textDecoration: "none" }}>{x.l}</a>))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, borderTop: `1px solid ${border}`, paddingTop: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_SRC} alt="" style={{ width: 22, height: 22, objectFit: "contain" }} />
          <span style={{ fontFamily: serif, fontSize: 15, color: mid }}>ConvoRally</span>
        </div>
        <p style={{ fontSize: 12, color: mid }}>{"©"} {new Date().getFullYear()} ConvoRally</p>
      </div>
    </footer>
  );
}

export function PageShell({ children }) {
  return (
    <div className="crx-page" style={{ background: bg, color: ink, minHeight: "100vh", fontFamily: sans, overflowX: "hidden" }}>
      <SiteNav />
      {children}
      <SiteFooter />
    </div>
  );
}
