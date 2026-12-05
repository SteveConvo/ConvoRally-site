import { getConfig, passwordMatches, sessionCookie, sameOrigin, readJson, json, fail } from "../../../../lib/studio-server";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function POST(request) {
  try {
    const cfg = getConfig();
    if (!cfg.ready) return json({ error: "The writing screen isn't set up yet." }, 503);
    if (!sameOrigin(request)) return json({ error: "That request didn't come from this site." }, 403);
    const { password } = await readJson(request, 2000);
    if (!passwordMatches(cfg, password)) {
      await wait(1200); // slows down anyone guessing passwords
      return json({ error: "That password isn't right." }, 401);
    }
    const c = sessionCookie(cfg);
    const res = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
    res.cookies.set(c.name, c.value, c.options);
    return res;
  } catch (e) { return fail(e); }
}
