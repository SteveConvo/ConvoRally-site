// Converts between what the writing screen shows and what gets saved.
//
// In the writing screen, a photo's place in the text is marked with {{photo 1}}.
// In the saved file it becomes a normal photo line pointing at the stored image.
import { parseArticle, serializeArticle, slugify, isValidSlug, PHOTO_PATH_RE } from "./article-format";
import { StudioError, readRepoFile, todayEastern } from "./studio-server";

export const CONTENT_DIR = "content/insights";
export const PHOTO_DIR = "public/insights";

const LIMITS = { title: 140, summary: 320, body: 60000, caption: 200, photos: 20 };
const TOKEN_RE = /\{\{\s*photo\s+(\d+)\s*\}\}/gi;
const IMG_LINE_RE = /^!\[([^\]]*)\]\(([^)\s]+)\)$/;

const clean = (s, max) => String(s ?? "").replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
const oneLine = (s, max) => clean(s, max).replace(/\s*\n\s*/g, " ");
const captionText = (s) => oneLine(s, LIMITS.caption).replace(/[\[\]()]/g, "");

// Saved article -> fields for the writing screen.
export function toEditor(article) {
  const photos = [];
  const lines = article.body.split("\n").map((line) => {
    const m = line.trim().match(IMG_LINE_RE);
    if (!m || !PHOTO_PATH_RE.test(m[2])) return line;
    const id = photos.length + 1;
    photos.push({ id, path: m[2], caption: m[1] });
    return `{{photo ${id}}}`;
  });
  let coverId = null;
  if (article.cover && PHOTO_PATH_RE.test(article.cover)) {
    const match = photos.find((p) => p.path === article.cover);
    if (match) coverId = match.id;
    else { coverId = photos.length + 1; photos.push({ id: coverId, path: article.cover, caption: article.coverAlt }); }
  }
  return { slug: article.slug, title: article.title, summary: article.summary, body: lines.join("\n"), photos, coverId, draft: article.draft, date: article.date, author: article.author };
}

// Fields from the writing screen -> the saved file plus the photos it uses.
export async function fromEditor(cfg, input) {
  const title = oneLine(input.title, LIMITS.title);
  const summary = oneLine(input.summary, LIMITS.summary);
  const rawBody = clean(input.body, LIMITS.body);
  if (!title) throw new StudioError("Give the article a title first.");
  if (!rawBody) throw new StudioError("The article is empty. Write something first.");
  if (!Array.isArray(input.photos) || input.photos.length > LIMITS.photos) throw new StudioError(`An article can have up to ${LIMITS.photos} photos.`);

  // Work out which article this is.
  let slug; let existing = null;
  if (input.slug) {
    if (!isValidSlug(input.slug)) throw new StudioError("That article couldn't be found.", 404);
    slug = input.slug;
    const raw = await readRepoFile(cfg, `${CONTENT_DIR}/${slug}.md`);
    if (raw === null) throw new StudioError("That article was removed. Copy your text, go back, and start a new one.", 404);
    existing = parseArticle(raw, slug);
  } else {
    const base = slugify(title);
    slug = base;
    for (let n = 2; (await readRepoFile(cfg, `${CONTENT_DIR}/${slug}.md`)) !== null; n++) {
      if (n > 20) throw new StudioError("There are already several articles with that title. Change the title a little.");
      slug = `${base}-${n}`;
    }
  }

  // Check each photo and decide where it lives.
  const photos = new Map();
  for (const p of input.photos) {
    const id = Number(p?.id);
    if (!Number.isInteger(id) || id < 1 || photos.has(id)) throw new StudioError("One of the photos didn't come through. Remove it and add it again.");
    const caption = captionText(p.caption);
    if (typeof p.sha === "string" && /^[0-9a-f]{40}$/.test(p.sha)) {
      photos.set(id, { caption, path: `/insights/${slug}/${p.sha.slice(0, 12)}.jpg`, sha: p.sha });
    } else if (typeof p.path === "string" && PHOTO_PATH_RE.test(p.path)) {
      photos.set(id, { caption, path: p.path });
    } else {
      throw new StudioError("One of the photos didn't finish uploading. Remove it and add it again.");
    }
  }

  // Swap photo markers for photo lines.
  const used = new Set();
  let body = rawBody.replace(TOKEN_RE, (_, n) => {
    const p = photos.get(Number(n));
    if (!p) return "";
    used.add(Number(n));
    return `\n\n![${p.caption}](${p.path})\n\n`;
  });
  body = body.replace(/\n{3,}/g, "\n\n").trim();

  let cover = ""; let coverAlt = "";
  const coverId = Number(input.coverId);
  if (photos.has(coverId)) { const p = photos.get(coverId); cover = p.path; coverAlt = p.caption; used.add(coverId); }

  const article = {
    slug, title, summary, body, cover, coverAlt,
    date: existing?.date || todayEastern(),
    author: existing?.author || "Steve Batts",
    draft: input.draft === true,
  };

  const entries = [{ path: `${CONTENT_DIR}/${slug}.md`, content: serializeArticle(article) }];
  for (const id of used) {
    const p = photos.get(id);
    if (p.sha) entries.push({ path: `public${p.path}`, sha: p.sha });
  }
  return { article, entries, isNew: !existing };
}
