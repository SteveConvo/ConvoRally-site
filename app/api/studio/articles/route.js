import { guard, json, fail, listRepoDir, readRepoFile, StudioError } from "../../../../lib/studio-server";
import { parseArticle, isValidSlug } from "../../../../lib/article-format";
import { toEditor, CONTENT_DIR } from "../../../../lib/studio-articles";

export const dynamic = "force-dynamic";

// GET /api/studio/articles          every article, drafts included
// GET /api/studio/articles?slug=x   one article, ready to edit
export async function GET(request) {
  const g = guard(request);
  if (g.error) return g.error;
  try {
    const slug = new URL(request.url).searchParams.get("slug");
    if (slug) {
      if (!isValidSlug(slug)) throw new StudioError("That article couldn't be found.", 404);
      const raw = await readRepoFile(g.cfg, `${CONTENT_DIR}/${slug}.md`);
      if (raw === null) throw new StudioError("That article couldn't be found.", 404);
      return json({ article: toEditor(parseArticle(raw, slug)) });
    }
    const files = (await listRepoDir(g.cfg, CONTENT_DIR))
      .filter((f) => f.type === "file" && f.name.endsWith(".md") && isValidSlug(f.name.slice(0, -3)))
      .slice(0, 200);
    const articles = [];
    for (let i = 0; i < files.length; i += 8) {
      const batch = await Promise.all(files.slice(i, i + 8).map(async (f) => {
        const s = f.name.slice(0, -3);
        const raw = await readRepoFile(g.cfg, `${CONTENT_DIR}/${f.name}`);
        if (raw === null) return null;
        const a = parseArticle(raw, s);
        return { slug: s, title: a.title, date: a.date, draft: a.draft };
      }));
      articles.push(...batch.filter(Boolean));
    }
    articles.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
    return json({ articles });
  } catch (e) { return fail(e); }
}
