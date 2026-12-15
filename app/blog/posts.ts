import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import MarkdownIt from "markdown-it";
import { parse } from "yaml";

const directory = path.join(process.cwd(), "content", "blog");
const markdown = new MarkdownIt({ html: false });
const dateFormat = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  author?: string;
  body: string;
};

export const readPublishedPosts = cache((): BlogPost[] => {
  const posts: BlogPost[] = [];
  for (const file of readdirSync(directory, { withFileTypes: true })) {
    if (!file.isFile() || file.name.startsWith("_") || !file.name.endsWith(".md")) continue;
    const input = readFileSync(path.join(directory, file.name), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
    const frontMatter = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(input);
    const invalid = (problem: string): never => { throw new Error(`Blog post ${file.name}: ${problem}`); };
    if (!frontMatter) return invalid("add the metadata block from the post template");

    let metadata: unknown;
    try {
      metadata = parse(frontMatter[1], { maxAliasCount: 0 });
    } catch {
      return invalid("check the metadata formatting against the template");
    }
    if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) return invalid("metadata must contain named fields");
    const { title, summary, date, author, draft } = metadata as Record<string, unknown>;
    if (draft === true || draft === undefined) continue;
    if (draft !== false) return invalid("set draft to true or false without quotes");

    const slug = file.name.slice(0, -3);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return invalid("use a lowercase filename with words separated by hyphens");
    if (typeof title !== "string" || !title.trim() || typeof summary !== "string" || !summary.trim()) return invalid("include a title and a short summary");
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return invalid("use YYYY-MM-DD for the date");
    const parsed = new Date(date);
    if (!Number.isFinite(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== date) return invalid("use a valid calendar date");
    if (author !== undefined && typeof author !== "string") return invalid("write the author as plain text");

    const body = input.slice(frontMatter[0].length).trim();
    if (!body) return invalid("add the article below the metadata block");
    posts.push({ slug, title: title.trim(), summary: summary.trim(), date, author: author?.trim(), body });
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
});

export function renderPost(body: string) {
  return markdown.render(body);
}

export function displayPostDate(date: string) {
  return dateFormat.format(new Date(date));
}
