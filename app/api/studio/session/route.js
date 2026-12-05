import { getConfig, isSignedIn, json } from "../../../../lib/studio-server";

export const dynamic = "force-dynamic";

// Tells the writing screen whether it's set up and whether you're signed in.
export async function GET(request) {
  const cfg = getConfig();
  return json({ ready: cfg.ready, missing: cfg.missing, signedIn: isSignedIn(request, cfg) });
}
