"use client";

import { useState } from "react";
import styles from "./service-showcases.module.css";

const workflow = [
  { tool: "Power Apps", task: "Request", status: "Draft", verb: "Submit sample request" },
  { tool: "Power Automate", task: "Approval", status: "Awaiting approval", verb: "Approve request" },
  { tool: "Power BI", task: "Report", status: "Approved", verb: "Start over" },
];

export function WorkflowDemo() {
  const [step, setStep] = useState(0);

  return (
    <section className={styles.workflow} aria-labelledby="workflow-demo">
      <div className={styles.workflowIntro}>
        <h2 id="workflow-demo">Try an approval workflow</h2>
        <p>Follow a sample equipment request from submission to reporting.</p>
        <button className={styles.action} type="button" onClick={() => setStep((step + 1) % workflow.length)}>
          {workflow[step].verb}
        </button>
      </div>
      <ol className={styles.workflowSteps} aria-label="Workflow stages">
        {workflow.map(({ tool, task }, index) => (
          <li key={tool} aria-current={step === index ? "step" : undefined} data-complete={step > index}>
            <span className={styles.stageMark} aria-hidden="true">{step > index ? "✓" : index + 1}</span>
            <div><strong>{task}</strong><small>{tool}</small></div>
          </li>
        ))}
      </ol>
      <div className={styles.workflowOutput} aria-live="polite">
        <span>{step === 2 ? "Report row" : "Sample request"}</span>
        <strong>Equipment request</strong>
        <dl><div><dt>Reference</dt><dd>REQ-028</dd></div><div><dt>Status</dt><dd>{workflow[step].status}</dd></div></dl>
      </div>
    </section>
  );
}

const sampleRecords = [
  { kind: "Order", fields: [["Reference", "ORD-1042"], ["Item", "Desk lamp"], ["Quantity", "12 units"]] },
  { kind: "Invoice", fields: [["Reference", "INV-314"], ["Order", "ORD-1042"], ["Total", "$480.00"]] },
  { kind: "Expense", fields: [["Reference", "EXP-048"], ["Category", "Travel"], ["Total", "$82.50"]] },
];

function RecordFields({ fields }: { fields: string[][] }) {
  return (
    <dl className={styles.fields}>
      {fields.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
    </dl>
  );
}

export function IntegrationDemo() {
  const [selected, setSelected] = useState(0);
  const [synced, setSynced] = useState(false);
  const record = sampleRecords[selected];

  return (
    <section className={styles.integration} aria-labelledby="integration-demo">
      <div className={styles.integrationControl}>
        <div><h2 id="integration-demo">See a record move between systems</h2><p>Choose a sample record, then sync it to the connected app.</p></div>
        <div className={styles.recordButtons} role="group" aria-label="Choose a sample record">
          {sampleRecords.map(({ kind }, index) => (
            <button key={kind} type="button" aria-pressed={selected === index} onClick={() => {
              if (index !== selected) { setSelected(index); setSynced(false); }
            }}>{kind}</button>
          ))}
        </div>
      </div>
      <div className={styles.syncLayout}>
        <div className={styles.syncPanel}>
          <h3>ERP</h3>
          <RecordFields fields={record.fields} />
        </div>
        <div className={styles.syncBridge}>
          <span aria-hidden="true" data-synced={synced} />
          <button className={styles.action} type="button" disabled={synced} onClick={() => setSynced(true)}>
            {synced ? "Sample synced" : "Sync sample"}
          </button>
        </div>
        <div className={styles.syncPanel} aria-live="polite">
          <h3>Connected app</h3>
          {synced ? <RecordFields fields={record.fields} /> : <p className={styles.pendingRecord}>Waiting for the sample record</p>}
        </div>
      </div>
    </section>
  );
}
