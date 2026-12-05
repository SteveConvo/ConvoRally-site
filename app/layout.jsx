import "./globals.css";
import Script from "next/script";

const GA_MEASUREMENT_ID = "G-S7SKE5CL8T";
const GOOGLE_ADS_ID = "AW-18182281598";

export const metadata = {
  title: "ConvoRally — Change Orders in Writing for Remodelers and Contractors",
  description: "Every change on the job gets written down, priced, and approved by your customer before the work moves on. Built by a licensed contractor. First 2 projects free.",
  icons: { 
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "ConvoRally — If it's not written, it's not real.",
    description: "Change orders for remodelers, contractors, and the trades. Written down, priced, and approved before the work moves on.",
    url: "https://convorally.com",
    siteName: "ConvoRally",
    type: "website",
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "ConvoRally: If it's not written, it's not real." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ConvoRally — If it's not written, it's not real.",
    description: "Change orders for remodelers, contractors, and the trades.",
    images: ["/og/home.png"],
  },
  metadataBase: new URL("https://convorally.com"),
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap" />
      </head>
      <body>
        {children}
        {/* Google tag (gtag.js) — GA4 + Google Ads */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
            gtag('config', '${GOOGLE_ADS_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
