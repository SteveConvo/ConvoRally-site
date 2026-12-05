// Reads Field notes articles from content/insights/ when the site is built.
import fs from "fs";
import path from "path";
import { parseArticle, isValidSlug } from "./article-format";

const DIR = path.join(process.cwd(), "content", "insights");

function readAll() {
  let names = [];
  try { names = fs.readdirSync(DIR); } catch (e) { return []; }
  return names
    .filter((n) => n.endsWith(".md"))
    .map((n) => n.slice(0, -3))
    .filter(isValidSlug)
    .map((slug) => parseArticle(fs.readFileSync(path.join(DIR, `${slug}.md`), "utf8"), slug));
}

// Published articles, newest first. Drafts never reach the public site.
export function getArticles() {
  return readAll()
    .filter((a) => !a.draft)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
}

export function getArticle(slug) {
  if (!isValidSlug(slug)) return null;
  return getArticles().find((a) => a.slug === slug) || null;
}
