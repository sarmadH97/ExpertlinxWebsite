import { diamondCase, type Service } from "../content";
import styles from "./dynamics-client-work.module.css";

const clientLogos: Partial<Record<string, { path: string; width: number; height: number }>> = {
  "/#work-icha": { path: "icha-logo.png", width: 346, height: 120 },
  "/#work-nomad": { path: "nomad-nexus-logo.png", width: 79, height: 69 },
};

export default function DynamicsClientWork({ items }: { items: Service["related"] }) {
  const additionalWork = items.filter(({ href }) => href !== diamondCase.href);

  return (
    <section className={styles.section} id="dynamics-client-work" aria-labelledby="diamond-case-title">
      <div className={`shell ${styles.layout}`}>
        <article className={styles.feature}>
          <div className={styles.copy} data-service-enter>
            <img className={styles.diamondLogo} src="/legacy/assets/diamond-architectural-logo.png" alt="" width="387" height="287" />
            <p className={styles.tag}>{diamondCase.tag}</p>
            <h2 id="diamond-case-title">{diamondCase.title}</h2>
            <p className={styles.summary}>{diamondCase.text}</p>
            <a className={styles.link} href={diamondCase.href}>See Diamond in Our Work <span aria-hidden="true">↗</span></a>
          </div>
          <figure className={styles.visual} data-service-enter>
            <figcaption>Business Central rollout</figcaption>
            <div className={styles.drawing} aria-hidden="true">
              <div className={styles.frame}><div className={styles.door} /></div>
              <div className={styles.detail} />
            </div>
            <div className={styles.migration}>
              <span>Legacy accounting</span><span aria-hidden="true">→</span>
              <strong><img src="/legacy/assets/platforms/business-central.svg" alt="" width="24" height="24" />Business Central</strong>
            </div>
            <ul className={styles.scope} aria-label="Rollout scope">
              {diamondCase.scope.map((area) => <li key={area}>{area}</li>)}
            </ul>
          </figure>
        </article>
        <div className={styles.related} data-service-enter>
          <h2>More Dynamics work</h2>
          <ul>
            {additionalWork.map(({ title, text, href }) => {
              const logo = clientLogos[href];
              return (
                <li key={href}>
                  <a href={href}>
                    <div>
                      {logo && <img src={`/legacy/assets/${logo.path}`} alt="" width={logo.width} height={logo.height} />}
                    </div>
                    <div><h3>{title}</h3><p>{text}</p></div>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
