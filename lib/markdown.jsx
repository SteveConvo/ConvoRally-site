// Turns article text into page elements. Deliberately small and strict:
// it builds React elements directly (never raw HTML), only follows safe links,
// and only shows photos from the site's own /insights folder.
//
// What it understands:
//   blank line            new paragraph
//   ## Heading            section heading        ### Smaller heading
//   - item                bullet list            1. item   numbered list
//   > text                pull quote
//   **bold**   *italic*   [link text](https://example.com)
//   ![caption](/insights/<slug>/photo.jpg)   a photo on its own line
import { ink, mid, border, navy, teal, serif } from "./theme";
import { PHOTO_PATH_RE } from "./article-format";

function safeHref(url) {
  const u = String(url || "").trim();
  if (/^(https?:\/\/|mailto:)/i.test(u)) return u;
  if (/^\/(?!\/)/.test(u) || u.startsWith("#")) return u;
  return null;
}

function inline(text, keyBase) {
  const out = [];
  const re = /(\*\*([^*]+)\*\*)|(\*([^*\s][^*]*)\*)|(\[([^\]]+)\]\(([^)\s]+)\))/g;
  let last = 0; let m; let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyBase}-${k++}`;
    if (m[1]) out.push(<strong key={key} style={{ fontWeight: 600, color: ink }}>{m[2]}</strong>);
    else if (m[3]) out.push(<em key={key}>{m[4]}</em>);
    else {
      const href = safeHref(m[7]);
      if (href) {
        const external = /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?convorally\.com/i.test(href);
        out.push(<a key={key} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} style={{ color: teal, fontWeight: 500, textDecoration: "underline", textUnderlineOffset: 3 }}>{m[6]}</a>);
      } else out.push(m[6]);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const IMG_LINE = /^!\[([^\]]*)\]\(([^)\s]+)\)$/;

export function parseBlocks(body) {
  const lines = String(body || "").replace(/\r\n?/g, "\n").split("\n");
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }
    let m;
    if ((m = line.match(/^(#{1,3})\s+(.+)$/))) { blocks.push({ type: m[1].length >= 3 ? "h3" : "h2", text: m[2] }); i++; continue; }
    if ((m = line.match(IMG_LINE))) { blocks.push({ type: "img", alt: m[1], src: m[2] }); i++; continue; }
    if (/^>\s?/.test(line)) {
      const parts = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) { parts.push(lines[i].trim().replace(/^>\s?/, "")); i++; }
      blocks.push({ type: "quote", text: parts.join(" ") }); continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) { items.push(lines[i].trim().replace(/^[-*]\s+/, "")); i++; }
      blocks.push({ type: "ul", items }); continue;
    }
    if (/^\d+[.)]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) { items.push(lines[i].trim().replace(/^\d+[.)]\s+/, "")); i++; }
      blocks.push({ type: "ol", items }); continue;
    }
    const parts = [];
    while (i < lines.length) {
      const t = lines[i].trim();
      if (!t || /^(#{1,3})\s+/.test(t) || IMG_LINE.test(t) || /^>\s?/.test(t) || /^[-*]\s+/.test(t) || /^\d+[.)]\s+/.test(t)) break;
      parts.push(t); i++;
    }
    blocks.push({ type: "p", text: parts.join(" ") });
  }
  return blocks;
}

// resolveImage lets the writing screen preview photos that aren't uploaded yet.
export default function Markdown({ body, resolveImage }) {
  const blocks = parseBlocks(body);
  const p = { fontSize: 18, lineHeight: 1.75, color: "#3A3531", margin: "0 0 22px" };
  return (
    <div>
      {blocks.map((b, i) => {
        if (b.type === "h2") return <h2 key={i} style={{ fontFamily: serif, fontSize: "clamp(26px, 3.4vw, 32px)", fontWeight: 400, lineHeight: 1.2, letterSpacing: "-0.01em", color: ink, margin: "44px 0 16px" }}>{inline(b.text, i)}</h2>;
        if (b.type === "h3") return <h3 key={i} style={{ fontSize: 19, fontWeight: 600, lineHeight: 1.35, color: ink, margin: "32px 0 10px" }}>{inline(b.text, i)}</h3>;
        if (b.type === "quote") return <blockquote key={i} style={{ fontFamily: serif, fontSize: "clamp(22px, 2.8vw, 26px)", lineHeight: 1.4, color: ink, borderLeft: `3px solid ${navy}`, padding: "4px 0 4px 22px", margin: "32px 0" }}>{inline(b.text, i)}</blockquote>;
        if (b.type === "ul" || b.type === "ol") {
          const Tag = b.type;
          return <Tag key={i} style={{ ...p, paddingLeft: 24 }}>{b.items.map((it, j) => <li key={j} style={{ marginBottom: 8, paddingLeft: 4 }}>{inline(it, `${i}-${j}`)}</li>)}</Tag>;
        }
        if (b.type === "img") {
          let src = null;
          if (resolveImage) src = resolveImage(b.src);
          if (!src && PHOTO_PATH_RE.test(b.src)) src = b.src;
          if (!src) return null;
          return (
            <figure key={i} style={{ margin: "34px 0" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={b.alt || ""} loading="lazy" style={{ display: "block", width: "100%", height: "auto", borderRadius: 12, border: `1px solid ${border}` }} />
              {b.alt ? <figcaption style={{ fontSize: 14, color: mid, lineHeight: 1.5, marginTop: 10 }}>{b.alt}</figcaption> : null}
            </figure>
          );
        }
        return <p key={i} style={p}>{inline(b.text, i)}</p>;
      })}
    </div>
  );
}
