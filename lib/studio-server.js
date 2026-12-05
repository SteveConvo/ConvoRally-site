// Server-side code for the writing screen at /studio.
//
// How publishing works: the writing screen saves an article by adding a file to
// this site's GitHub repository. Vercel sees the new file and rebuilds the site,
// the same way it does when files are uploaded on github.com.
//
// It needs two settings in Vercel (Project → Settings → Environment Variables):
//   STUDIO_PASSWORD   the password for the writing screen (12+ characters)
//   GITHUB_TOKEN      a GitHub access token that can write to this one repository
// Until both are set, the writing screen stays switched off.
//
// Nothing in this file is ever sent to the browser.
import crypto from "crypto";

const COOKIE = "cr_studio";
const SESSION_DAYS = 14;
const MIN_PASSWORD = 12;

export function getConfig() {
  const password = process.env.STUDIO_PASSWORD || "";
  const token = process.env.GITHUB_TOKEN || "";
  const vercelRepo = process.env.VERCEL_GIT_REPO_OWNER && process.env.VERCEL_GIT_REPO_SLUG
    ? `${process.env.VERCEL_GIT_REPO_OWNER}/${process.env.VERCEL_GIT_REPO_SLUG}` : "";
  const repo = process.env.GITHUB_REPO || vercelRepo || "SteveConvo/convorally-site";
  const branch = process.env.GITHUB_BRANCH || "main";
  const api = (process.env.GITHUB_API_URL || "https://api.github.com").replace(/\/+$/, "");
  const missing = [];
  if (!password) missing.push("STUDIO_PASSWORD");
  else if (password.length < MIN_PASSWORD) missing.push(`STUDIO_PASSWORD (needs at least ${MIN_PASSWORD} characters)`);
  if (!token) missing.push("GITHUB_TOKEN");
  return { password, token, repo, branch, api, missing, ready: missing.length === 0 };
}

// ---------- sign-in ----------

function sha256(s) { return crypto.createHash("sha256").update(s).digest(); }

function sessionKey(cfg) { return sha256(`cr-studio-session|${cfg.password}|${cfg.token}`); }

function sign(cfg, exp) { return crypto.createHmac("sha256", sessionKey(cfg)).update(`v1.${exp}`).digest("hex"); }

export function passwordMatches(cfg, attempt) {
  if (!cfg.ready || typeof attempt !== "string") return false;
  // Compare hashes so the check takes the same time whatever was typed.
  return crypto.timingSafeEqual(sha256(attempt), sha256(cfg.password));
}

export function sessionCookie(cfg) {
  const exp = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  return {
    name: COOKIE,
    value: `${exp}.${sign(cfg, exp)}`,
    options: { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: SESSION_DAYS * 24 * 60 * 60 },
  };
}

export function clearedCookie() {
  return { name: COOKIE, value: "", options: { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 } };
}

export function isSignedIn(request, cfg) {
  if (!cfg.ready) return false;
  const raw = request.cookies.get(COOKIE)?.value || "";
  const m = raw.match(/^(\d{13})\.([0-9a-f]{64})$/);
  if (!m) return false;
  const exp = Number(m[1]);
  if (!(exp > Date.now())) return false;
  const a = Buffer.from(m[2], "hex");
  const b = Buffer.from(sign(cfg, exp), "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Requests that change anything must come from this site's own pages.
export function sameOrigin(request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!origin || !host) return false;
  try { return new URL(origin).host === host; } catch (e) { return false; }
}

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}

// Shared gate for every writing-screen request. Returns { cfg } or { error }.
export function guard(request, { write = false } = {}) {
  const cfg = getConfig();
  if (!cfg.ready) return { error: json({ error: "The writing screen isn't set up yet." }, 503) };
  if (write && !sameOrigin(request)) return { error: json({ error: "That request didn't come from this site." }, 403) };
  if (!isSignedIn(request, cfg)) return { error: json({ error: "Please sign in again.", signedOut: true }, 401) };
  return { cfg };
}

export async function readJson(request, maxBytes) {
  const text = await request.text();
  if (text.length > maxBytes) throw new StudioError("That's too large to send.", 413);
  try { return JSON.parse(text); } catch (e) { throw new StudioError("Couldn't read that request.", 400); }
}

export class StudioError extends Error {
  constructor(message, status = 400) { super(message); this.status = status; }
}

export function fail(e) {
  if (e instanceof StudioError) return json({ error: e.message }, e.status);
  console.error("[studio]", e);
  return json({ error: "Something went wrong on our side. Nothing was changed." }, 500);
}

// ---------- GitHub ----------

export async function gh(cfg, path, { method = "GET", body, allow404 = false } = {}) {
  let res;
  try {
    res = await fetch(`${cfg.api}/repos/${cfg.repo}${path}`, {
      method,
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "convorally-studio",
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
  } catch (e) {
    throw new StudioError("Couldn't reach GitHub. Check your connection and try again.", 502);
  }
  if (res.status === 404 && allow404) return null;
  if (!res.ok) {
    console.error("[studio] GitHub", method, path, res.status, (await res.text().catch(() => "")).slice(0, 300));
    if (res.status === 401) throw new StudioError("GitHub turned down the access token. It may have expired. Make a new one and update GITHUB_TOKEN in Vercel.", 502);
    if (res.status === 403 || res.status === 404) throw new StudioError("The GitHub access token can't write to the site's repository. Check that it has Contents: Read and write for this repository.", 502);
    if (res.status === 409 || res.status === 422) throw new StudioError("The site changed while you were saving. Wait a few seconds and try again.", 409);
    throw new StudioError("GitHub had a problem saving that. Try again in a minute.", 502);
  }
  return res.status === 204 ? {} : res.json();
}

const enc = (p) => p.split("/").map(encodeURIComponent).join("/");

// Read one text file from the repository. Returns null if it isn't there.
export async function readRepoFile(cfg, filePath) {
  const data = await gh(cfg, `/contents/${enc(filePath)}?ref=${encodeURIComponent(cfg.branch)}`, { allow404: true });
  if (!data || Array.isArray(data) || typeof data.content !== "string") return null;
  return Buffer.from(data.content, "base64").toString("utf8");
}

// List a folder. Returns [] if it isn't there.
export async function listRepoDir(cfg, dirPath) {
  const data = await gh(cfg, `/contents/${enc(dirPath)}?ref=${encodeURIComponent(cfg.branch)}`, { allow404: true });
  return Array.isArray(data) ? data : [];
}

// Store a photo in the repository and return its id. It isn't part of the site
// until an article that uses it is saved.
export async function createBlob(cfg, base64) {
  const data = await gh(cfg, "/git/blobs", { method: "POST", body: { content: base64, encoding: "base64" } });
  return data.sha;
}

// Save several file changes as one update, so the site rebuilds once.
// entries: [{ path, content }] for text, [{ path, sha }] for stored photos,
// [{ path, remove: true }] to delete.
export async function commitFiles(cfg, message, entries) {
  const ref = await gh(cfg, `/git/ref/heads/${enc(cfg.branch)}`);
  const parent = ref.object.sha;
  const parentCommit = await gh(cfg, `/git/commits/${parent}`);
  const tree = await gh(cfg, "/git/trees", {
    method: "POST",
    body: {
      base_tree: parentCommit.tree.sha,
      tree: entries.map((e) => ({
        path: e.path, mode: "100644", type: "blob",
        ...(e.remove ? { sha: null } : e.sha ? { sha: e.sha } : { content: e.content }),
      })),
    },
  });
  const commit = await gh(cfg, "/git/commits", { method: "POST", body: { message, tree: tree.sha, parents: [parent] } });
  await gh(cfg, `/git/refs/heads/${enc(cfg.branch)}`, { method: "PATCH", body: { sha: commit.sha } });
  return commit.sha;
}

export function todayEastern() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
