// Archived /hoa version (the prior hand-converted JSX hoa-option-7).
// Preserved at /archive/hoa for internal side-by-side review against the
// current /hoa route.
//
// - Excluded from sitemap.xml (see app/sitemap.js — no /archive entries)
// - Marked noindex so search engines won't index it even if discovered
// - `follow: true` so any inbound links from elsewhere on the site still
//   pass authority — we're not penalizing the rest of the site for the
//   archive existing
export const metadata = {
  title: "ConvoRally for HOAs & Property Managers — Archived",
  description:
    "Archived prior version of the ConvoRally HOAs & Property Managers page. Preserved for internal review; not part of the public site.",
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
  alternates: { canonical: "https://www.convorally.com/hoa" },
};

export default function Layout({ children }) {
  return children;
}
