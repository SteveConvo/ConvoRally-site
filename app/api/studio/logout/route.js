import { clearedCookie, sameOrigin, json } from "../../../../lib/studio-server";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(request) {
  if (!sameOrigin(request)) return json({ error: "That request didn't come from this site." }, 403);
  const c = clearedCookie();
  const res = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  res.cookies.set(c.name, c.value, c.options);
  return res;
}
