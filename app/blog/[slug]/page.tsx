import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SolutionsFrame from "../../solutions/solutions-frame";
import { displayPostDate, readPublishedPosts, renderPost } from "../posts";
import styles from "../blog.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return readPublishedPosts().map(({ slug }) => ({ slug })); }

function postFor(slug: string) {
  return readPublishedPosts().find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = postFor(slug);
  const url = `/blog/${slug}`;
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title: post.title, description: post.summary, url, publishedTime: post.date },
    twitter: { card: "summary", title: post.title, description: post.summary },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = postFor(slug);
  return (
    <SolutionsFrame>
      <header className={styles.hero}>
        <div className="shell">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/blog">Blog</a></nav>
          <p className={styles.byline}>{post.author && <span>{post.author} · </span>}<time dateTime={post.date}>{displayPostDate(post.date)}</time></p>
          <h1>{post.title}</h1><p>{post.summary}</p>
        </div>
      </header>
      <article className={`shell ${styles.article}`} dangerouslySetInnerHTML={{ __html: renderPost(post.body) }} />
      <div className={`shell ${styles.back}`}><a href="/blog">← Back to Blog</a></div>
    </SolutionsFrame>
  );
}
