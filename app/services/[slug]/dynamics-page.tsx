import { offeringId, type Service } from "../content";
import DynamicsClientWork from "./dynamics-client-work";
import DynamicsStory from "./dynamics-story";
import ServiceJourney from "./service-journey";
import styles from "./dynamics-page.module.css";

export default function DynamicsPage({ service, consultation }: { service: Service; consultation: string }) {
  return (
    <div className={styles.dynamics} data-dynamics-redesign>
      <header className={styles.hero}>
        <div className={`shell ${styles.heroLayout}`}>
          <div className={styles.heroCopy} data-service-enter>
            <p className={styles.eyebrow}>
              <img src="/legacy/assets/platforms/dynamics.svg" alt="" width="25" height="25" />
              {service.eyebrow}
            </p>
            <h1>{service.heading}</h1>
            <p>{service.intro}</p>
            <div className={styles.actions}>
              <a className="pill pill-dark" href="/#contact">{consultation}</a>
              <a className={styles.textLink} href="#dynamics-client-work">See our work <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className={styles.heroDemo} data-service-enter><DynamicsStory /></div>
        </div>
        <nav className={`shell ${styles.jumpLinks}`} aria-label="On this page">
          <a href="#dynamics-client-work">Client work</a>
          <a href="#dynamics-offerings">Capabilities</a>
          <a href="#service-journey-title">Project stages</a>
          <a href="#dynamics-faq">FAQs</a>
        </nav>
      </header>

      <DynamicsClientWork items={service.related} />

      <section className={`shell ${styles.audience}`} aria-labelledby="dynamics-audience" data-service-enter>
        <h2 id="dynamics-audience">{service.audienceTitle}</h2>
        <ul>
          {service.audience.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className={styles.offerings} id="dynamics-offerings" aria-labelledby="dynamics-offerings-title">
        <div className="shell">
          <div className={styles.sectionIntro} data-service-enter>
            <h2 id="dynamics-offerings-title">{service.offeringsTitle}</h2>
            <p>{service.offeringsIntro}</p>
          </div>
          <div className={styles.offeringGrid}>
            {service.offerings.map(({ title, text }) => (
              <article key={title} id={offeringId(service.slug, title)} data-service-enter>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.journey}><ServiceJourney service={service} /></div>

      <section className={`shell ${styles.deliverables}`} aria-labelledby="dynamics-deliverables" data-service-enter>
        <h2 id="dynamics-deliverables">{service.deliverablesTitle}</h2>
        <ul>
          {service.deliverables.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}
        </ul>
      </section>

      <section className={`shell ${styles.questions}`} id="dynamics-faq" aria-labelledby="dynamics-faq-title">
        <h2 id="dynamics-faq-title" data-service-enter>Frequently asked questions</h2>
        <div className={styles.answers} data-service-enter>
          {service.faqs.map(({ question, answer }, index) => (
            <details key={question} name="service-faq" open={index === 0}>
              <summary>{question}<span aria-hidden="true" /></summary>
              <p>{answer.includes("ERP Integration service")
                ? <>Usually, yes. See our <a href="/services/erp-integration">ERP Integration service</a> for how we connect Business Central to other tools.</>
                : answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={`shell ${styles.closing}`} aria-labelledby="dynamics-closing" data-service-enter>
        <h2 id="dynamics-closing">{service.closingTitle}</h2>
        <p>{service.closingText}</p>
        <a className="pill pill-light" href="/#contact">{consultation}</a>
      </section>
    </div>
  );
}
