import type { ReactNode } from "react";
import { footerHtml, guideHtml, navigationHtml } from "../site-chrome";
import styles from "./company.module.css";

type CompanyPageProps = {
  route: "about" | "contact" | "careers" | "clients" | "how-we-work";
  label: string;
  title: string;
  intro?: string;
  image?: { src: string; alt: string };
  actions?: ReactNode;
  children: ReactNode;
};

export default function CompanyPage({ route, label, title, intro, image, actions, children }: CompanyPageProps) {
  const href = route === "how-we-work" ? 'href="/how-we-work"' : `href="/company/${route}"`;
  const navigation = navigationHtml.replace(`<a ${href}>`, `<a ${href} aria-current="page">`);

  return (
    <div id="top" className={styles.page} data-company-page={route}>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <div dangerouslySetInnerHTML={{ __html: navigation }} />
      <main id="main">
        <header className={styles.hero}>
          <div className={`shell ${image ? styles.heroGrid : ""}`}>
            <div>
              <nav className={styles.breadcrumb} aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">{label}</span></nav>
              <p className={styles.label}>{label}</p>
              <h1>{title}</h1>
              {intro && <p className={styles.lede}>{intro}</p>}
              {actions && <div className={styles.actions}>{actions}</div>}
            </div>
            {image && <img className={styles.heroImage} src={image.src} alt={image.alt} />}
          </div>
        </header>
        {children}
      </main>
      <div dangerouslySetInnerHTML={{ __html: footerHtml }} />
      <div dangerouslySetInnerHTML={{ __html: guideHtml }} />
      <script src="/legacy/script.js?v=service-links" defer />
    </div>
  );
}

export function CompanyPill({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return <a className={light ? "pill pill-light" : "pill pill-dark"} href={href}><b aria-hidden="true">↗</b>{children}</a>;
}
