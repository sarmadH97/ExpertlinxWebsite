import type { Metadata } from "next";
import { notFound } from "next/navigation";
import data from "../../solutions/content.json";
import SolutionsFrame, { SolutionsCta, SolutionsHero } from "../../solutions/solutions-frame";
import styles from "../../solutions/solutions.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return data.guides.map(({ slug }) => ({ slug })); }

function guideFor(slug: string) {
  return data.guides.find((guide) => guide.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = guideFor(slug);
  return { title: guide.title, description: guide.intro, alternates: { canonical: `/resources/${slug}` } };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = guideFor(slug);
  return (
    <SolutionsFrame>
      <SolutionsHero title={guide.title} intro={guide.intro} label="Must read">
        <a className="pill pill-light" href="/solutions#guides"><b aria-hidden="true">←</b>Back to guides</a>
      </SolutionsHero>
      <div className={`shell ${styles.detailLayout}`}>
        <article className={styles.article}>
          {guide.blocks.map(({ kind, text }, index) => kind === "h2" ? <h2 key={index}>{text}</h2> : <p key={index}>{text}</p>)}
        </article>
        <aside className={styles.detailSide} aria-label="More guides">
          <h2>More guides</h2>
          <ul>{data.guides.filter((item) => item.slug !== slug).map((item) => <li key={item.slug}><a href={`/resources/${item.slug}`}>{item.title}</a></li>)}</ul>
        </aside>
      </div>
      <SolutionsCta title={data.closingTitle} text={data.closingText} />
    </SolutionsFrame>
  );
}
