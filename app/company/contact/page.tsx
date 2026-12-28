import type { Metadata } from "next";
import CompanyPage, { CompanyPill } from "../company-page";
import ContactForm from "./contact-form";
import styles from "../company.module.css";

export const metadata: Metadata = {
  title: "Contact ExpertLinx",
  description: "Contact ExpertLinx to arrange a free consultation, ask about your Microsoft licences, or discuss your business systems.",
  alternates: { canonical: "/company/contact" },
};

const nextSteps = [
  ["We read your message", "A specialist reviews what you’ve told us."],
  ["We arrange a call", "A short call to understand your goals and systems."],
  ["You get a practical next step", "We suggest a first step you can act on after the call."],
];

const questions = [
  ["Is the first consultation free?", "Yes. The first conversation is free and there’s no obligation."],
  ["What should we prepare?", "A rough idea of what’s slowing you down and which systems you use today is plenty."],
  ["Can we buy licences on their own?", "Yes. You can buy Microsoft or Odoo licences from us without an implementation project."],
];

export default function ContactPage() {
  return (
    <CompanyPage route="contact" label="Contact" title="Talk to a specialist."
      intro="Tell us what’s slowing you down. A specialist will get back to you to arrange a call.">
      <div className={`shell ${styles.section} ${styles.contactGrid}`}>
        <ContactForm formId={process.env.FORMSPREE_FORM_ID} />
        <aside className={styles.contactAside} aria-label="Contact details and next steps">
          <dl className={styles.contactDetails}>
            <div><dt>Email</dt><dd><a href="mailto:sales@expertlinx.com">sales@expertlinx.com</a></dd></div>
            <div><dt>Phone</dt><dd><a href="tel:+12892050570">+1 289 205 0570</a></dd></div>
            <div><dt>LinkedIn</dt><dd><a href="https://www.linkedin.com/company/expertlinx/">ExpertLinx on LinkedIn</a></dd></div>
            <div><dt>Location</dt><dd>Ontario, Canada</dd></div>
          </dl>
          <button className={`pill pill-light ${styles.contactGuide}`} type="button" data-open-guide hidden>
            <b aria-hidden="true">↗</b>Find the right fit
          </button>
          <section className={styles.contactNext} aria-labelledby="next-steps">
            <h2 id="next-steps">What happens next</h2>
            <ol>{nextSteps.map(([title, text]) => <li key={title}><strong>{title}</strong><p>{text}</p></li>)}</ol>
          </section>
          <div><CompanyPill href="/company/clients" light>Read our client stories</CompanyPill></div>
        </aside>
      </div>
      <section className={`shell ${styles.section} ${styles.split}`} aria-labelledby="contact-questions">
        <h2 id="contact-questions">Before you get in touch</h2>
        <div className={styles.questions}>
          {questions.map(([question, answer], index) => <details key={question} name="contact-faq" open={index === 0}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </section>
    </CompanyPage>
  );
}
