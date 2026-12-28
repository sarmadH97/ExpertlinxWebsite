import type { Metadata } from "next";
import CompanyPage, { CompanyPill } from "../company/company-page";
import styles from "../company/company.module.css";

export const metadata: Metadata = {
  title: "How we work",
  description: "Explore ExpertLinx’s seven delivery stages, from discovery and design through go-live and post-launch support.",
  alternates: { canonical: "/how-we-work" },
};

// The shared site script manages the carousel's DOM, as it did on the homepage.
const stageCarouselHtml = `
        <div class="stage-carousel" data-stage-carousel>
          <div class="stage-arc" aria-hidden="true" hidden></div>
          <div class="stage-details" id="stage-details">
            <p class="stage-count">Stage <span>01</span> of 07</p>
            <h3>Discovery</h3>
            <p class="stage-summary">Scope, gaps and integrations confirmed before build begins.</p>
            <ul class="stage-points">
              <li><b>Scope</b><span>What the project needs to deliver</span></li>
              <li><b>Gaps</b><span>What needs to change</span></li>
              <li><b>Integrations</b><span>Which systems need to connect</span></li>
            </ul>
          </div>
          <div class="carousel-controls stage-controls" hidden>
            <button type="button" data-stage-previous aria-label="Previous stage" aria-controls="stage-details">←</button>
            <div class="stage-dots" role="group" aria-label="Choose a delivery stage"></div>
            <button type="button" data-stage-next aria-label="Next stage" aria-controls="stage-details">→</button>
            <button type="button" data-stage-play aria-pressed="false">Pause</button>
          </div>
        </div>
      `;

const deliveryReviews = [
  ["Discovery", "We map your current workflows, define what the project should achieve and identify which systems need to connect.", "Review the scope, gaps and integration priorities."],
  ["Solution Design", "We turn the agreed requirements into a blueprint for how the solution will work.", "Walk through the blueprint and approve it before build starts."],
  ["Build and Configure", "We configure the platform and build integrations or custom features in sprints.", "See what was delivered at the end of each sprint and sign off before the next one."],
  ["Data Migration", "We map data from the old system and validate the results through a minimum of four migration runs.", "Check the migrated data and sign off before each run advances."],
  ["Testing and UAT", "We test in three layers, using your actual business processes to guide the scenarios.", "Have your team run its day-to-day workflows and review the results before launch."],
  ["Go-Live", "We work through a cutover checklist and prepare a rollback plan before go-live.", "Confirm readiness and give the go-ahead for cutover."],
  ["Hypercare", "We support your team after go-live while they settle in, then plan the handover to ongoing support.", "Review any open issues and confirm who to contact after handover."],
];

export default function HowWeWorkPage() {
  return (
    <CompanyPage route="how-we-work" label="How we work" title="Seven clear stages. Your sign-off at every one.">
      <section
        className="section process process-page-stages shell"
        aria-label="Seven delivery stages"
        dangerouslySetInnerHTML={{ __html: stageCarouselHtml }}
      />
      <section className={`shell ${styles.section}`} aria-labelledby="delivery-reviews">
        <h2 id="delivery-reviews">What happens at each stage</h2>
        <ol className={styles.deliveryReviews} role="list">
          {deliveryReviews.map(([title, work, review], index) => (
            <li key={title}>
              <div className={styles.deliveryStage}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{title}</h3><p>{work}</p></div>
              </div>
              <div className={styles.deliveryApproval}>
                <strong>Your review</strong>
                <p>{review}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className={`shell ${styles.section} ${styles.split} ${styles.feature}`} aria-labelledby="prepare-consultation">
        <h2 id="prepare-consultation">Before your first consultation</h2>
        <div className={styles.prose}>
          <ul className={styles.consultationList}>
            <li>A rough list of the systems you use today</li>
            <li>One workflow you’d like to improve</li>
            <li>Any deadline or dependency that affects your timing</li>
          </ul>
          <CompanyPill href="/company/contact#contact-form">Book a free consultation</CompanyPill>
        </div>
      </section>
    </CompanyPage>
  );
}
