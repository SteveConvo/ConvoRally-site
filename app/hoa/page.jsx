import fs from "node:fs";
import path from "node:path";

// Static design rendered via dangerouslySetInnerHTML (same pattern as /sb406).
// Keeps the route at sub-1KB by skipping JSX runtime for content that
// originates as raw HTML/CSS.
const contentDir = path.join(process.cwd(), "app/hoa/_content");
const styles = fs.readFileSync(path.join(contentDir, "styles.css"), "utf8");
const body = fs.readFileSync(path.join(contentDir, "body.html"), "utf8");

export default function HoaPage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
      />
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
