import { readFileSync } from "node:fs";
import path from "node:path";

const documentHtml = readFileSync(
  path.join(process.cwd(), "public", "legacy", "index.html"),
  "utf8",
);

function readSection(pattern: RegExp) {
  const html = documentHtml.match(pattern)?.[0];
  if (!html) throw new Error("Missing shared site markup.");
  return html;
}

function linkToHomepage(html: string) {
  return html.replace(/href="#([^"]+)"/g, 'href="/#$1"');
}

export const navigationHtml = linkToHomepage(readSection(/<nav class="nav shell"[\s\S]*?<\/nav>/))
  .replace('href="/#top" aria-label="ExpertLinx home"', 'href="/" aria-label="ExpertLinx home"');
export const footerHtml = linkToHomepage(readSection(/<footer class="footer shell"[\s\S]*?<\/footer>/))
  .replace('href="/#top">Back to top', 'href="#top">Back to top');
export const guideHtml = readSection(/<dialog class="project-guide"[\s\S]*?<\/dialog>/);
