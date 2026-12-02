import styles from "./service-page.module.css";

const infrastructureLayers = [
  { name: "Networking", detail: "Azure foundations", target: "azure-foundations", mark: "network" },
  { name: "Security", detail: "Identity and access", target: "security-identity", mark: "security" },
  { name: "Backups", detail: "Backup and recovery", target: "backup-recovery", mark: "backup" },
];

export default function AzureDiagram() {
  return (
    <figure className={styles.azureDiagram} aria-labelledby="azure-diagram-title">
      <figcaption id="azure-diagram-title">How your Azure environment fits together</figcaption>
      <div className={styles.diagramSource}>
        <span className={styles.workloadMark} aria-hidden="true"><i /><i /><i /></span>
        <div><strong>Your workloads</strong><span>Apps, servers and databases</span></div>
      </div>
      <div className={styles.diagramStem} aria-hidden="true" />
      <a className={styles.diagramCore} href="#azure-azure-foundations">Azure infrastructure</a>
      <div className={styles.diagramBranches} aria-hidden="true">
        <span /><span /><span />
      </div>
      <ul className={styles.diagramLayers}>
        {infrastructureLayers.map(({ name, detail, target, mark }) => (
          <li key={target}>
            <a href={`#azure-${target}`}>
              <span className={styles.diagramMark} data-mark={mark} aria-hidden="true" />
              <strong>{name}</strong><span>{detail}</span>
            </a>
          </li>
        ))}
      </ul>
    </figure>
  );
}
