import fs from "node:fs";
import path from "node:path";
import Script from "next/script";

const PAGE_URL = "https://www.convorally.com/hoa";
// Per-page OG image — 2400×1260 (2x retina, 1.905:1 OG/Twitter aspect).
// Lives at /public/og/hoa.jpg following the /og/<route>.jpg convention.
const OG_IMAGE = "https://www.convorally.com/og/hoa.jpg";

export const metadata = {
  title:
    "ConvoRally for HOAs & Property Managers — One Searchable Record",
  description:
    "One searchable record for HOA boards and property managers — every vendor message, board vote, warranty, and decision survives board turnover.",
  authors: [{ name: "ConvoRally" }],
  alternates: { canonical: PAGE_URL },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
  },
  openGraph: {
    type: "website",
    siteName: "ConvoRally",
    title:
      "ConvoRally for HOAs & Property Managers — One Searchable Record",
    description:
      "Every board decision, vendor message, and warranty in one searchable record that survives every board turnover. Built for HOA boards and property managers.",
    url: PAGE_URL,
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE,
        type: "image/jpeg",
        width: 2400,
        height: 1260,
        alt: "ConvoRally for HOAs — one searchable record for every board decision, vendor message, and warranty.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ConvoRally for HOAs & Property Managers",
    description:
      "One searchable record for every board decision, vendor message, and warranty — surviving every board turnover.",
    images: [
      {
        url: OG_IMAGE,
        alt: "ConvoRally for HOAs — one searchable record for every board decision, vendor message, and warranty.",
      },
    ],
  },
};

// Structured data: @graph bundling Organization + SoftwareApplication +
// FAQPage + BreadcrumbList — extracted verbatim from the design source
// (hoa-option-8.html). When the visible FAQ section changes, the FAQPage
// entries in schema.json MUST be kept in sync.
const schemaJsonLd = fs.readFileSync(
  path.join(process.cwd(), "app/hoa/_content/schema.json"),
  "utf8"
);

// Hero word rotator — SEO-safe. All 5 phrases ("board decision", "vendor
// message", "homeowner request", "warranty claim", "change order") live in
// the static body.html as <span class="word"> elements; this script only
// toggles which one has .active. Crawlers (including AI bots that don't
// render JS) index every phrase from the static HTML. If this script never
// runs, the first word stays visible — graceful fallback. Runs after
// hydration so the DOM is guaranteed present.
const rotatorScript = `(function(){
  var words = document.querySelectorAll('.rotator .word');
  if (words.length < 2) return;
  var i = 0;
  setInterval(function(){
    words[i].classList.remove('active');
    i = (i + 1) % words.length;
    words[i].classList.add('active');
  }, 3200);
})();`;

export default function Layout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemaJsonLd }}
      />
      {children}
      <Script id="hoa-hero-rotator" strategy="afterInteractive">
        {rotatorScript}
      </Script>
    </>
  );
}
