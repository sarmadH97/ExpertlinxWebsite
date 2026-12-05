"use client";

import { useState } from "react";
import styles from "./erp-demo.module.css";

const sampleRecords = [
  { kind: "Order", fields: [["Reference", "order_id", "ORD-1042"], ["Item", "item_name", "Desk lamp"], ["Quantity", "quantity", "12 units"]] },
  { kind: "Invoice", fields: [["Reference", "invoice_id", "INV-314"], ["Order", "order_id", "ORD-1042"], ["Total", "invoice_total", "$480.00"]] },
  { kind: "Expense", fields: [["Reference", "expense_id", "EXP-048"], ["Category", "category", "Travel"], ["Total", "expense_total", "$82.50"]] },
];

function RecordFields({ fields, mapped = false }: { fields: string[][]; mapped?: boolean }) {
  return (
    <dl className={styles.fields}>
      {fields.map(([key, target, value]) => <div key={key}><dt>{mapped ? target : key}</dt><dd>{value}</dd></div>)}
    </dl>
  );
}

export function IntegrationDemo() {
  const [selected, setSelected] = useState(0);
  const [synced, setSynced] = useState(false);
  const record = sampleRecords[selected];

  return (
    <section className={styles.integration} aria-labelledby="integration-demo" data-erp-demo>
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
      <div key={record.kind} className={styles.syncLayout} data-synced={synced}>
        <div className={styles.syncPanel}>
          <h3>ERP</h3>
          <RecordFields fields={record.fields} />
        </div>
        <div className={`${styles.syncPanel} ${styles.mapping}`}>
          <h3>Field mapping</h3>
          <ul>
            {record.fields.map(([source, target]) => (
              <li key={source}><span>{source}</span><span aria-hidden="true">→</span><code>{target}</code></li>
            ))}
          </ul>
        </div>
        <div className={styles.syncPanel} aria-live="polite">
          <h3>Connected app</h3>
          {synced ? <RecordFields fields={record.fields} mapped /> : <p className={styles.pendingRecord}>Waiting for the sample record</p>}
        </div>
      </div>
      <div className={styles.controls}>
        <button className={styles.action} type="button" disabled={synced} onClick={() => setSynced(true)}>
          {synced ? "Sample synced" : "Sync sample"}
        </button>
      </div>
    </section>
  );
}
