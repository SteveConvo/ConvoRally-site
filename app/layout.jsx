import "./globals.css";
import Script from "next/script";

const GA_MEASUREMENT_ID = "G-S7SKE5CL8T";
const GOOGLE_ADS_ID = "AW-18182281598";

export const metadata = {
  title: "ConvoRally — Trust Infrastructure for Multi-Party Projects",
  description: "ConvoRally keeps conversations, approvals, changes, and payments in one place — so nobody can say that's not what we agreed to.",
  icons: { 
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "ConvoRally — If it's not written, it's not real.",
    description: "ConvoRally keeps conversations, approvals, changes, and payments in one place. Trust infrastructure for multi-party projects.",
    url: "https://convorally.com",
    siteName: "ConvoRally",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "ConvoRally — If it's not written, it's not real.",
    description: "Trust infrastructure for multi-party projects.",
  },
  metadataBase: new URL("https://convorally.com"),
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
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
