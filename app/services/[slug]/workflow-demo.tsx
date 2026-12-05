"use client";

import { useState } from "react";
import { approvalStages } from "./approval-stages";
import styles from "./workflow-demo.module.css";

export default function WorkflowDemo() {
  const [step, setStep] = useState(0);

  return (
    <div className={styles.demo} data-approval-demo>
      <ol className={styles.stages} aria-label="Workflow stages">
        {approvalStages.map(({ asset, tool, task }, index) => (
          <li key={tool} aria-current={step === index ? "step" : undefined} data-complete={step > index}>
            <img src={`/legacy/assets/platforms/${asset}`} alt="" width="25" height="25" />
            <span>{task}</span>
          </li>
        ))}
      </ol>
      <div className={styles.result} aria-live="polite" aria-atomic="true">
        <div className={styles.record} key={step}>
          <div className={styles.recordTop}>
            <span>{step === 2 ? "Report row" : "Sample request"}</span>
            <strong>{approvalStages[step].status}</strong>
          </div>
          <h3>Equipment request</h3>
          <dl>
            <div><dt>Reference</dt><dd>REQ-028</dd></div>
            <div><dt>Stage</dt><dd>{approvalStages[step].tool}</dd></div>
          </dl>
        </div>
      </div>
      <button className={styles.action} type="button" onClick={() => setStep((current) => (current + 1) % approvalStages.length)}>
        {approvalStages[step].verb}
      </button>
    </div>
  );
}
