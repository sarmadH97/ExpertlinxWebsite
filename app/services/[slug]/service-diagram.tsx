import { offeringId } from "../content";
import styles from "./service-page.module.css";

const diagram = {
  caption: "How your Azure environment fits together",
  source: "Your workloads",
  sourceDetail: "Apps, servers and databases",
  core: "Azure infrastructure",
  coreOffering: "Azure foundations",
  layers: [
    { name: "Networking", detail: "Azure foundations", offering: "Azure foundations" },
    { name: "Security", detail: "Identity and access", offering: "Security & identity" },
    { name: "Backups", detail: "Backup and recovery", offering: "Backup & recovery" },
  ],
};

const marks = ["network", "security", "backup"] as const;

export default function ServiceDiagram() {
  const slug = "azure-infrastructure";

  return (
    <figure className={styles.serviceDiagram} aria-labelledby="service-diagram-title">
      <figcaption id="service-diagram-title">{diagram.caption}</figcaption>
      <div className={styles.diagramSource}>
        <span className={styles.workloadMark} aria-hidden="true"><i /><i /><i /></span>
        <div><strong>{diagram.source}</strong><span>{diagram.sourceDetail}</span></div>
      </div>
      <div className={styles.diagramStem} aria-hidden="true" />
      <a className={styles.diagramCore} href={`#${offeringId(slug, diagram.coreOffering)}`} data-offering-link>{diagram.core}</a>
      <div className={styles.diagramBranches} aria-hidden="true"><span /><span /><span /></div>
      <ul className={styles.diagramLayers}>
        {diagram.layers.map(({ name, detail, offering }, index) => (
          <li key={offering}>
            <a href={`#${offeringId(slug, offering)}`} data-offering-link>
              <span className={styles.diagramMark} data-mark={marks[index]} aria-hidden="true" />
              <strong>{name}</strong><span>{detail}</span>
            </a>
          </li>
        ))}
      </ul>
    </figure>
  );
}
