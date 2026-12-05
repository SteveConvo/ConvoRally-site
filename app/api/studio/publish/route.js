import { guard, json, fail, readJson, commitFiles } from "../../../../lib/studio-server";
import { fromEditor } from "../../../../lib/studio-articles";

export const dynamic = "force-dynamic";

// Saves an article (new or edited) and its photos as one update to the site.
export async function POST(request) {
  const g = guard(request, { write: true });
  if (g.error) return g.error;
  try {
    const input = await readJson(request, 400_000);
    const { article, entries, isNew } = await fromEditor(g.cfg, input);
    const verb = article.draft ? "Save draft" : isNew ? "Publish" : "Update";
    await commitFiles(g.cfg, `${verb}: ${article.title}`, entries);
    return json({ ok: true, slug: article.slug, draft: article.draft, isNew });
  } catch (e) { return fail(e); }
}
