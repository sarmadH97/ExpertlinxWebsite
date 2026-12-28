import type { Metadata } from "next";
import { clientStories } from "../client-stories";
import CompanyPage, { CompanyPill } from "../company-page";
import styles from "../company.module.css";

export const metadata: Metadata = {
  title: "Clients and project work",
  description: "See how ExpertLinx helped Inner City Health Associates, Diamond Architectural Openings and Nomad Nexus with Dynamics 365.",
  alternates: { canonical: "/company/clients" },
};

export default function ClientsPage() {
  return (
    <CompanyPage route="clients" label="Clients" title="Client stories"
      intro="See what ExpertLinx delivered for three organisations in healthcare, manufacturing and customer service.">
      <div className={`shell ${styles.section} ${styles.clientStories}`}>
        {clientStories.map(({ id, name, sector, logo, challenge, work, result }) => (
          <article className={styles.clientStory} key={id} id={id} aria-labelledby={`${id}-heading`}>
            <header>
              <img src={`/legacy/assets/${logo}`} width="145" height="72" alt="" loading="lazy" />
              <p className={styles.label}>{sector}</p>
              <h2 id={`${id}-heading`}>{name}</h2>
            </header>
            <dl>
              <div><dt>The challenge</dt><dd>{challenge}</dd></div>
              <div><dt>What we delivered</dt><dd>{work}</dd></div>
              <div><dt>The result</dt><dd>{result}</dd></div>
            </dl>
          </article>
        ))}
      </div>
      <section className={`shell ${styles.section} ${styles.callout}`}>
        <div><h2>Talk through a similar project</h2><p>Tell us what your team uses today and what you’d like to improve.</p></div>
        <CompanyPill href="/company/contact" light>Contact us</CompanyPill>
      </section>
    </CompanyPage>
  );
}
