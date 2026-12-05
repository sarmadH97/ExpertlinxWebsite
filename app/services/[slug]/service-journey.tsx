import type { Service } from "../content";
import AzureStageVisual from "./azure-stage-visual";
import styles from "./service-journey.module.css";

type Scene = {
  layout: "stack" | "flow" | "split" | "check";
  labels: [string, string, string];
};

const scenes = {
  "microsoft-365": [
    { layout: "check", labels: ["Licences", "Sign-in", "Devices"] },
    { layout: "stack", labels: ["Pilot group", "Mail & files", "Migration waves"] },
    { layout: "flow", labels: ["Old tenant", "Pilot users", "New tenant"] },
    { layout: "split", labels: ["Admin handover", "Policies", "User access"] },
  ],
  "dynamics-365": [
    { layout: "split", labels: ["Business operations", "Finance", "Inventory"] },
    { layout: "flow", labels: ["Sales order", "Fulfil", "Invoice"] },
    { layout: "check", labels: ["Imported records", "Stock balances", "Test invoices"] },
    { layout: "stack", labels: ["Cutover", "First live orders", "Support"] },
  ],
  "business-applications": [
    { layout: "flow", labels: ["Request", "Review", "Decision"] },
    { layout: "split", labels: ["First version", "Power Apps", "Power Automate"] },
    { layout: "check", labels: ["User feedback", "Workflow rules", "Team access"] },
    { layout: "stack", labels: ["Usage", "Team feedback", "Next release"] },
  ],
  "erp-integration": [
    { layout: "flow", labels: ["ERP fields", "Field map", "App fields"] },
    { layout: "split", labels: ["Integration design", "Trigger", "Destination"] },
    { layout: "check", labels: ["Valid records", "Duplicates", "Failed syncs"] },
    { layout: "stack", labels: ["Sync history", "Exceptions", "Alerts"] },
  ],
  "custom-software": [
    { layout: "stack", labels: ["User needs", "Core features", "First release"] },
    { layout: "flow", labels: ["Wireframe", "Prototype", "Review"] },
    { layout: "split", labels: ["Working build", "New features", "Feedback"] },
    { layout: "check", labels: ["Release", "Monitoring", "Support"] },
  ],
} satisfies Record<Exclude<Service["slug"], "azure-infrastructure">, [Scene, Scene, Scene, Scene]>;

const layouts: Partial<Record<Service["slug"], string>> = {
  "azure-infrastructure": "stack",
  "dynamics-365": "roadmap",
  "microsoft-365": "tenant",
  "business-applications": "apps",
  "erp-integration": "erp",
};

export default function ServiceJourney({ service }: { service: Service }) {
  return (
    <section
      className={`shell ${styles.journey}`}
      data-journey-layout={layouts[service.slug]}
      aria-labelledby="service-journey-title"
    >
      <h2 id="service-journey-title" data-service-enter>{service.processTitle}</h2>
      <ol className={styles.steps}>
        {service.steps.map(({ title, text }, index) => {
          const scene = service.slug === "azure-infrastructure" ? undefined : scenes[service.slug][index];

          return (
            <li className={styles.step} key={title} data-service-enter>
              <span className={styles.number} aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3>
              {service.slug === "azure-infrastructure" && <AzureStageVisual stage={index} />}
              {scene && (
                <div className={styles.scene} data-layout={scene.layout}>
                  {scene.labels.map((label) => <span key={label}>{label}</span>)}
                </div>
              )}
              <p>{text}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
