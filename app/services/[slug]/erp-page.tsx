import { offeringId, type Service } from "../content";
import { IntegrationDemo } from "./service-demos";
import ServiceJourney from "./service-journey";
import styles from "./erp-page.module.css";

const systems = [
  ["Business Central", "business-central.svg"],
  ["Dynamics 365", "dynamics.svg"],
  ["QuickBooks", "quickbooks.svg"],
  ["Acumatica", "acumatica.png"],
];

export default function ErpPage({ service, consultation }: { service: Service; consultation: string }) {
  return (
    <div className={styles.page} data-erp-redesign>
      <header className={styles.hero}>
        <div className="shell">
          <div className={styles.heroCopy} data-service-enter>
            <div><p className={styles.eyebrow}>{service.eyebrow}</p><h1>{service.heading}</h1></div>
            <div>
              <p className={styles.lede}>{service.intro}</p>
              <div className={styles.actions}>
                <a href="#integration-demo" className="pill pill-light">Try the sync demo <span aria-hidden="true">↓</span></a>
                <a href="/#contact">{consultation}</a>
              </div>
            </div>
          </div>
          <div className={styles.demo} data-service-enter><IntegrationDemo /></div>
          <ul className={styles.systems} aria-label="ERP and accounting systems">
            {systems.map(([name, file]) => (
              <li key={name}>
                <img src={`/legacy/assets/platforms/${file}`} alt={file === "acumatica.png" ? name : ""} width="30" height="24" />
                {file !== "acumatica.png" && name}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section className={`shell ${styles.audience}`} aria-labelledby="erp-audience" data-service-enter>
        <h2 id="erp-audience">{service.audienceTitle}</h2>
        <ul>{service.audience.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section className={styles.offerings} aria-labelledby="erp-offerings">
        <div className={`shell ${styles.offerLayout}`}>
          <div data-service-enter><h2 id="erp-offerings">{service.offeringsTitle}</h2><p>{service.offeringsIntro}</p></div>
          <div className={styles.offerList}>
            {service.offerings.map(({ title, text }) => (
              <article key={title} id={offeringId(service.slug, title)} data-service-enter>
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.journey}><ServiceJourney service={service} /></div>

      <section className={`shell ${styles.deliverables}`} aria-labelledby="erp-deliverables" data-service-enter>
        <h2 id="erp-deliverables">{service.deliverablesTitle}</h2>
        <ul>{service.deliverables.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
      </section>

      {service.related.length > 0 && (
        <section className={`shell ${styles.related}`} aria-labelledby="erp-related" data-service-enter>
          <h2 id="erp-related">Related work</h2>
          {service.related.map(({ title, text, href, action }) => (
            <article key={href}>
              <div><h3>{title}</h3><p>{text}</p></div>
              <a href={href}>{action ?? "See our work"} <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </section>
      )}

      <section className={`shell ${styles.questions}`} aria-labelledby="erp-faq">
        <h2 id="erp-faq" data-service-enter>Frequently asked questions</h2>
        <div data-service-enter>
          {service.faqs.map(({ question, answer }, index) => (
            <details key={question} name="service-faq" open={index === 0}>
              <summary>{question}<span aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="erp-closing">
        <div className="shell" data-service-enter>
          <h2 id="erp-closing">{service.closingTitle}</h2>
          <p>{service.closingText}</p>
          <a href="/#contact" className="pill pill-light">{consultation}</a>
        </div>
      </section>
    </div>
  );
}
