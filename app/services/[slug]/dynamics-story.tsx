"use client";

import { useState } from "react";
import styles from "./dynamics-story.module.css";

const stages = [
  {
    label: "Order",
    heading: "Capture the order once",
    description: "Enter the customer and items on a sales order so the warehouse and finance teams can work from the same record.",
    record: "Sales order",
    fields: [["Reference", "SO-1042"], ["Item", "Desk lamp"], ["Quantity", "12 units"]],
  },
  {
    label: "Inventory",
    heading: "Check stock and prepare the shipment",
    description: "The warehouse checks availability and uses the sales order to see what needs to be picked and shipped.",
    record: "Warehouse pick",
    fields: [["Sales order", "SO-1042"], ["Item", "Desk lamp"], ["To pick", "12 units"]],
  },
  {
    label: "Invoice",
    heading: "Carry the order through to billing",
    description: "Finance uses the order and shipment details to post the invoice, with the original order reference attached.",
    record: "Sales invoice",
    fields: [["Sales order", "SO-1042"], ["Item", "Desk lamp"], ["Billed quantity", "12 units"]],
  },
];

export default function DynamicsStory() {
  const [selected, setSelected] = useState(0);
  const stage = stages[selected];

  return (
    <section className={styles.story} aria-labelledby="dynamics-story-title">
      <div className={styles.controls}>
        <h2 id="dynamics-story-title">Follow an order from sale to invoice</h2>
        <div className={styles.stages} role="group" aria-label="Choose an order stage">
          {stages.map(({ label }, index) => (
            <button key={label} type="button" aria-pressed={selected === index} aria-controls="dynamics-order-stage" onClick={() => setSelected(index)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.stage} id="dynamics-order-stage" aria-live="polite">
        <div className={styles.description} key={stage.label}>
          <h3>{stage.heading}</h3>
          <p>{stage.description}</p>
        </div>
        <div className={styles.record} key={stage.record}>
          <div className={styles.recordHeader}><strong>{stage.record}</strong><span>Example record</span></div>
          <dl>
            {stage.fields.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
