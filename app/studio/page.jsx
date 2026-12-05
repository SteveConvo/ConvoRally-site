"use client";
// The writing screen: sign in, write an article, add photos, publish.
// Built for a phone first. Everything it saves goes through /api/studio/*.
import { useState, useEffect, useRef, useCallback } from "react";
import Markdown from "../../lib/markdown";
import { formatDate } from "../../lib/article-format";
import { bg, cardBg, ink, mid, soft, border, sand, red, teal, navy, green, gold, serif, sans } from "../../lib/theme";

const AUTOSAVE_KEY = "cr-studio-unsaved";
const MAX_PHOTOS = 20;

async function api(path, body) {
  let res;
  try {
    res = await fetch(`/api/studio/${path}`, body === undefined
      ? { cache: "no-store" }
      : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  } catch (e) { throw Object.assign(new Error("No connection. Check your signal and try again."), { offline: true }); }
  let data = {};
  try { data = await res.json(); } catch (e) {}
  if (!res.ok) throw Object.assign(new Error(data.error || "Something went wrong. Try again."), { status: res.status, signedOut: !!data.signedOut });
  return data;
}

// Shrink a phone photo to a web-sized JPEG before sending it.
function shrinkPhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("unreadable"))), "image/jpeg", 0.82);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("unreadable")); };
    img.src = url;
  });
}

function toBase64(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] || "");
    r.onerror = () => reject(new Error("unreadable"));
    r.readAsDataURL(blob);
  });
}

const S = {
  page: { background: bg, color: ink, minHeight: "100vh", fontFamily: sans },
  wrap: { maxWidth: 720, margin: "0 auto", padding: "28px 20px 80px" },
  h1: { fontFamily: serif, fontSize: "clamp(32px, 6vw, 42px)", fontWeight: 400, lineHeight: 1.1, letterSpacing: "-0.02em" },
  card: { background: cardBg, border: `1px solid ${border}`, borderRadius: 14, padding: "20px 18px" },
  label: { fontSize: 14, fontWeight: 600, display: "block", marginBottom: 6 },
  hint: { fontSize: 13, color: mid, lineHeight: 1.5, marginTop: 6 },
  input: { padding: "13px 14px", borderRadius: 10, border: `1px solid ${border}`, fontSize: 16, fontFamily: sans, width: "100%", background: cardBg, color: ink, lineHeight: 1.5 },
  primary: { background: navy, color: "#fff", border: "none", borderRadius: 10, padding: "14px 22px", fontSize: 16, fontWeight: 600, cursor: "pointer", fontFamily: sans },
  secondary: { background: "transparent", color: navy, border: `1.5px solid ${navy}`, borderRadius: 10, padding: "12.5px 20px", fontSize: 16, fontWeight: 600, cursor: "pointer", fontFamily: sans },
  small: { background: "transparent", color: navy, border: `1px solid ${border}`, borderRadius: 8, padding: "8px 12px", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: sans },
  link: { background: "none", border: "none", padding: 0, color: mid, fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: sans, textDecoration: "underline", textUnderlineOffset: 3 },
};

function Notice({ kind = "error", children }) {
  const color = kind === "error" ? red : kind === "ok" ? green : gold;
  return <p role={kind === "error" ? "alert" : "status"} style={{ fontSize: 15, lineHeight: 1.5, color: ink, background: cardBg, borderLeft: `3px solid ${color}`, borderRadius: "0 8px 8px 0", padding: "12px 14px", margin: "0 0 16px" }}>{children}</p>;
}

function TopBar({ onSignOut }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px", borderBottom: `1px solid ${border}` }}>
      <a href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/cr-logo.png" alt="" style={{ width: 30, height: 30, objectFit: "contain" }} />
        <span style={{ fontFamily: serif, fontSize: 19, color: ink }}>ConvoRally <span style={{ color: mid }}>writing screen</span></span>
      </a>
      {onSignOut ? <button type="button" onClick={onSignOut} style={S.link}>Sign out</button> : null}
    </div>
  );
}

// ---------- not set up yet ----------

function Setup({ missing }) {
  const step = { fontSize: 15, color: mid, lineHeight: 1.65, marginBottom: 12, paddingLeft: 4 };
  return (
    <div style={S.wrap}>
      <h1 style={{ ...S.h1, marginBottom: 12 }}>One-time setup needed.</h1>
      <p style={{ fontSize: 17, color: mid, lineHeight: 1.65, marginBottom: 24 }}>This is where you{"’"}ll write articles and add photos yourself. Before it can publish to the site, it needs two settings added in Vercel.</p>
      <div style={{ ...S.card, marginBottom: 20 }}>
        <p style={{ ...S.label, marginBottom: 10 }}>Still missing</p>
        {missing.map((m) => <p key={m} style={{ fontSize: 15, fontFamily: "ui-monospace, Menlo, Consolas, monospace", padding: "6px 0", borderTop: `1px solid ${border}` }}>{m}</p>)}
      </div>
      <ol style={{ paddingLeft: 22 }}>
        <li style={step}><strong style={{ color: ink }}>Make a GitHub access token.</strong> On github.com: your profile picture, Settings, Developer settings, Personal access tokens, Fine-grained tokens, Generate new token. Under Repository access choose Only select repositories and pick the site{"’"}s repository. Under Permissions, give Contents read and write access. Generate it and copy it.</li>
        <li style={step}><strong style={{ color: ink }}>Add two settings in Vercel.</strong> Open the project, then Settings, then Environment Variables. Add <code>GITHUB_TOKEN</code> with the token you copied, and <code>STUDIO_PASSWORD</code> with a password of your own, at least 12 characters.</li>
        <li style={step}><strong style={{ color: ink }}>Redeploy the site</strong> so the new settings take effect, then come back to this page.</li>
      </ol>
    </div>
  );
}

// ---------- sign in ----------

function SignIn({ onDone }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    if (!password || busy) return;
    setBusy(true); setError("");
    try { await api("login", { password }); onDone(); }
    catch (err) { setError(err.message); setBusy(false); }
  };
  return (
    <div style={{ ...S.wrap, maxWidth: 440, paddingTop: 64 }}>
      <h1 style={{ ...S.h1, marginBottom: 10 }}>Sign in to write.</h1>
      <p style={{ fontSize: 16, color: mid, lineHeight: 1.6, marginBottom: 26 }}>This is the private writing screen for Field notes.</p>
      {error ? <Notice>{error}</Notice> : null}
      <form onSubmit={submit}>
        <label style={S.label} htmlFor="st-pw">Password</label>
        <input id="st-pw" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} style={S.input} />
        <button type="submit" disabled={!password || busy} style={{ ...S.primary, width: "100%", marginTop: 16, opacity: !password || busy ? 0.55 : 1 }}>{busy ? "Checking…" : "Sign in"}</button>
      </form>
    </div>
  );
}

// ---------- list of articles ----------

function ArticleList({ onNew, onEdit, onSignedOut, flash }) {
  const [articles, setArticles] = useState(null);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(null);
  const [removing, setRemoving] = useState(null);

  const load = useCallback(async () => {
    setError("");
    try { setArticles((await api("articles")).articles); }
    catch (err) { if (err.signedOut) onSignedOut(); else setError(err.message); }
  }, [onSignedOut]);
  useEffect(() => { load(); }, [load]);

  const remove = async (slug) => {
    setRemoving(slug); setError("");
    try { await api("delete", { slug }); setArticles((list) => list.filter((a) => a.slug !== slug)); }
    catch (err) { if (err.signedOut) onSignedOut(); else setError(err.message); }
    setRemoving(null); setConfirming(null);
  };

  return (
    <div style={S.wrap}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
        <h1 style={S.h1}>Field notes</h1>
        <button type="button" onClick={onNew} style={S.primary}>Write a new article</button>
      </div>
      {flash ? <Notice kind="ok">{flash}</Notice> : null}
      {error ? <Notice>{error} <button type="button" onClick={load} style={{ ...S.link, color: navy }}>Try again</button></Notice> : null}
      {articles === null && !error ? <p style={{ color: mid }}>Loading your articles{"…"}</p> : null}
      {articles && articles.length === 0 ? <div style={S.card}><p style={{ fontSize: 16, color: mid, lineHeight: 1.6 }}>Nothing here yet. Your first article will show up on this list.</p></div> : null}
      {articles && articles.length > 0 ? (
        <div style={{ display: "grid", gap: 12 }}>
          {articles.map((a) => (
            <div key={a.slug} style={S.card}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start" }}>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontFamily: serif, fontSize: 22, lineHeight: 1.25, marginBottom: 6, overflowWrap: "anywhere" }}>{a.title}</p>
                  <p style={{ fontSize: 13, color: mid }}>
                    <span style={{ color: a.draft ? gold : green, fontWeight: 600 }}>{a.draft ? "Draft, not on the site" : "On the site"}</span>
                    {a.date ? ` · ${formatDate(a.date)}` : ""}
                  </p>
                </div>
              </div>
              {confirming === a.slug ? (
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${border}` }}>
                  <p style={{ fontSize: 15, marginBottom: 12, lineHeight: 1.5 }}>Remove this article and its photos from the site? This can{"’"}t be undone from here.</p>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <button type="button" disabled={removing === a.slug} onClick={() => remove(a.slug)} style={{ ...S.small, background: red, color: "#fff", borderColor: red }}>{removing === a.slug ? "Removing…" : "Yes, remove it"}</button>
                    <button type="button" onClick={() => setConfirming(null)} style={S.small}>Keep it</button>
                  </div>
                </div>
              ) : (
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
                  <button type="button" onClick={() => onEdit(a.slug)} style={S.small}>Edit</button>
                  {!a.draft ? <a href={`/insights/${a.slug}`} target="_blank" rel="noopener noreferrer" style={{ ...S.small, textDecoration: "none", display: "inline-block" }}>View</a> : null}
                  <button type="button" onClick={() => setConfirming(a.slug)} style={{ ...S.small, color: mid }}>Remove</button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

// ---------- the editor ----------

function Editor({ slug, onBack, onSaved, onSignedOut }) {
  const isNew = !slug;
  const [loading, setLoading] = useState(!isNew);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [body, setBody] = useState("");
  const [photos, setPhotos] = useState([]); // { id, caption, status, sha?, path?, preview }
  const [coverId, setCoverId] = useState(null);
  const [wasPublished, setWasPublished] = useState(false);
  const [restored, setRestored] = useState(false);
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(null); // "publish" | "draft" | null
  const [error, setError] = useState("");
  const [dirty, setDirty] = useState(false);
  const bodyRef = useRef(null);
  const cursorRef = useRef(null);
  const fileRef = useRef(null);
  const nextId = useRef(1);

  // Load an existing article, or pick up unsaved writing for a new one.
  useEffect(() => {
    let alive = true;
    if (isNew) {
      try {
        const saved = JSON.parse(window.localStorage.getItem(AUTOSAVE_KEY) || "null");
        if (saved && (saved.title || saved.summary || saved.body)) {
          setTitle(saved.title || ""); setSummary(saved.summary || ""); setBody(saved.body || ""); setRestored(true); setDirty(true);
        }
      } catch (e) {}
      return undefined;
    }
    (async () => {
      try {
        const { article } = await api(`articles?slug=${encodeURIComponent(slug)}`);
        if (!alive) return;
        setTitle(article.title); setSummary(article.summary); setBody(article.body);
        setPhotos(article.photos.map((p) => ({ id: p.id, caption: p.caption || "", status: "ready", path: p.path, preview: p.path })));
        nextId.current = article.photos.reduce((m, p) => Math.max(m, p.id), 0) + 1;
        setCoverId(article.coverId); setWasPublished(!article.draft); setLoading(false);
      } catch (err) { if (!alive) return; if (err.signedOut) onSignedOut(); else { setError(err.message); setLoading(false); } }
    })();
    return () => { alive = false; };
  }, [isNew, slug, onSignedOut]);

  // Keep unsaved writing on this device in case the page closes.
  useEffect(() => {
    if (!isNew || !dirty) return;
    try { window.localStorage.setItem(AUTOSAVE_KEY, JSON.stringify({ title, summary, body })); } catch (e) {}
  }, [isNew, dirty, title, summary, body]);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => { e.preventDefault(); e.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const touch = (setter) => (e) => { setter(e.target.value); setDirty(true); };
  const rememberCursor = () => { const el = bodyRef.current; if (el) cursorRef.current = [el.selectionStart, el.selectionEnd]; };

  // Put text on its own line at the cursor (or at the end if the cursor was never placed).
  const insertBlock = (text) => {
    const [start, end] = cursorRef.current || [body.length, body.length];
    const before = body.slice(0, start).replace(/[ \t]+$/, "");
    const after = body.slice(end).replace(/^[ \t]+/, "");
    const lead = before === "" ? "" : before.endsWith("\n\n") ? "" : before.endsWith("\n") ? "\n" : "\n\n";
    const trail = after === "" ? "\n\n" : after.startsWith("\n\n") ? "" : after.startsWith("\n") ? "\n" : "\n\n";
    const next = before + lead + text + trail + after;
    const pos = (before + lead + text).length;
    setBody(next); setDirty(true);
    cursorRef.current = [pos, pos];
    requestAnimationFrame(() => { const el = bodyRef.current; if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) {} } });
  };

  const upload = async (id, blob) => {
    try {
      const { sha } = await api("photo", { data: await toBase64(blob) });
      setPhotos((list) => list.map((p) => (p.id === id ? { ...p, status: "ready", sha } : p)));
    } catch (err) {
      // Stay on this screen even if the sign-in ran out, so nothing written is lost.
      const message = err.signedOut ? "You were signed out. Sign in again in another tab, then try this photo again." : err.message;
      setPhotos((list) => list.map((p) => (p.id === id ? { ...p, status: "failed", message } : p)));
    }
  };

  const addPhotos = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    setError("");
    let count = photos.length;
    for (const file of files) {
      if (++count > MAX_PHOTOS) { setError(`An article can have up to ${MAX_PHOTOS} photos.`); break; }
      const id = nextId.current++;
      let blob;
      try { blob = await shrinkPhoto(file); }
      catch (err) { setError(`Couldn’t read “${file.name}”. Try a different photo.`); continue; }
      setPhotos((list) => [...list, { id, caption: "", status: "uploading", preview: URL.createObjectURL(blob), blob }]);
      setDirty(true);
      upload(id, blob);
    }
  };

  const retry = (p) => { setPhotos((list) => list.map((x) => (x.id === p.id ? { ...x, status: "uploading" } : x))); upload(p.id, p.blob); };
  const removePhoto = (id) => {
    setPhotos((list) => list.filter((p) => p.id !== id));
    setBody((b) => b.replace(new RegExp(`\\n*\\{\\{\\s*photo\\s+${id}\\s*\\}\\}\\n*`, "gi"), "\n\n").trim());
    if (coverId === id) setCoverId(null);
    setDirty(true);
  };
  const setCaption = (id, caption) => { setPhotos((list) => list.map((p) => (p.id === id ? { ...p, caption } : p))); setDirty(true); };
  const inBody = (id) => new RegExp(`\\{\\{\\s*photo\\s+${id}\\s*\\}\\}`, "i").test(body);

  const uploading = photos.some((p) => p.status === "uploading");
  const failed = photos.some((p) => p.status === "failed");
  const canSave = title.trim() && body.trim() && !uploading && !failed && !saving;

  const save = async (draft) => {
    if (!canSave) return;
    setSaving(draft ? "draft" : "publish"); setError("");
    try {
      const res = await api("publish", {
        slug: slug || undefined, title, summary, body, coverId, draft,
        photos: photos.map((p) => ({ id: p.id, caption: p.caption, sha: p.sha, path: p.path })),
      });
      if (isNew) { try { window.localStorage.removeItem(AUTOSAVE_KEY); } catch (e) {} }
      setDirty(false);
      onSaved({ ...res, title: title.trim() });
    } catch (err) {
      if (err.signedOut) { setError("You were signed out. Your writing is still here. Open the writing screen in another tab, sign in, then come back and save again."); }
      else setError(err.message);
      setSaving(null);
    }
  };

  const startOver = () => {
    try { window.localStorage.removeItem(AUTOSAVE_KEY); } catch (e) {}
    setTitle(""); setSummary(""); setBody(""); setPhotos([]); setCoverId(null); setRestored(false); setDirty(false);
  };

  const back = () => {
    if (dirty && !isNew && !window.confirm("Leave without saving your changes?")) return;
    onBack();
  };

  if (loading) return <div style={S.wrap}><p style={{ color: mid }}>Opening the article{"…"}</p></div>;

  const previewBody = body.replace(/\{\{\s*photo\s+(\d+)\s*\}\}/gi, (_, n) => {
    const p = photos.find((x) => x.id === Number(n));
    return p ? `\n\n![${(p.caption || "").replace(/[\[\]()]/g, "")}](photo:${p.id})\n\n` : "";
  });
  const resolveImage = (src) => { const m = /^photo:(\d+)$/.exec(src); const p = m && photos.find((x) => x.id === Number(m[1])); return p ? p.preview : null; };
  const cover = photos.find((p) => p.id === coverId);

  return (
    <div style={S.wrap}>
      <button type="button" onClick={back} style={{ ...S.link, marginBottom: 18 }}>{"←"} All articles</button>
      <h1 style={{ ...S.h1, marginBottom: 20 }}>{isNew ? "New article" : "Edit article"}</h1>

      {restored ? <Notice kind="info">Picked up where you left off. <button type="button" onClick={startOver} style={{ ...S.link, color: navy }}>Start fresh instead</button></Notice> : null}
      {error ? <Notice>{error}</Notice> : null}

      <div style={{ display: "flex", gap: 8, marginBottom: 18 }} role="tablist" aria-label="Write or preview">
        {[{ k: false, l: "Write" }, { k: true, l: "Preview" }].map((t) => (
          <button key={t.l} type="button" role="tab" aria-selected={preview === t.k} onClick={() => setPreview(t.k)} style={{ ...S.small, background: preview === t.k ? navy : "transparent", color: preview === t.k ? "#fff" : navy, borderColor: preview === t.k ? navy : border, padding: "9px 18px" }}>{t.l}</button>
        ))}
      </div>

      {preview ? (
        <div style={{ ...S.card, padding: "28px 22px" }}>
          <h2 style={{ fontFamily: serif, fontSize: "clamp(30px, 6vw, 44px)", fontWeight: 400, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: 14 }}>{title.trim() || "Untitled"}</h2>
          {summary.trim() ? <p style={{ fontSize: 18, color: mid, lineHeight: 1.6, marginBottom: 20 }}>{summary.trim()}</p> : null}
          {cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={cover.preview} alt="" style={{ display: "block", width: "100%", height: "auto", borderRadius: 12, border: `1px solid ${border}`, marginBottom: 26 }} />
          ) : null}
          {body.trim() ? <Markdown body={previewBody} resolveImage={resolveImage} /> : <p style={{ color: mid }}>Nothing written yet.</p>}
        </div>
      ) : (
        <div style={{ display: "grid", gap: 22 }}>
          <div>
            <label style={S.label} htmlFor="st-title">Title</label>
            <input id="st-title" type="text" value={title} maxLength={140} onChange={touch(setTitle)} style={S.input} />
          </div>

          <div>
            <label style={S.label} htmlFor="st-summary">Short summary</label>
            <textarea id="st-summary" rows={2} value={summary} maxLength={320} onChange={touch(setSummary)} style={{ ...S.input, resize: "vertical" }} />
            <p style={S.hint}>One or two sentences. Shows under the title, on the Field notes page, and in Google.</p>
          </div>

          <div>
            <label style={S.label} htmlFor="st-body">The article</label>
            <textarea id="st-body" ref={bodyRef} rows={16} value={body} onChange={touch(setBody)} onSelect={rememberCursor} onBlur={rememberCursor} onKeyUp={rememberCursor} onClick={rememberCursor} style={{ ...S.input, resize: "vertical", minHeight: 320 }} />
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
              <button type="button" onClick={() => insertBlock("## Section heading")} style={S.small}>Add a section heading</button>
              <button type="button" onClick={() => insertBlock("> A line worth pulling out")} style={S.small}>Add a pull quote</button>
            </div>
            <p style={S.hint}>Leave a blank line between paragraphs. Start a line with a dash for a bullet. Put two stars around words to make them **bold**.</p>
          </div>

          <div>
            <p style={S.label}>Photos</p>
            <input ref={fileRef} type="file" accept="image/*" multiple onChange={addPhotos} style={{ display: "none" }} aria-hidden="true" tabIndex={-1} />
            {photos.length > 0 ? (
              <div style={{ display: "grid", gap: 12, marginBottom: 12 }}>
                {photos.map((p) => (
                  <div key={p.id} style={{ ...S.card, padding: 14 }}>
                    <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.preview} alt="" style={{ width: 84, height: 84, objectFit: "cover", borderRadius: 8, border: `1px solid ${border}`, flexShrink: 0, background: sand }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <label style={{ ...S.label, fontSize: 13 }} htmlFor={`st-cap-${p.id}`}>Photo {p.id} caption</label>
                        <input id={`st-cap-${p.id}`} type="text" value={p.caption} maxLength={200} placeholder="What does this photo show?" onChange={(e) => setCaption(p.id, e.target.value)} style={{ ...S.input, padding: "10px 12px", fontSize: 15 }} />
                        <p style={{ fontSize: 13, marginTop: 8, color: p.status === "failed" ? red : mid }}>
                          {p.status === "uploading" ? "Uploading…" : p.status === "failed" ? <>{p.message || "Upload failed."} <button type="button" onClick={() => retry(p)} style={{ ...S.link, color: navy, fontSize: 13 }}>Try again</button></> : [coverId === p.id ? "Top photo" : null, inBody(p.id) ? "In the article" : null].filter(Boolean).join(" · ") || "Not placed yet"}
                        </p>
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
                      <button type="button" onClick={() => insertBlock(`{{photo ${p.id}}}`)} disabled={inBody(p.id)} style={{ ...S.small, opacity: inBody(p.id) ? 0.5 : 1 }}>Put in the article</button>
                      <button type="button" onClick={() => { setCoverId(coverId === p.id ? null : p.id); setDirty(true); }} aria-pressed={coverId === p.id} style={{ ...S.small, background: coverId === p.id ? sand : "transparent" }}>{coverId === p.id ? "Top photo ✓" : "Use as top photo"}</button>
                      <button type="button" onClick={() => removePhoto(p.id)} style={{ ...S.small, color: mid }}>Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
            <button type="button" onClick={() => fileRef.current && fileRef.current.click()} style={S.secondary}>{photos.length ? "Add more photos" : "Add photos"}</button>
            <p style={S.hint}>{"“"}Put in the article{"”"} drops the photo where your cursor was, marked like {"{{photo 1}}"}. The top photo shows above the article and on the Field notes page.</p>
          </div>
        </div>
      )}

      <div style={{ position: "sticky", bottom: 0, background: bg, borderTop: `1px solid ${border}`, margin: "28px -20px 0", padding: "14px 20px calc(14px + env(safe-area-inset-bottom))" }}>
        {uploading ? <p style={{ fontSize: 13, color: mid, marginBottom: 10 }}>Waiting for photos to finish uploading{"…"}</p> : null}
        {failed ? <p style={{ fontSize: 13, color: red, marginBottom: 10 }}>A photo didn{"’"}t upload. Try it again or remove it before saving.</p> : null}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button type="button" disabled={!canSave} onClick={() => save(false)} style={{ ...S.primary, flex: "1 1 180px", opacity: canSave ? 1 : 0.5 }}>{saving === "publish" ? "Saving…" : wasPublished ? "Save changes" : "Publish to the site"}</button>
          <button type="button" disabled={!canSave} onClick={() => save(true)} style={{ ...S.secondary, flex: "1 1 180px", opacity: canSave ? 1 : 0.5 }}>{saving === "draft" ? "Saving…" : wasPublished ? "Take off the site, keep as draft" : "Save as draft"}</button>
        </div>
      </div>
    </div>
  );
}

// ---------- after saving ----------

function Saved({ result, onList, onNew }) {
  return (
    <div style={{ ...S.wrap, maxWidth: 560, paddingTop: 56 }}>
      <h1 style={{ ...S.h1, marginBottom: 14 }}>{result.draft ? "Draft saved." : result.isNew ? "Published." : "Changes saved."}</h1>
      {result.draft ? (
        <p style={{ fontSize: 17, color: mid, lineHeight: 1.65, marginBottom: 26 }}>{"“"}{result.title}{"”"} is saved and not showing on the site. Open it from your list whenever you{"’"}re ready to publish.</p>
      ) : (
        <>
          <p style={{ fontSize: 17, color: mid, lineHeight: 1.65, marginBottom: 14 }}>{"“"}{result.title}{"”"} is on its way. The site takes a couple of minutes to rebuild, so the link below won{"’"}t show the new version right away.</p>
          <p style={{ marginBottom: 26 }}><a href={`/insights/${result.slug}`} target="_blank" rel="noopener noreferrer" style={{ color: teal, fontWeight: 600, fontSize: 16, overflowWrap: "anywhere" }}>convorally.com/insights/{result.slug}</a></p>
        </>
      )}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button type="button" onClick={onList} style={S.primary}>Back to all articles</button>
        <button type="button" onClick={onNew} style={S.secondary}>Write another</button>
      </div>
    </div>
  );
}

// ---------- the screen ----------

export default function StudioPage() {
  const [session, setSession] = useState(null); // null = checking
  const [view, setView] = useState({ name: "list" });
  const [error, setError] = useState("");

  const check = useCallback(async () => {
    setError("");
    try { setSession(await api("session")); }
    catch (err) { setError(err.message); }
  }, []);
  useEffect(() => { check(); }, [check]);

  const signedOut = useCallback(() => { setSession((s) => (s ? { ...s, signedIn: false } : s)); setView({ name: "list" }); }, []);
  const signOut = async () => { try { await api("logout", {}); } catch (e) {} signedOut(); };

  let content;
  if (error) content = <div style={S.wrap}><Notice>{error} <button type="button" onClick={check} style={{ ...S.link, color: navy }}>Try again</button></Notice></div>;
  else if (!session) content = <div style={S.wrap}><p style={{ color: mid }}>One moment{"…"}</p></div>;
  else if (!session.ready) content = <Setup missing={session.missing || []} />;
  else if (!session.signedIn) content = <SignIn onDone={check} />;
  else if (view.name === "edit") content = <Editor key={view.slug || "new"} slug={view.slug} onBack={() => setView({ name: "list" })} onSaved={(result) => setView({ name: "saved", result })} onSignedOut={signedOut} />;
  else if (view.name === "saved") content = <Saved result={view.result} onList={() => setView({ name: "list" })} onNew={() => setView({ name: "edit" })} />;
  else content = <ArticleList onNew={() => setView({ name: "edit" })} onEdit={(slug) => setView({ name: "edit", slug })} onSignedOut={signedOut} flash={view.flash} />;

  return (
    <div style={S.page}>
      <style>{`.cr-studio button:focus-visible,.cr-studio a:focus-visible,.cr-studio input:focus-visible,.cr-studio textarea:focus-visible{outline:2px solid ${teal};outline-offset:2px}.cr-studio code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:0.92em;background:${sand};padding:1px 5px;border-radius:4px;color:${ink}}`}</style>
      <div className="cr-studio">
        <TopBar onSignOut={session && session.ready && session.signedIn ? signOut : null} />
        {content}
      </div>
    </div>
  );
}
