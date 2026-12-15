import type { Metadata } from "next";
import { footerHtml, guideHtml, navigationHtml } from "../site-chrome";
import { serviceSections } from "./content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Explore ExpertLinx’s free consultation, ERP and CRM assessment, Microsoft licensing review, data migration, and support after go-live.",
  alternates: { canonical: "/our-services" },
};

export default function OurServicesPage() {
  const navigation = navigationHtml.replace('href="/our-services">View all services', 'href="/our-services" aria-current="page">View all services');

  return (
    <div id="top" className={styles.page}>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <div dangerouslySetInnerHTML={{ __html: navigation }} />

      <main id="main">
        <header className={styles.hero}>
          <div className={`shell ${styles.heroInner}`}>
            <div>
              <h1>Our Services</h1>
              <p>Get advice before you commit, move your data safely, and get support once your systems are live.</p>
              <a className="pill pill-dark" href="#free-consultation"><b aria-hidden="true">↓</b>Start with a free consultation</a>
            </div>
            <img src="/legacy/assets/expertlinx-about-team.jpg" width="1600" height="900" alt="Colleagues reviewing a cloud architecture diagram" />
          </div>
        </header>

        <div className={`shell ${styles.layout}`}>
          <aside className={styles.contents}>
            <nav aria-label="On this page">
              <p>On this page</p>
              <ul>
                {serviceSections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
              </ul>
            </nav>
          </aside>
          <div>
            {serviceSections.map((service) => (
              <section key={service.id} id={service.id} className={styles.service} aria-labelledby={`${service.id}-heading`} tabIndex={-1}>
                <header className={styles.serviceHead}>
                  <h2 id={`${service.id}-heading`}>{service.title}</h2>
                  <p>{service.intro}</p>
                  <a className="pill pill-light" href={`mailto:sales@expertlinx.com?subject=${encodeURIComponent(service.title)}`}><b aria-hidden="true">↗</b>{service.action}</a>
                </header>
                <div className={styles.serviceBody}>
                  <div>
                    <h3>What we cover</h3>
                    <dl className={styles.coverage}>
                      {service.coverage.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
                    </dl>
                  </div>
                  <div className={styles.deliverables}>
                    <h3>What you get</h3>
                    <ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                </div>
                <div className={styles.details}>
                  <details>
                    <summary>Who it’s for and what to prepare</summary>
                    <div className={styles.prepare}>
                      <div><h3>Who it’s for</h3><ul>{service.audience.map((item) => <li key={item}>{item}</li>)}</ul></div>
                      <div><h3>What we need from you</h3><ul>{service.requirements.map((item) => <li key={item}>{item}</li>)}</ul></div>
                    </div>
                  </details>
                  <details>
                    <summary>How it works</summary>
                    <ol className={styles.steps}>
                      {service.steps.map(({ title, text }) => <li key={title}><strong>{title}</strong><p>{text}</p></li>)}
                    </ol>
                  </details>
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <div dangerouslySetInnerHTML={{ __html: footerHtml }} />
      <div dangerouslySetInnerHTML={{ __html: guideHtml }} />
      <script src="/legacy/script.js?v=solutions-directory" defer />
    </div>
  );
}
