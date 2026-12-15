import type { Metadata } from "next";
import data from "./content.json";
import SolutionsFrame, { SolutionsCta, SolutionsHero } from "./solutions-frame";
import styles from "./solutions.module.css";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Explore ExpertLinx solutions for Dynamics 365, Azure, Power Platform, office infrastructure, custom apps, ExpenseLinx and Odoo ERP.",
  alternates: { canonical: "/solutions" },
};

const icons: Record<string, string> = {
  "dynamics-365": "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  "azure-cloud": "M6 18a4 4 0 1 1 .8-7.9 6 6 0 0 1 11.6 1.4A3.3 3.3 0 0 1 18 18H6z",
  "power-platform": "m13 2-8 12h6l-1 8 9-12h-6z",
  more: "M4 21V6h11v15M15 11h5v10M2 21h20M8 10h3M8 14h3M8 18h3",
  "custom-apps": "m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16",
  "add-ons": "M4 4h5a3 3 0 0 1 6 0h5v5a3 3 0 0 0 0 6v5h-5a3 3 0 0 0-6 0H4v-5a3 3 0 0 0 0-6z",
  "odoo-erp": "m12 3 9 5v8l-9 5-9-5V8zm-9 5 9 5 9-5m-9 5v8",
};

export default function SolutionsPage() {
  return (
    <SolutionsFrame>
      <SolutionsHero title={data.title} intro={data.intro}>
        <a className="pill pill-dark" href="/company/contact"><b aria-hidden="true">↗</b>Book a free consultation</a>
      </SolutionsHero>
      <nav className={`shell ${styles.jump}`} aria-label="Solution categories">
        {data.sections.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
      </nav>
      {data.sections.map(({ id, title, intro, items }) => (
        <section key={id} id={id} tabIndex={-1} className={`shell ${styles.section}`} aria-labelledby={`${id}-title`}>
          <header className={styles.sectionHead}>
            <span className={styles.icon} aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"><path d={icons[id]} /></svg></span>
            <div><h2 id={`${id}-title`}>{title}</h2><p>{intro}</p></div>
          </header>
          {id === "add-ons" && <figure className={styles.dashboard}><img src="/legacy/assets/expenselinx-app-dashboard.webp" width="1568" height="774" alt="ExpenseLinx dashboard with expense requests and spending summaries" loading="lazy" /></figure>}
          <div className={styles.cards}>
            {items.map((item) => (
              <article className={styles.card} key={item.slug}>
                <h3>{item.title}</h3><p>{item.summary}</p>
                <a href={`/solutions/${item.slug}`} aria-label={`Learn more about ${item.title}`}>Learn more <span aria-hidden="true">↗</span></a>
                <details>
                  <summary>Benefits and scope</summary>
                  <p>{item.intro}</p>
                  <ul>{item.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
                  <dl><dt>What’s included</dt><dd>{item.included}</dd><dt>Best for</dt><dd>{item.audience}</dd></dl>
                </details>
              </article>
            ))}
          </div>
        </section>
      ))}
      <section id="guides" className={`shell ${styles.section}`} aria-labelledby="guides-title">
        <p className={styles.label}>Must read</p><h2 id="guides-title">Guides to help you decide</h2>
        <div className={styles.cards}>
          {data.guides.map(({ slug, title, intro }) => <article className={styles.card} key={slug}><h3>{title}</h3><p>{intro}</p><a href={`/resources/${slug}`}>Read the guide <span aria-hidden="true">↗</span></a></article>)}
        </div>
      </section>
      <SolutionsCta title={data.closingTitle} text={data.closingText} />
    </SolutionsFrame>
  );
}
