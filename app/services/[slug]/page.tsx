import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { footerHtml, guideHtml, navigationHtml } from "../../site-chrome";
import { servicePath, services } from "../content";
import AzureDiagram from "./azure-diagram";
import styles from "./service-page.module.css";

type ServicePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function serviceFromParams(params: ServicePageProps["params"]) {
  const { slug } = await params;
  return services.find((service) => service.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const service = await serviceFromParams(params);
  const url = servicePath(service.slug);
  return {
    title: { absolute: service.seoTitle },
    description: service.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "ExpertLinx",
      title: service.seoTitle,
      description: service.seoDescription,
      url,
    },
    twitter: {
      card: "summary",
      title: service.seoTitle,
      description: service.seoDescription,
    },
  };
}

function BriefText({ text }: { text: string }) {
  const pending = text.match(/^(.*?)\s*\[([^\]]+)\]$/);
  if (!pending) return text;
  return <span className={styles.pending}>[{pending[2]}]</span>;
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = await serviceFromParams(params);
  const consultation = "Book a free consultation";
  const isAzure = service.slug === "azure-infrastructure";
  const servicesNavigation = navigationHtml.replace(
    `href="${servicePath(service.slug)}"`,
    `href="${servicePath(service.slug)}" aria-current="page"`,
  );

  return (
    <div className={isAzure ? `${styles.page} ${styles.azure}` : styles.page} id="top">
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <div dangerouslySetInnerHTML={{ __html: servicesNavigation }} />

      <main id="main">
        <header className={styles.hero}>
          <div className={isAzure ? `shell ${styles.azureHeroLayout}` : "shell"}>
            <div>
              <p className={styles.eyebrow}>{service.eyebrow}</p>
              <h1>{service.heading}</h1>
              <p className={styles.intro}>{service.intro}</p>
              {service.scopeNote && <p className={styles.pending}>[{service.scopeNote}]</p>}
              <div className={styles.actions}>
                <a className="pill pill-dark" href="/#contact">{consultation}</a>
                <a className="pill pill-light" href="/#our-work">See our work</a>
              </div>
            </div>
            {isAzure && <AzureDiagram />}
          </div>
        </header>

        <section className={`shell ${styles.audience}`}>
          <h2>{service.audienceTitle}</h2>
          <ul>{service.audience.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>

        <section className={styles.offerings}>
          <div className={isAzure ? `shell ${styles.azureOfferings}` : "shell"}>
            <div>
              <h2>{service.offeringsTitle}</h2>
              <p className={styles.sectionIntro}>{service.offeringsIntro}</p>
            </div>
            {isAzure ? (
              <div className={styles.azureOfferList}>
                {service.offerings.map(({ title, text }, index) => (
                  <details
                    key={title}
                    id={`azure-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                    name="azure-offering"
                    open={index === 0}
                  >
                    <summary>{title}<span aria-hidden="true" /></summary>
                    <p>{text}</p>
                  </details>
                ))}
              </div>
            ) : (
              <div className={styles.offerGrid}>
                {service.offerings.map(({ title, text }) => (
                  <article key={title}><h3>{title}</h3><p>{text}</p></article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className={`shell ${styles.process}`}>
          <h2>{service.processTitle}</h2>
          <ol>
            {service.steps.map(({ title, text }, index) => (
              <li key={title}><span aria-hidden="true">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>
            ))}
          </ol>
        </section>

        <section className={`shell ${styles.deliverables}`}>
          <h2>{service.deliverablesTitle}</h2>
          <ul>
            {service.deliverables.map((item) => (
              <li key={item}><span aria-hidden="true">✓</span><BriefText text={item} /></li>
            ))}
          </ul>
        </section>

        {service.related.length > 0 && (
          <section className={`shell ${styles.related}`}>
            <h2>Related work</h2>
            <div className={styles.relatedGrid}>
              {service.related.map(({ title, text, href, action }) => (
                <article key={title}>
                  <h3>{title}</h3><p>{text}</p>
                  <a href={href} aria-label={action ?? `See our work for ${title}`}>{action ?? "See our work"}</a>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className={`shell ${styles.faq}`}>
          <h2>Frequently asked questions</h2>
          <div>
            {service.faqs.map(({ question, answer }, index) => (
              <details key={question} name="service-faq" open={index === 0}>
                <summary>{question}<span aria-hidden="true" /></summary>
                <p>{service.slug === "dynamics-365" && index === 2
                  ? <>Usually, yes. See our <a href="/services/erp-integration">ERP Integration service</a> for how we connect Business Central to other tools.</>
                  : <BriefText text={answer} />}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={`shell ${styles.closing}`}>
          <h2>{service.closingTitle}</h2>
          <p>{service.closingText}</p>
          <a href="/#contact" className="pill pill-light">{consultation}</a>
        </section>
      </main>

      <div dangerouslySetInnerHTML={{ __html: footerHtml }} />
      <div dangerouslySetInnerHTML={{ __html: guideHtml }} />
      <script src="/legacy/script.js?v=20261202-azure" defer />
    </div>
  );
}
