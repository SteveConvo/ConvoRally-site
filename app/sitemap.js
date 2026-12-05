// Next.js App Router auto-generates /sitemap.xml from this file.
// Docs: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
import { getArticles } from "../lib/insights";

const SITE_URL = "https://www.convorally.com";

// Top-level marketing routes. Add new pages here when they ship.
// Homepage stays at priority 1.0; everything else 0.8 (standard for top-level
// site sections). lastModified uses build time — fine for static marketing.
//
// Field notes articles are added automatically from content/insights/.
//
// Intentionally excluded from the sitemap:
//   /archive/*   — preserved prior versions of pages, kept for internal
//                  side-by-side review. Each archived page also carries
//                  `robots: { index: false }` in its layout metadata as
//                  belt-and-suspenders against accidental indexing.
//   /studio      — the private writing screen.
const routes = [
  { path: "/", priority: 1.0 },
  { path: "/how-it-works", priority: 0.8 },
  { path: "/insights", priority: 0.8 },
  { path: "/change-order-template", priority: 0.8 },
  { path: "/why", priority: 0.8 },
  { path: "/demo", priority: 0.8 },
  { path: "/hoa", priority: 0.8 },
  { path: "/sb406", priority: 0.8 },
  { path: "/property-management", priority: 0.8 },
  { path: "/building-forensics", priority: 0.8 },
  { path: "/disaster-recovery", priority: 0.8 },
  { path: "/startups", priority: 0.8 },
  { path: "/community", priority: 0.8 },
];

export default function sitemap() {
  const now = new Date();
  const pages = routes.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority,
  }));
  const articles = getArticles().map((a) => ({
    url: `${SITE_URL}/insights/${a.slug}`,
    lastModified: a.date ? new Date(`${a.date}T12:00:00Z`) : now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...pages, ...articles];
}
