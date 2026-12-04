import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { footerHtml, guideHtml, navigationHtml } from "../../site-chrome";
import { offeringId, servicePath, services, type Service } from "../content";
import AzureWalkthrough from "./azure-walkthrough";
import DynamicsStory from "./dynamics-story";
import { IntegrationDemo, WorkflowDemo } from "./service-demos";
import ServiceDiagram from "./service-diagram";
import ServiceJourney from "./service-journey";
import { SoftwareShowcase, TenantGuide } from "./service-showcases";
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

function RelatedWork({ items, featured = false }: { items: Service["related"]; featured?: boolean }) {
  if (!items.length) return null;

  return (
    <section id={featured ? "dynamics-client-work" : undefined} className={`shell ${styles.related}${featured ? ` ${styles.relatedFeatured}` : ""}`}>
      <h2 data-service-enter>Related work</h2>
      <div className={styles.relatedGrid} data-service-enter>
        {items.map(({ title, text, href, action }) => (
          <article key={title}>
            <h3>{title}</h3><p>{text}</p>
            <a href={href} aria-label={action ?? `See our work for ${title}`}>{action ?? "See our work"}</a>
          </article>
        ))}
      </div>
    </section>
  );
}

function ServiceHeroVisual({ slug }: { slug: Service["slug"] }) {
  switch (slug) {
    case "azure-infrastructure": return <ServiceDiagram />;
    case "dynamics-365": return <DynamicsStory />;
    case "microsoft-365": return <TenantGuide />;
    case "business-applications": return <WorkflowDemo />;
    case "erp-integration": return <IntegrationDemo />;
    case "custom-software": return <SoftwareShowcase />;
  }
}

export default async function ServicePage({ params }: ServicePageProps) {
  const service = await serviceFromParams(params);
  const consultation = "Book a free consultation";
  const isDynamics = service.slug === "dynamics-365";
  const isAzure = service.slug === "azure-infrastructure";
  const servicesNavigation = navigationHtml.replace(
    `href="${servicePath(service.slug)}"`,
    `href="${servicePath(service.slug)}" aria-current="page"`,
  );

  return (
    <div className={styles.page} id="top" data-service-page={service.slug}>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <div dangerouslySetInnerHTML={{ __html: servicesNavigation }} />

      <main id="main">
        <header className={isDynamics ? `${styles.hero} ${styles.dynamicsHero}` : styles.hero}>
          <div className={isAzure ? `shell ${styles.heroLayout}` : "shell"}>
            <div className={isDynamics ? styles.dynamicsIntro : isAzure ? undefined : styles.serviceIntro} data-service-enter>
              <div>
                <p className={styles.eyebrow}>{service.eyebrow}</p>
                <h1>{service.heading}</h1>
              </div>
              <div>
                <p className={styles.intro}>{service.intro}</p>
                {service.scopeNote && <p className={styles.pending}>[{service.scopeNote}]</p>}
                <div className={styles.actions}>
                  <a className="pill pill-dark" href="/#contact">{consultation}</a>
                  <a className="pill pill-light" href={isDynamics ? "#dynamics-client-work" : "/#our-work"}>See our work</a>
                </div>
              </div>
            </div>
            <div className={styles.heroVisual} data-service-enter>
              <ServiceHeroVisual slug={service.slug} />
            </div>
          </div>
        </header>

        {isDynamics && <RelatedWork items={service.related} featured />}

        <section className={`shell ${styles.audience}`} data-service-enter>
          <h2>{service.audienceTitle}</h2>
          <ul>{service.audience.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>

        <section className={styles.offerings}>
          <div className={`shell ${styles.offeringLayout}`}>
            <div data-service-enter>
              <h2>{service.offeringsTitle}</h2>
              <p className={styles.sectionIntro}>{service.offeringsIntro}</p>
            </div>
            <div className={styles.offeringList} data-service-enter>
              {service.offerings.map(({ title, text }, index) => (
                <details key={title} id={offeringId(service.slug, title)} name="service-offering" data-service-offering open={index === 0}>
                  <summary>{title}<span aria-hidden="true" /></summary>
                  <p>{text}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {isAzure && <div data-azure-walkthrough data-service-enter><AzureWalkthrough /></div>}

        <ServiceJourney service={service} />

        <section className={`shell ${styles.deliverables}`} data-service-enter>
          <h2>{service.deliverablesTitle}</h2>
          <ul>
            {service.deliverables.map((item) => (
              <li key={item}><span aria-hidden="true">✓</span><BriefText text={item} /></li>
            ))}
          </ul>
        </section>

        {!isDynamics && service.slug !== "custom-software" && <RelatedWork items={service.related} />}

        <section className={`shell ${styles.faq}`} data-service-enter>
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

        <section className={`shell ${styles.closing}`} data-service-enter>
          <h2>{service.closingTitle}</h2>
          <p>{service.closingText}</p>
          <a href="/#contact" className="pill pill-light">{consultation}</a>
        </section>
      </main>

      <div dangerouslySetInnerHTML={{ __html: footerHtml }} />
      <div dangerouslySetInnerHTML={{ __html: guideHtml }} />
      <script src="/legacy/script.js?v=service-journeys" defer />
    </div>
  );
}
