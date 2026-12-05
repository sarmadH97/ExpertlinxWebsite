import { offeringId, type Service } from "../content";
import SoftwareWalkthrough from "./software-walkthrough";
import styles from "./custom-software-page.module.css";

const offeringMarks = ["▦", "↗", "⟳", "☁", "✧", "+"];

function BriefText({ text }: { text: string }) {
  const pending = text.match(/\[([^\]]+)\]$/);
  return pending ? <span className={styles.pending}>[{pending[1]}]</span> : text;
}

export default function CustomSoftwarePage({ service, consultation }: { service: Service; consultation: string }) {
  return (
    <div className={styles.page} data-custom-software-redesign>
      <header className={styles.hero}>
        <div className={`shell ${styles.heroLayout}`}>
          <div className={styles.heroCopy} data-service-enter>
            <p className={styles.eyebrow}>{service.eyebrow}</p>
            <h1>{service.heading}</h1>
            <p>{service.intro}</p>
            <div className={styles.actions}>
              <a href="/#contact" className="pill pill-dark">{consultation}</a>
              <a href="#software-showcase">Explore the walkthrough <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div data-service-enter><SoftwareWalkthrough /></div>
        </div>
      </header>

      <section className={`shell ${styles.audience}`} aria-labelledby="custom-software-audience">
        <h2 id="custom-software-audience" data-service-enter>{service.audienceTitle}</h2>
        <ul>{service.audience.map((item) => <li key={item} data-service-enter>{item}</li>)}</ul>
      </section>

      <section className={styles.offerings} aria-labelledby="custom-software-offerings">
        <div className="shell">
          <div className={styles.sectionHeading} data-service-enter>
            <h2 id="custom-software-offerings">{service.offeringsTitle}</h2>
            <p>{service.offeringsIntro}</p>
          </div>
          <div className={styles.offerList}>
            {service.offerings.map(({ title, text }, index) => (
              <article key={title} id={offeringId(service.slug, title)} data-service-enter>
                <span aria-hidden="true">{offeringMarks[index]}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`shell ${styles.process}`} aria-labelledby="custom-software-process">
        <h2 id="custom-software-process" data-service-enter>{service.processTitle}</h2>
        <ol>
          {service.steps.map(({ title, text }, index) => (
            <li key={title} data-service-enter>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {service.related.map(({ title, text, href, action }) => (
        <article className={`shell ${styles.caseStudy}`} key={href} aria-label="Related work" data-service-enter>
          <div className={styles.caseArt} aria-hidden="true">
            <span>ExpenseLinx</span><i /><i /><i />
          </div>
          <div className={styles.caseCopy}>
            <p className={styles.eyebrow}>Related work</p>
            <h2>{title}</h2>
            <p>{text}</p>
            <a className="pill pill-light" href={href}>{action ?? "See our work"} <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      ))}

      <section className={`shell ${styles.deliverables}`} aria-labelledby="custom-software-deliverables" data-service-enter>
        <h2 id="custom-software-deliverables">{service.deliverablesTitle}</h2>
        <ul>{service.deliverables.map((item) => (
          <li key={item}><span aria-hidden="true">✓</span><BriefText text={item} /></li>
        ))}</ul>
      </section>

      <section className={`shell ${styles.faq}`} aria-labelledby="custom-software-faq">
        <h2 id="custom-software-faq" data-service-enter>Frequently asked questions</h2>
        <div data-service-enter>
          {service.faqs.map(({ question, answer }, index) => (
            <details key={question} name="service-faq" open={index === 0}>
              <summary>{question}<span aria-hidden="true">+</span></summary>
              <p><BriefText text={answer} /></p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="custom-software-closing">
        <div className="shell" data-service-enter>
          <h2 id="custom-software-closing">{service.closingTitle}</h2>
          <p>{service.closingText}</p>
          <a href="/#contact" className="pill pill-dark">{consultation}</a>
        </div>
      </section>
    </div>
  );
}
