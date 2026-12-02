import { offeringId } from "../content";
import styles from "./service-showcases.module.css";

const tenantSteps = [
  { title: "Sign in securely", text: "Set up Entra ID, multi-factor authentication and access policies.", tool: "Entra ID", examples: ["User identity", "MFA", "Conditional access"], offering: "Identity & access" },
  { title: "Enrol your devices", text: "Bring laptops and phones into Intune so your team can manage them from one place.", tool: "Intune", examples: ["Device enrolment", "Policy settings"], offering: "Device management" },
  { title: "Share files with the right people", text: "Organise Teams and SharePoint around how people work and what they need to access.", tool: "Teams and SharePoint", examples: ["Team spaces", "File permissions"], offering: "Teams & SharePoint" },
];

export function TenantGuide() {
  return (
    <section className={styles.tenant} aria-labelledby="tenant-guide">
      <h2 id="tenant-guide">From first sign-in to working together</h2>
      <div className={styles.tenantRows}>
        {tenantSteps.map(({ title, text, tool, examples, offering }) => (
          <article key={title}>
            <div>
              <h3>{title}</h3><p>{text}</p>
              <a href={`#${offeringId("microsoft-365", offering)}`} data-offering-link>{offering}</a>
            </div>
            <div className={styles.tenantPanel}>
              <strong>{tool}</strong>
              <ul>{examples.map((example) => <li key={example}>{example}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SoftwareShowcase() {
  return (
    <section className={styles.portfolio} aria-labelledby="software-showcase">
      <div className={styles.productConcept}>
        <div className={styles.conceptHeader}><span>Illustrative design</span><strong>Customer portal</strong></div>
        <div className={styles.portalBody}>
          <div><strong>Requests</strong><span>Documents</span><span>Account</span></div>
          <div>
            <h3>Recent requests</h3>
            <ul><li><span>Delivery update</span><b>In progress</b></li><li><span>Account documents</span><b>Ready</b></li></ul>
          </div>
        </div>
      </div>
      <article className={styles.portfolioCopy} id="software-showcase">
        <h2>ExpenseLinx</h2>
        <p>ExpertLinx designed, built and runs its own expense management platform, with multi-level approvals, live budget tracking and GL mapping.</p>
        <a href="/#expenselinx">Explore ExpenseLinx</a>
      </article>
    </section>
  );
}
