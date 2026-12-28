"use client";

import { useState } from "react";
import styles from "./talk-to-us.module.css";

const topics = [
  { title: "Explore solutions", reply: "Browse our Microsoft, cloud and custom software services to see what fits your project.", action: "View solutions", href: "/solutions" },
  { title: "Book a free consultation", reply: "Tell us about your project and the systems your team uses. An ExpertLinx specialist can help you work out a first step.", action: "Open the contact form", href: "/company/contact#contact-form" },
  { title: "Get help after go-live", reply: "See what support covers, from everyday user questions to updates and ongoing improvements.", action: "View support options", href: "/our-services#support-after-go-live" },
] as const;

export default function TalkToUs() {
  const [selected, setSelected] = useState<number | null>(null);
  const topic = selected === null ? null : topics[selected];

  return (
    <>
      <button className={styles.launcher} type="button" popoverTarget="expertlinx-talk">
        <span>Talk to us</span><span className={styles.launcherIcon} aria-hidden="true">↗</span>
      </button>
      <aside id="expertlinx-talk" className={styles.panel} popover="auto" aria-labelledby="expertlinx-talk-title">
        <header className={styles.header}>
          <h2 id="expertlinx-talk-title">Talk to ExpertLinx</h2>
          <button type="button" popoverTarget="expertlinx-talk" popoverTargetAction="hide" aria-label="Close Talk to us">×</button>
        </header>
        <div className={styles.conversation}>
          <p className={styles.message}>Hi! Choose a topic and we’ll point you in the right direction.</p>
          <ul className={styles.options}>
            {topics.map(({ title }, index) => (
              <li key={title}><button type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{title}</button></li>
            ))}
          </ul>
          <div className={styles.reply} aria-live="polite">
            {topic && <><p className={styles.message}>{topic.reply}</p><a className={styles.action} href={topic.href}>{topic.action} <span aria-hidden="true">↗</span></a></>}
          </div>
          <a className={styles.phone} href="tel:+12892050570">Call +1 289 205 0570</a>
        </div>
      </aside>
    </>
  );
}
