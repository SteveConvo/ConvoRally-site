// The file format for Field notes articles.
//
// Each article is one text file in content/insights/, named <slug>.md:
//
//   ---
//   title: "What a change order needs to say"
//   summary: "One or two sentences shown on the list page and in Google."
//   date: "2026-12-04"
//   author: "Steve Batts"
//   cover: "/insights/<slug>/photo.jpg"      (optional)
//   coverAlt: "What the photo shows"          (optional)
//   draft: false                              (true = saved but not shown on the site)
//   ---
//
//   The article text. Leave a blank line between paragraphs.
//
// This file has no server-only code, so the writing screen can use it too.

const FIELDS = ["title", "summary", "date", "author", "cover", "coverAlt", "draft"];

function parseValue(raw) {
  const v = raw.trim();
  if (v === "true") return true;
  if (v === "false") return false;
  if (v.startsWith('"')) {
    try { return JSON.parse(v); } catch (e) { return v.replace(/^"|"$/g, ""); }
  }
  if (v.startsWith("'") && v.endsWith("'") && v.length >= 2) return v.slice(1, -1);
  return v;
}

export function parseArticle(raw, slug) {
  const text = String(raw || "").replace(/^﻿/, "").replace(/\r\n?/g, "\n");
  const meta = {};
  let body = text;
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (m) {
    body = m[2];
    for (const line of m[1].split("\n")) {
      const i = line.indexOf(":");
      if (i < 1) continue;
      const key = line.slice(0, i).trim();
      if (FIELDS.includes(key)) meta[key] = parseValue(line.slice(i + 1));
    }
  }
  return {
    slug,
    title: String(meta.title || slug || "Untitled"),
    summary: String(meta.summary || ""),
    date: /^\d{4}-\d{2}-\d{2}$/.test(String(meta.date || "")) ? String(meta.date) : "",
    author: String(meta.author || "ConvoRally"),
    cover: String(meta.cover || ""),
    coverAlt: String(meta.coverAlt || ""),
    draft: meta.draft === true,
    body: body.trim(),
  };
}

export function serializeArticle(a) {
  const lines = ["---"];
  lines.push(`title: ${JSON.stringify(a.title || "")}`);
  lines.push(`summary: ${JSON.stringify(a.summary || "")}`);
  lines.push(`date: ${JSON.stringify(a.date || "")}`);
  lines.push(`author: ${JSON.stringify(a.author || "ConvoRally")}`);
  if (a.cover) {
    lines.push(`cover: ${JSON.stringify(a.cover)}`);
    lines.push(`coverAlt: ${JSON.stringify(a.coverAlt || "")}`);
  }
  lines.push(`draft: ${a.draft ? "true" : "false"}`);
  lines.push("---", "", (a.body || "").trim(), "");
  return lines.join("\n");
}

export function slugify(title) {
  const s = String(title || "")
    .normalize("NFKD").replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/['’‘"“”]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/g, "");
  return s || "note";
}

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidSlug(slug) {
  return typeof slug === "string" && slug.length <= 80 && SLUG_RE.test(slug);
}

export function formatDate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return "";
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${months[m - 1]} ${d}, ${y}`;
}

// Photos may only come from the site's own /insights folder.
export const PHOTO_PATH_RE = /^\/insights\/[a-z0-9-]+\/[A-Za-z0-9._-]+\.(?:jpg|jpeg|png|webp)$/;
