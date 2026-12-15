# ExpertLinx Website

The ExpertLinx marketing website, built with Next.js and optimized for deployment on Vercel.

## Local development

```bash
npm install
npm run dev
```

## Production checks

```bash
npm run typecheck
npm run build
```

SEO support includes server-rendered content, canonical metadata, Open Graph and Twitter cards, structured data, `robots.txt`, and `sitemap.xml`.

## Publishing a blog post

Marketing team members with repository write access can publish from GitHub’s web editor. Ask the repository owner for access if you need it.

1. Open [the post template](content/blog/_template.md) and copy its contents.
2. Create a new file in [the blog folder](content/blog) using **Add file → Create new file**. Name it with lowercase words and hyphens, for example `choosing-an-erp.md`. The filename becomes the link `/blog/choosing-an-erp`.
3. Paste the template and add the title, summary, publication date in `YYYY-MM-DD` format, optional byline, and article. Use headings beginning with `##`. Link text uses `[label](https://example.com)`, and images use `![description](https://example.com/image.jpg)`.
4. Keep `draft: true` while editing. For review, open a pull request. Set `draft: false` in that branch to make the article visible in its Vercel preview.
5. Once approved, merge the version with `draft: false` into `main`. Vercel publishes it to the Blog and adds it to the sitemap when the deployment finishes. The date orders posts newest first. Publish by merging on the intended date.

The Blog lists public posts automatically. Drafts stay off the website and can be viewed in the repository by anyone with access to it. To take a post down, set `draft: true` and merge the change. Keep the same filename when editing a live post so its URL stays the same.

