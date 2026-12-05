// Next.js App Router auto-generates /robots.txt from this file.
// Docs: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots

const SITE_URL = "https://www.convorally.com";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The private writing screen and its behind-the-scenes endpoints.
      disallow: ["/studio", "/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
