import { guard, json, fail, readJson, readRepoFile, listRepoDir, commitFiles, StudioError } from "../../../../lib/studio-server";
import { parseArticle, isValidSlug } from "../../../../lib/article-format";
import { CONTENT_DIR, PHOTO_DIR } from "../../../../lib/studio-articles";

export const dynamic = "force-dynamic";

// Removes an article and the photos stored with it.
export async function POST(request) {
  const g = guard(request, { write: true });
  if (g.error) return g.error;
  try {
    const { slug } = await readJson(request, 2000);
    if (!isValidSlug(slug)) throw new StudioError("That article couldn't be found.", 404);
    const raw = await readRepoFile(g.cfg, `${CONTENT_DIR}/${slug}.md`);
    if (raw === null) throw new StudioError("That article is already gone.", 404);
    const title = parseArticle(raw, slug).title;
    const photos = (await listRepoDir(g.cfg, `${PHOTO_DIR}/${slug}`)).filter((f) => f.type === "file");
    await commitFiles(g.cfg, `Remove: ${title}`, [
      { path: `${CONTENT_DIR}/${slug}.md`, remove: true },
      ...photos.map((f) => ({ path: `${PHOTO_DIR}/${slug}/${f.name}`, remove: true })),
    ]);
    return json({ ok: true });
  } catch (e) { return fail(e); }
}
