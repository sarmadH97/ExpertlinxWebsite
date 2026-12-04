"use client";

import { useState } from "react";
import styles from "./azure-walkthrough.module.css";

const chapters = [
  {
    name: "Foundations",
    description: "The bot takes the workload requirements to the landing zone, where subscriptions, networks and policies are set before resources are deployed.",
    cargo: "plan",
    nodes: [
      { title: "Requirements", detail: "Workloads and locations" },
      { title: "Landing zone", detail: "Subscriptions and networks" },
      { title: "Azure resources", detail: "Policies in place" },
    ],
  },
  {
    name: "Migration",
    description: "Follow one workload to the Azure pilot. It pauses for testing before the remaining workloads move in planned waves.",
    cargo: "workload",
    nodes: [
      { title: "Current systems", detail: "Apps and databases" },
      { title: "Pilot in Azure", detail: "Test before cutover" },
      { title: "Migration waves", detail: "Move in stages" },
    ],
  },
  {
    name: "Protection",
    description: "Follow the bot from identity checks to protected workloads and a backup restore test.",
    cargo: "shield",
    nodes: [
      { title: "Microsoft Entra ID", detail: "Control access" },
      { title: "Azure workloads", detail: "Apply security policies" },
      { title: "Azure Backup", detail: "Test a restore" },
    ],
  },
  {
    name: "Operations",
    description: "The bot picks up a health or spending alert and routes it to the support team for review.",
    cargo: "alert",
    nodes: [
      { title: "Azure signals", detail: "Monitor and Cost Management" },
      { title: "Alerts", detail: "Health and budget thresholds" },
      { title: "Support team", detail: "Review and respond" },
    ],
  },
];

export default function AzureWalkthrough() {
  const [active, setActive] = useState(0);
  const [replay, setReplay] = useState(0);
  const chapter = chapters[active];

  return (
    <section className={`shell ${styles.section}`} aria-labelledby="azure-walkthrough">
      <div className={styles.intro}>
        <h2 id="azure-walkthrough">See how an Azure environment comes together</h2>
        <p>Follow four stages from the initial setup to day-to-day support.</p>
      </div>
      <div className={styles.panel}>
        <ol className={styles.chapters} aria-label="Walkthrough steps">
          {chapters.map(({ name }, index) => (
            <li key={name}>
              <button
                type="button"
                aria-current={index === active ? "step" : undefined}
                aria-controls="azure-walkthrough-scene"
                onClick={() => setActive(index)}
              >
                <span aria-hidden="true">0{index + 1}</span> {name}
              </button>
            </li>
          ))}
        </ol>
        <div className={styles.board} id="azure-walkthrough-scene">
          <div key={`${active}-${replay}`} className={styles.scene} data-bot={chapter.cargo}>
            <ol className={styles.flow} aria-label={`${chapter.name} flow`}>
              {chapter.nodes.map(({ title, detail }) => (
                <li key={title}>
                  <div className={styles.node}>
                    <strong>{title}</strong>
                    <span>{detail}</span>
                  </div>
                </li>
              ))}
            </ol>
            <div className={styles.botTrack} aria-hidden="true">
              <div className={styles.botTravel}>
                <div className={styles.bot}>
                  <span className={styles.botHead} />
                  <span className={styles.botBody} />
                  <span className={styles.botParcel} />
                </div>
              </div>
            </div>
          </div>
          <div className={styles.caption} aria-live="polite" aria-atomic="true">
            <strong>Step {active + 1} of {chapters.length} · {chapter.name}</strong>
            <p>{chapter.description}</p>
          </div>
        </div>
        <div className={styles.controls}>
          <button type="button" disabled={active === 0} onClick={() => setActive(active - 1)}>Previous</button>
          <button type="button" onClick={() => setReplay(replay + 1)}>Replay step</button>
          <button type="button" disabled={active === chapters.length - 1} onClick={() => setActive(active + 1)}>Next step</button>
        </div>
      </div>
    </section>
  );
}
