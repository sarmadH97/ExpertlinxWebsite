import type { Metadata } from "next";
import CompanyPage, { CompanyPill } from "../company-page";
import styles from "../company.module.css";

export const metadata: Metadata = {
  title: "Careers at ExpertLinx",
  description: "Explore the work, skills, and hiring process at ExpertLinx, and send us your CV.",
  alternates: { canonical: "/company/careers" },
};

const benefits = [
  ["Real ownership", "See projects through from the first workshop to life after go-live."],
  ["Varied work", "Dynamics 365, Power Platform, Azure, Microsoft 365, Odoo, custom software and our own product."],
  ["Work with clients", "Talk directly with the people who use what you build."],
  ["Learn across the stack", "Grow your skills across Microsoft business applications and software engineering."],
];

const roles = [
  ["Dynamics 365 functional consultants", "Business Central and CRM"],
  ["Technical consultants and developers", "Business Central extensions, Power Platform and integrations"],
  ["Software engineers", "Web and mobile applications on Azure"],
  ["Cloud and Microsoft 365 engineers", "Azure, Entra ID, Intune and security"],
  ["Project managers", "Running projects through our seven delivery stages"],
  ["Odoo consultants", "Implementation for small businesses and startups"],
];

export default function CareersPage() {
  return (
    <CompanyPage route="careers" label="Careers" title="Do your best work on projects that matter."
      intro="Join a focused team of Microsoft consultants and software engineers who see projects through, from the first workshop to long after go-live."
      image={{ src: "/legacy/assets/expertlinx-collaboration.png", alt: "Two people reviewing a technology plan together" }}>
      <section className={`shell ${styles.section}`} aria-labelledby="why-work-with-us">
        <h2 id="why-work-with-us">Why work with us</h2>
        <div className={styles.tiles}>{benefits.map(([title, text]) => <article className={styles.tile} key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className={`shell ${styles.section} ${styles.feature}`} aria-labelledby="current-openings">
        <h2 id="current-openings">Current openings</h2>
        <p>There are no open roles listed right now. We’re always happy to hear from experienced people. Send your CV and a short note about the work you enjoy to <a href="mailto:careers@expertlinx.com">careers@expertlinx.com</a>.</p>
        <CompanyPill href="mailto:careers@expertlinx.com?subject=Career%20enquiry">Send your CV</CompanyPill>
      </section>
      <section className={`shell ${styles.section}`} aria-labelledby="skills">
        <h2 id="skills">The skills we look for</h2>
        <div className={`${styles.tiles} ${styles.clientTiles}`}>{roles.map(([title, text]) => <article className={styles.tile} key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className={`shell ${styles.section} ${styles.feature}`} aria-labelledby="hiring-process">
        <p className={styles.label}>Hiring process</p><h2 id="hiring-process">Simple and respectful of your time.</h2>
        <p>We keep the process short and let you know where you stand at every step.</p>
        <ol className={styles.stages}>{["Apply", "Introductory call", "Technical conversation", "Meet the team", "Offer"].map((stage) => <li key={stage}>{stage}</li>)}</ol>
      </section>
      <section className={`shell ${styles.section} ${styles.callout}`}>
        <h2>Know someone who’d fit? Tell them about us.</h2>
        <CompanyPill href="mailto:careers@expertlinx.com?subject=Career%20referral" light>Get in touch about a referral</CompanyPill>
      </section>
    </CompanyPage>
  );
}
