import styles from "./azure-stage-visual.module.css";

const reviewItems = [
  { label: "Resources", detail: "Inventory and ownership" },
  { label: "Spend", detail: "Usage and cost drivers" },
  { label: "Priorities", detail: "What to address first" },
];

const operationsItems = [
  { label: "Runbook", detail: "Document access and support procedures" },
  { label: "Backup checks", detail: "Verify recovery and restore procedures" },
  { label: "Cost alerts", detail: "Set a budget and name an owner" },
];

function AzureMark() {
  return <img src="/legacy/assets/platforms/azure.svg" alt="" width="30" height="30" />;
}

export default function AzureStageVisual({ stage }: { stage: number }) {
  switch (stage) {
    case 0:
      return (
        <figure className={styles.visual} data-azure-stage="review">
          <figcaption>Environment review</figcaption>
          <div className={styles.review}>
            <ul className={styles.rows}>
              {reviewItems.map(({ label, detail }) => <li key={label}><strong>{label}</strong><span>{detail}</span></li>)}
            </ul>
            <div className={styles.chart}>
              <strong>Spend by workload</strong>
              <div className={styles.bars} aria-hidden="true"><i /><i /><i /><i /><i /></div>
              <span>Illustrative comparison</span>
            </div>
          </div>
        </figure>
      );
    case 1:
      return (
        <figure className={styles.visual} data-azure-stage="plan">
          <figcaption>Azure landing zone</figcaption>
          <div className={styles.architecture}>
            <div className={styles.core}><AzureMark /><strong>Subscriptions &amp; policies</strong></div>
            <div className={styles.branch} aria-hidden="true" />
            <div className={styles.layers}>
              <div><strong>Network</strong><span>Routes and segmentation</span></div>
              <div><strong>Identity</strong><span>Access and permissions</span></div>
            </div>
          </div>
        </figure>
      );
    case 2:
      return (
        <figure className={styles.visual} data-azure-stage="migration">
          <figcaption>Migration path</figcaption>
          <ol className={styles.route}>
            <li><i className={styles.server} aria-hidden="true" /><strong>Current systems</strong><span>Prepare workloads</span></li>
            <li><i className={styles.checkpoint} aria-hidden="true">✓</i><strong>Pilot</strong><span>Test before cutover</span></li>
            <li><AzureMark /><strong>Azure</strong><span>Move in waves</span></li>
          </ol>
          <div className={styles.routeTrack} aria-hidden="true" />
        </figure>
      );
    case 3:
      return (
        <figure className={styles.visual} data-azure-stage="operations">
          <figcaption>Operations checklist</figcaption>
          <ul className={`${styles.rows} ${styles.operations}`}>
            {operationsItems.map(({ label, detail }) => (
              <li key={label}><i aria-hidden="true">✓</i><div><strong>{label}</strong><span>{detail}</span></div></li>
            ))}
          </ul>
        </figure>
      );
    default:
      return null;
  }
}
