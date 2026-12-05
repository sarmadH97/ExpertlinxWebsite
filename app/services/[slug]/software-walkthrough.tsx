"use client";

import { useState } from "react";
import styles from "./custom-software-page.module.css";

const stages = [
  { label: "Sketch", description: "Start with what a customer needs to do in one visit." },
  { label: "Prototype", description: "Lay out requests and documents so customers can find them quickly." },
  { label: "Finished app", description: "Try the request filter in the finished portal concept." },
] as const;

const requests = [
  { title: "Delivery update", type: "Order #1048", status: "In progress" },
  { title: "Account documents", type: "Two files", status: "Ready" },
  { title: "Project handover", type: "Job #302", status: "Ready" },
];

export default function SoftwareWalkthrough() {
  const [stage, setStage] = useState<(typeof stages)[number]>(stages[0]);
  const [readyOnly, setReadyOnly] = useState(false);
  const isFinished = stage.label === "Finished app";
  const visibleRequests = readyOnly && isFinished
    ? requests.filter(({ status }) => status === "Ready")
    : requests;

  return (
    <section className={styles.showcase} id="software-showcase" aria-labelledby="software-showcase-title" data-software-demo>
      <h2 id="software-showcase-title">A customer portal, from sketch to screen</h2>
      <div className={styles.stageButtons} role="group" aria-label="Choose a design stage">
        {stages.map((item) => (
          <button key={item.label} type="button" aria-pressed={stage === item} onClick={() => setStage(item)}>
            {item.label}
          </button>
        ))}
      </div>
      <p className={styles.description} aria-live="polite">{stage.description}</p>
      <div className={styles.workspace}>
        <div key={stage.label} className={styles.window} data-design-stage={stage.label}>
          <div className={styles.windowHeader}><span aria-hidden="true"><i /><i /><i /></span>Customer portal concept</div>
          {stage.label === "Sketch" ? (
            <ol className={styles.sketch}>
              <li><b>Sign in</b><span>See my account</span></li>
              <li><b>Find a request</b><span>Check its progress</span></li>
              <li><b>Get my documents</b><span>See what’s ready</span></li>
            </ol>
          ) : (
            <div className={styles.portal}>
              <div className={styles.sidebar}>
                <strong>Requests</strong><span>Documents</span><span>Account</span>
              </div>
              <div className={styles.portalBody}>
                <div className={styles.portalHeading}>
                  <h3>Recent requests</h3>
                  {isFinished && (
                    <div className={styles.filter} role="group" aria-label="Filter sample requests">
                      <button type="button" aria-pressed={!readyOnly} onClick={() => setReadyOnly(false)}>All</button>
                      <button type="button" aria-pressed={readyOnly} onClick={() => setReadyOnly(true)}>Ready</button>
                    </div>
                  )}
                </div>
                <ul className={styles.requests} aria-live={isFinished ? "polite" : undefined}>
                  {visibleRequests.map(({ title, type, status }) => (
                    <li key={title}><div><strong>{title}</strong><small>{type}</small></div><span data-ready={status === "Ready"}>{status}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
