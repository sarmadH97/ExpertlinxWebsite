import type { Metadata } from "next";
import { notFound } from "next/navigation";
import data from "../content.json";
import SolutionsFrame, { SolutionsCta, SolutionsHero } from "../solutions-frame";
import styles from "../solutions.module.css";

type Props = { params: Promise<{ slug: string }> };

const items = data.sections.flatMap((section) => section.items.map((item) => ({ ...item, section })));
const related: Record<string, { href: string; label: string }> = {
  "dynamics-365": { href: "/services/dynamics-365", label: "Dynamics Business Systems" },
  "azure-cloud": { href: "/services/azure-infrastructure", label: "Azure Infrastructure" },
  "data-integration": { href: "/services/erp-integration", label: "Software Development & ERP Integration" },
  "data-migration": { href: "/our-services#data-migration", label: "Data Migration service" },
  "microsoft-licensing": { href: "/our-services#licensing-review", label: "Microsoft licensing review" },
  "power-platform": { href: "/services/business-applications", label: "Business Applications" },
  more: { href: "/services/microsoft-365", label: "Microsoft 365 Tenants" },
  "custom-apps": { href: "/services/custom-software", label: "Custom Web & Software Solutions" },
  "add-ons": { href: "/#expenselinx", label: "ExpenseLinx dashboard" },
};

export const dynamicParams = false;
export function generateStaticParams() { return items.map(({ slug }) => ({ slug })); }

function solutionFor(slug: string) {
  return items.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = solutionFor(slug);
  return { title: item.title, description: item.summary, alternates: { canonical: `/solutions/${slug}` } };
}

export default async function SolutionDetail({ params }: Props) {
  const { slug } = await params;
  const item = solutionFor(slug);
  const nextLink = related[slug] ?? related[item.section.id];
  return (
    <SolutionsFrame>
      <SolutionsHero title={item.title} intro={item.summary} label={item.section.title}>
        <a className="pill pill-light" href={`/solutions#${item.section.id}`}><b aria-hidden="true">←</b>Back to {item.section.title}</a>
      </SolutionsHero>
      <div className={`shell ${styles.detailLayout}`}>
        <section className={styles.article}>
          <h2>Overview</h2><p>{item.intro}</p>
          <h2>Key benefits</h2><ul>{item.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
        </section>
        <aside className={styles.detailSide} aria-label="Scope">
          <h2>What’s included</h2><p>{item.included}</p>
          <h2>Best for</h2><p>{item.audience}</p>
          {nextLink && <a href={nextLink.href}>{nextLink.label} <span aria-hidden="true">↗</span></a>}
        </aside>
      </div>
      <SolutionsCta title={data.closingTitle} text={data.closingText} />
    </SolutionsFrame>
  );
}
