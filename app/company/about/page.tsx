import type { Metadata } from "next";
import CompanyPage, { CompanyPill } from "../company-page";
import styles from "../company.module.css";

export const metadata: Metadata = {
  title: "About ExpertLinx",
  description: "Meet the Microsoft consultants and software engineers behind ExpertLinx’s Dynamics 365, cloud, and custom software work.",
  alternates: { canonical: "/company/about" },
};

const stats = [
  ["10+ years", "of Microsoft business applications experience"],
  ["50+", "projects delivered and supported"],
  ["Microsoft", "licensed partner for Dynamics 365 and licensing"],
  ["ExpenseLinx", "our own product, built and run in-house"],
];

const solutions = [
  ["Dynamics 365", "Microsoft’s business apps for sales, customer service and reporting, implemented and licensed by us.", "/services/dynamics-365"],
  ["Business Central", "Cloud ERP that runs finance, inventory, purchasing and projects in one system.", "/services/dynamics-365"],
  ["Azure & Cloud", "Secure hosting, data migration, integration and security on Microsoft Azure.", "/services/azure-infrastructure"],
  ["Office Infrastructure", "Microsoft 365, Windows devices and employee sign-in, set up and managed.", "/services/microsoft-365"],
  ["Custom Web & Mobile Apps", "Web apps, mobile apps and portals built around how your business works.", "/services/custom-software"],
  ["Odoo ERP", "Affordable ERP for startups and small businesses, fully implemented and licensed.", "/#service-odoo"],
  ["ExpenseLinx", "Our own expense management system, standalone or synced with your ERP.", "/#expenselinx"],
  ["Not sure where to start?", "Tell us what’s slowing you down and we’ll point you to the right solution.", "/our-services#free-consultation"],
];

const differences = [
  ["One partner", "Dynamics 365, licensing, cloud, Power Platform, custom apps and Odoo from one team."],
  ["Senior people throughout", "The consultants who scope your project are the people who build it and support it after go-live."],
  ["Your sign-off at every stage", "Seven clear delivery stages, each with your approval before work moves forward."],
  ["We build our own software", "We designed, built and run ExpenseLinx, so we know what it takes to keep a system working long after launch."],
];

const values = [
  ["Honest advice", "We recommend what fits, even when that’s the smaller option."],
  ["Clear scope", "You know what’s included and what it costs before work starts."],
  ["Built to last", "Solutions your team can run, documented and supported."],
  ["Close support", "We stay with you after go-live."],
];

const clients = [
  ["Inner City Health Associates, Toronto", "Healthcare · Business Central", "icha-logo.png", "work-icha"],
  ["Diamond Architectural Openings, Markham", "Manufacturing · Business Central", "diamond-architectural-logo.png", "work-distribution"],
  ["Nomad Nexus", "Customer service · Dynamics 365", "nomad-nexus-logo.png", "work-nomad"],
];

const stages = ["Discovery", "Solution Design", "Build and Configure", "Data Migration", "Testing and UAT", "Go-Live", "Hypercare"];

export default function AboutPage() {
  return (
    <CompanyPage route="about" label="About us" title="A Microsoft licensed partner for growing businesses."
      intro="ExpertLinx helps businesses replace disconnected tools with connected Microsoft solutions, and builds the software they can’t buy off the shelf. We implement and license Dynamics 365, look after data, cloud and office infrastructure, build custom web and mobile apps, and implement Odoo ERP for smaller businesses and startups."
      image={{ src: "/legacy/assets/expertlinx-home-workshop.jpg", alt: "Colleagues collaborating in an office workshop" }}
      actions={<><CompanyPill href="/company/contact">Talk to a specialist</CompanyPill><CompanyPill href="/#capabilities" light>Explore our solutions</CompanyPill></>}>
      <ul className={`shell ${styles.stats}`} aria-label="ExpertLinx at a glance">
        {stats.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}
      </ul>
      <section className={`shell ${styles.section} ${styles.split}`} aria-labelledby="who-we-are">
        <div><p className={styles.label}>Who we are</p><h2 id="who-we-are">Consultants and engineers on one team.</h2></div>
        <div className={styles.prose}>
          <p>Our consultants pair deep Dynamics 365 ERP and CRM experience with strong software engineering. That means we can implement proven Microsoft solutions and build what your business needs beyond them, without handing you over to another supplier.</p>
          <p>We keep teams small and senior. The people who scope your project are the people who build it, migrate your data, train your team and support you after go-live.</p>
          <p>We also design, build and run our own product, ExpenseLinx. Running software every day keeps us honest about what it takes to deliver systems that last.</p>
        </div>
      </section>
      <section className={`shell ${styles.section}`} aria-labelledby="company-solutions">
        <p className={styles.label}>What we do</p><h2 id="company-solutions">Everything your business runs on.</h2>
        <div className={styles.tiles}>{solutions.map(([title, text, href]) => <a className={styles.tile} href={href} key={title}><h3>{title} <span aria-hidden="true">↗</span></h3><p>{text}</p></a>)}</div>
      </section>
      <section className={`shell ${styles.section}`} aria-labelledby="why-expertlinx">
        <h2 id="why-expertlinx">What makes us different.</h2>
        <div className={styles.tiles}>{differences.map(([title, text]) => <article className={styles.tile} key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className={`shell ${styles.section} ${styles.feature}`} aria-labelledby="company-approach">
        <p className={styles.label}>How we work</p><h2 id="company-approach">Seven stages. Your sign-off at every one.</h2>
        <p>Discovery to Hypercare, with a signed blueprint before build, validated data migration and a rollback plan before go-live.</p>
        <ol className={styles.stages}>{stages.map((stage) => <li key={stage}>{stage}</li>)}</ol>
        <CompanyPill href="/#approach" light>See how we work</CompanyPill>
      </section>
      <section className={`shell ${styles.section}`} aria-labelledby="company-clients">
        <p className={styles.label}>Client success</p><h2 id="company-clients">Live in production, and still supported by us.</h2>
        <div className={`${styles.tiles} ${styles.clientTiles}`}>
          {clients.map(([title, text, logo, anchor]) => <a className={styles.tile} href={`/#${anchor}`} key={anchor}><img src={`/legacy/assets/${logo}`} alt="" loading="lazy" /><h3>{title}</h3><p>{text}</p></a>)}
        </div>
      </section>
      <section className={`shell ${styles.section}`} aria-labelledby="company-values">
        <p className={styles.label}>Our values</p><h2 id="company-values">How we treat every project.</h2>
        <div className={styles.tiles}>{values.map(([title, text]) => <article className={styles.tile} key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className={`shell ${styles.section} ${styles.callout}`}>
        <div><h2>Let’s talk about your business</h2><p>Tell us what’s slowing you down and a specialist will suggest a practical first step.</p></div>
        <CompanyPill href="/company/contact" light>Book a free consultation</CompanyPill>
      </section>
    </CompanyPage>
  );
}
