import { offeringId, type Service } from "../content";
import { approvalStages } from "./approval-stages";
import ServiceJourney from "./service-journey";
import WorkflowDemo from "./workflow-demo";
import styles from "./business-applications-page.module.css";

export default function BusinessApplicationsPage({ service, consultation }: { service: Service; consultation: string }) {
  const supporting = service.offerings.filter(({ title }) => !approvalStages.some(({ offering }) => offering === title));

  return (
    <div className={styles.page} data-business-apps-redesign>
      <header className={styles.hero}>
        <div className={`shell ${styles.heroLayout}`}>
          <div className={styles.heroCopy} data-service-enter>
            <p className={styles.eyebrow}>{service.eyebrow}</p>
            <h1>{service.heading}</h1>
            <p className={styles.lede}>{service.intro}</p>
            <div className={styles.actions}>
              <a href="#workflow-demo" className="pill pill-light">Try the workflow <span aria-hidden="true">↓</span></a>
              <a href="/#contact">{consultation}</a>
            </div>
          </div>
          <ol className={styles.heroFlow} aria-label="Equipment approval workflow" data-service-enter>
            {approvalStages.map(({ tool, asset, task }) => (
              <li key={tool}>
                <img src={`/legacy/assets/platforms/${asset}`} alt="" width="40" height="40" />
                <div><strong>{task}</strong><span>{tool}</span></div>
              </li>
            ))}
          </ol>
        </div>
      </header>

      <section className={`shell ${styles.audience}`} aria-labelledby="apps-audience" data-service-enter>
        <h2 id="apps-audience">{service.audienceTitle}</h2>
        <ul>{service.audience.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      <section className={styles.capabilities} aria-labelledby="apps-offerings">
        <div className="shell">
          <div className={styles.sectionIntro} data-service-enter>
            <h2 id="apps-offerings">{service.offeringsTitle}</h2>
            <p>{service.offeringsIntro}</p>
          </div>
          <div className={styles.workflow}>
            <div className={styles.demoColumn}>
              <h3 id="workflow-demo">Try an approval workflow</h3>
              <p>Follow a sample equipment request from submission to reporting.</p>
              <WorkflowDemo />
            </div>
            <div className={styles.stageNotes}>
              {approvalStages.map(({ tool, asset, offering }) => {
                const details = service.offerings.find(({ title }) => title === offering);
                return details && (
                  <article id={offeringId(service.slug, details.title)} key={tool} data-service-enter>
                    <img src={`/legacy/assets/platforms/${asset}`} alt="" width="36" height="36" />
                    <h3>{details.title}</h3>
                    <p>{details.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
          <div className={styles.supporting}>
            {supporting.map(({ title, text }) => (
              <article id={offeringId(service.slug, title)} key={title} data-service-enter>
                <h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.journey}><ServiceJourney service={service} /></div>

      <section className={`shell ${styles.deliverables}`} aria-labelledby="apps-deliverables" data-service-enter>
        <h2 id="apps-deliverables">{service.deliverablesTitle}</h2>
        <ul>{service.deliverables.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
      </section>

      <section className={`shell ${styles.questions}`} aria-labelledby="apps-faq">
        <h2 id="apps-faq" data-service-enter>Frequently asked questions</h2>
        <div data-service-enter>
          {service.faqs.map(({ question, answer }, index) => (
            <details key={question} name="service-faq" open={index === 0}>
              <summary>{question}<span aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="apps-closing">
        <div className="shell" data-service-enter>
          <h2 id="apps-closing">{service.closingTitle}</h2>
          <p>{service.closingText}</p>
          <a href="/#contact" className="pill pill-dark">{consultation}</a>
        </div>
      </section>
    </div>
  );
}
