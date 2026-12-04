import { offeringId, type Service } from "../content";
import ServiceJourney from "./service-journey";
import styles from "./tenant-page.module.css";

const chapters = [
  { key: "identity", title: "Sign in securely", text: "Set up Entra ID, multi-factor authentication and access policies.", product: "Entra ID", asset: "entra.svg", offering: "Identity & access" },
  { key: "devices", title: "Enrol your devices", text: "Bring laptops and phones into Intune so your team can manage them from one place.", product: "Intune", asset: "intune.svg", offering: "Device management" },
  { key: "sharing", title: "Share files with the right people", text: "Organise Teams and SharePoint around how people work and what they need to access.", product: "Teams and SharePoint", asset: "teams.png", offering: "Teams & SharePoint" },
] as const;

function TenantScene({ chapter }: { chapter: (typeof chapters)[number] }) {
  return (
    <figure className={styles.scene} data-tenant-scene={chapter.key}>
      <figcaption><img src={`/legacy/assets/platforms/${chapter.asset}`} alt="" width="28" height="28" />{chapter.product}</figcaption>
      {chapter.key === "identity" && (
        <div className={styles.signIn}>
          <span className={styles.avatar} aria-hidden="true">✓</span>
          <strong>Verify your sign-in</strong>
          <div className={styles.signInSteps}>
            <span>User identity</span><span>Multi-factor authentication</span>
          </div>
          <span className={styles.annotation}>Check access before connecting</span>
        </div>
      )}
      {chapter.key === "devices" && (
        <div className={styles.inventory}>
          <div className={styles.deviceRow}><span className={styles.laptop} aria-hidden="true" /><strong>Work laptop</strong><span>Enrolled</span></div>
          <div className={styles.deviceRow}><span className={styles.phone} aria-hidden="true" /><strong>Work phone</strong><span>Enrolled</span></div>
          <span className={styles.annotation}>Manage policies from one place</span>
        </div>
      )}
      {chapter.key === "sharing" && (
        <div className={styles.sharing}>
          <div className={styles.workspace}><strong>Project workspace</strong><span>Team members</span></div>
          <div className={styles.files}><img src="/legacy/assets/platforms/sharepoint.png" alt="" width="24" height="24" /><div><strong>Shared documents</strong><span>Access limited to the project team</span></div></div>
          <span className={styles.annotation}>Keep file access tied to the team</span>
        </div>
      )}
    </figure>
  );
}

export default function TenantPage({ service, consultation }: { service: Service; consultation: string }) {
  const deliverables = service.deliverables.filter((item) => !item.endsWith("[confirm wording]"));

  return (
    <div className={styles.tenant} data-tenant-redesign>
      <header className={styles.hero}>
        <div className="shell">
          <div className={styles.heroText} data-service-enter>
            <p className={styles.eyebrow}>{service.eyebrow}</p>
            <h1>{service.heading}</h1>
            <p className={styles.lede}>{service.intro}</p>
            <div className={styles.actions}>
              <a href="/#contact" className="pill pill-dark">{consultation}</a>
              <a href="#tenant-guide" className="pill pill-light">Explore the tenant setup</a>
            </div>
          </div>
          <nav className={styles.productTrail} aria-label="Explore the Microsoft 365 setup" data-service-enter>
            {chapters.map((chapter) => (
              <a href={`#tenant-${chapter.key}`} key={chapter.key}>
                <img src={`/legacy/assets/platforms/${chapter.asset}`} alt="" width="45" height="45" />
                <div><strong>{chapter.product}</strong><span>{chapter.title}</span></div>
                <span className={styles.arrow} aria-hidden="true">↓</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className={`shell ${styles.guide}`} aria-labelledby="tenant-guide">
        <h2 id="tenant-guide" data-service-enter>From first sign-in to working together</h2>
        <div className={styles.chapters}>
          {chapters.map((chapter) => (
            <article id={`tenant-${chapter.key}`} key={chapter.key} data-service-enter>
              <div className={styles.chapterCopy}>
                <h3>{chapter.title}</h3>
                <p>{chapter.text}</p>
                <a href={`#${offeringId("microsoft-365", chapter.offering)}`} data-offering-link>{chapter.offering} <span aria-hidden="true">↗</span></a>
              </div>
              <TenantScene chapter={chapter} />
            </article>
          ))}
        </div>
      </section>

      <section className={styles.audience} aria-labelledby="tenant-audience">
        <div className={`shell ${styles.audienceLayout}`} data-service-enter>
          <h2 id="tenant-audience">{service.audienceTitle}</h2>
          <ul>{service.audience.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className={`shell ${styles.offerings}`} aria-labelledby="tenant-offerings">
        <div className={styles.sectionIntro} data-service-enter>
          <h2 id="tenant-offerings">{service.offeringsTitle}</h2>
          <p>{service.offeringsIntro}</p>
        </div>
        <div className={styles.offeringList} data-service-enter>
          {service.offerings.map(({ title, text }, index) => (
            <details key={title} id={offeringId(service.slug, title)} name="service-offering" data-service-offering open={index === 0}>
              <summary>{title}<span aria-hidden="true">↘</span></summary>
              <p>{text}</p>
            </details>
          ))}
        </div>
      </section>

      <div className={styles.journey}><ServiceJourney service={service} /></div>

      <section className={`shell ${styles.deliverables}`} aria-labelledby="tenant-deliverables" data-service-enter>
        <h2 id="tenant-deliverables">{service.deliverablesTitle}</h2>
        <ul>{deliverables.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
      </section>

      <section className={`shell ${styles.questions}`} aria-labelledby="tenant-faq">
        <h2 id="tenant-faq" data-service-enter>Frequently asked questions</h2>
        <div data-service-enter>
          {service.faqs.map(({ question, answer }, index) => (
            <details key={question} name="service-faq" open={index === 0}>
              <summary>{question}<span aria-hidden="true">↘</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="tenant-closing">
        <div className="shell" data-service-enter>
          <h2 id="tenant-closing">{service.closingTitle}</h2>
          <p>{service.closingText}</p>
          <a href="/#contact" className="pill pill-dark">{consultation}</a>
        </div>
      </section>
    </div>
  );
}
