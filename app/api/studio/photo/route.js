import { guard, json, fail, readJson, createBlob, StudioError } from "../../../../lib/studio-server";

export const dynamic = "force-dynamic";

// Stores one photo. The writing screen shrinks photos to JPEG before sending,
// so anything that isn't a reasonably sized JPEG is turned away.
export async function POST(request) {
  const g = guard(request, { write: true });
  if (g.error) return g.error;
  try {
    const { data } = await readJson(request, 4_200_000);
    if (typeof data !== "string" || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) throw new StudioError("That photo didn't come through. Try adding it again.");
    const bytes = Buffer.from(data, "base64");
    if (bytes.length < 200 || bytes.length > 3_000_000) throw new StudioError("That photo is too large. Try a different one.");
    if (!(bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)) throw new StudioError("That file isn't a photo we can use.");
    const sha = await createBlob(g.cfg, bytes.toString("base64"));
    return json({ sha });
  } catch (e) { return fail(e); }
}
