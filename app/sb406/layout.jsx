import fs from "node:fs";
import path from "node:path";

const PAGE_URL = "https://www.convorally.com/sb406";
const OG_IMAGE = "https://www.convorally.com/og/sb406.jpg";

export const metadata = {
  title:
    "ConvoRally for Georgia HOAs — Be Ready for SB 406, the Property Owners' Bill of Rights",
  description:
    "Georgia SB 406 takes effect Jan 1, 2027. ConvoRally produces cited notices, cure-period clocks, 10-year records, and an audit pack the state can read.",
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
      "Be Ready for Georgia SB 406 — ConvoRally for HOA Boards & Property Managers",
    description:
      "SB 406 requires registration with the Secretary of State, 10-year records, cited notices with cure periods, and clean payment application. ConvoRally produces the receipt.",
    url: PAGE_URL,
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE,
        type: "image/jpeg",
        width: 2400,
        height: 1260,
        alt: "Georgia SB 406 — Property Owners' Bill of Rights. ConvoRally audit pack ready.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Be Ready for Georgia SB 406 — ConvoRally",
    description:
      "SB 406 takes effect Jan 1, 2027. ConvoRally produces the receipts: cited notices, cure-period clocks, 10-year records, and an audit pack the state can read.",
    images: [
      {
        url: OG_IMAGE,
        alt: "Georgia SB 406 — Property Owners' Bill of Rights. ConvoRally audit pack ready.",
      },
    ],
  },
};

// Structured data: @graph bundling Organization + Article + BreadcrumbList +
// FAQPage. Stored as a separate file so the Article's `dateModified` can be
// updated without touching the layout code. Renamed from `faq-jsonld.json`
// when the schema expanded beyond FAQPage.
const schemaJsonLd = fs.readFileSync(
  path.join(process.cwd(), "app/sb406/_content/schema.json"),
  "utf8"
);

export default function Layout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: schemaJsonLd }}
      />
      {children}
    </>
  );
}
