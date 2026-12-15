import type { ReactNode } from "react";
import { footerHtml, guideHtml, navigationHtml } from "../site-chrome";
import styles from "./solutions.module.css";

export default function SolutionsFrame({ children }: { children: ReactNode }) {
  return (
    <div className={styles.page} id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <div dangerouslySetInnerHTML={{ __html: navigationHtml }} />
      <main id="main">{children}</main>
      <div dangerouslySetInnerHTML={{ __html: footerHtml }} />
      <div dangerouslySetInnerHTML={{ __html: guideHtml }} />
      <script src="/legacy/script.js?v=solutions-directory" defer />
    </div>
  );
}

export function SolutionsHero({ title, intro, label = "Solutions", children }: { title: string; intro: string; label?: string; children?: ReactNode }) {
  return (
    <header className={styles.hero}>
      <div className="shell">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span>
          {label === "Solutions" ? <span aria-current="page">Solutions</span> : <><a href="/solutions">Solutions</a><span aria-hidden="true">/</span><span aria-current="page">{label}</span></>}
        </nav>
        <p className={styles.label}>{label}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
        {children}
      </div>
    </header>
  );
}

export function SolutionsCta({ title, text }: { title: string; text: string }) {
  return (
    <section className={`shell ${styles.closing}`}>
      <div><h2>{title}</h2><p>{text}</p></div>
      <div className={styles.closingLinks}>
        <a className="pill pill-light" href="/company/contact"><b aria-hidden="true">↗</b>Book a free consultation</a>
        <a href="mailto:sales@expertlinx.com">sales@expertlinx.com</a>
      </div>
    </section>
  );
}
