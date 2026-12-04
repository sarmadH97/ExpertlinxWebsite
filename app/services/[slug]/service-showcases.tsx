import styles from "./service-showcases.module.css";

export function SoftwareShowcase() {
  return (
    <section className={styles.portfolio} aria-labelledby="software-showcase">
      <div className={styles.productConcept}>
        <div className={styles.conceptHeader}><span>Illustrative design</span><strong>Customer portal</strong></div>
        <div className={styles.portalBody}>
          <div><strong>Requests</strong><span>Documents</span><span>Account</span></div>
          <div>
            <h3>Recent requests</h3>
            <ul><li><span>Delivery update</span><b>In progress</b></li><li><span>Account documents</span><b>Ready</b></li></ul>
          </div>
        </div>
      </div>
      <article className={styles.portfolioCopy} id="software-showcase">
        <h2>ExpenseLinx</h2>
        <p>ExpertLinx designed, built and runs its own expense management platform, with multi-level approvals, live budget tracking and GL mapping.</p>
        <a href="/#expenselinx">Explore ExpenseLinx</a>
      </article>
    </section>
  );
}
