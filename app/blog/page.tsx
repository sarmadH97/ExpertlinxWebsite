import type { Metadata } from "next";
import SolutionsFrame from "../solutions/solutions-frame";
import guidesData from "../solutions/content.json";
import { displayPostDate, readPublishedPosts } from "./posts";
import styles from "./blog.module.css";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles from ExpertLinx on Microsoft business applications, ERP, licensing, and cloud projects.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = readPublishedPosts();
  return (
    <SolutionsFrame>
      <header className={styles.hero}>
        <div className="shell">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Blog</span></nav>
          <h1>ExpertLinx Blog</h1>
          <p>Articles on ERP, Microsoft business applications, licensing, and cloud projects.</p>
        </div>
      </header>
      {posts.length > 0 && (
        <section className={`shell ${styles.section}`} aria-labelledby="latest-posts">
          <h2 id="latest-posts">Latest articles</h2>
          <div className={styles.cards}>
            {posts.map(({ slug, title, summary, date }) => (
              <article className={styles.card} key={slug}>
                <time dateTime={date}>{displayPostDate(date)}</time>
                <h3><a href={`/blog/${slug}`}>{title}</a></h3>
                <p>{summary}</p>
              </article>
            ))}
          </div>
        </section>
      )}
      <section className={`shell ${styles.section}`} aria-labelledby="blog-guides">
        <h2 id="blog-guides">Guides to help you decide</h2>
        {posts.length === 0 && <p className={styles.intro}>Our first blog articles are on the way. In the meantime, explore these four guides.</p>}
        <div className={styles.cards}>
          {guidesData.guides.map(({ slug, title, intro }) => (
            <article className={styles.card} key={slug}><h3><a href={`/resources/${slug}`}>{title}</a></h3><p>{intro}</p></article>
          ))}
        </div>
      </section>
    </SolutionsFrame>
  );
}
