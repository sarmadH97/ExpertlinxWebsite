import { offeringId, type Service } from "../content";
import styles from "./service-page.module.css";

type Layer = { name: string; detail: string; offering: string };
type Diagram = {
  caption: string;
  source: string;
  sourceDetail: string;
  core: string;
  coreOffering: string;
  layers: [Layer, Layer, Layer];
};

const diagrams: Record<Service["slug"], Diagram> = {
  "azure-infrastructure": {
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
  },
  "microsoft-365": {
    caption: "How your Microsoft 365 tenant fits together",
    source: "Your organisation",
    sourceDetail: "People, devices and files",
    core: "Microsoft 365 tenant",
    coreOffering: "Tenant setup",
    layers: [
      { name: "Identity", detail: "Entra ID and MFA", offering: "Identity & access" },
      { name: "Devices", detail: "Intune policies", offering: "Device management" },
      { name: "Collaboration", detail: "Teams and SharePoint", offering: "Teams & SharePoint" },
    ],
  },
  "dynamics-365": {
    caption: "How business systems support your operations",
    source: "Day-to-day operations",
    sourceDetail: "Orders, invoices and customer cases",
    core: "Dynamics 365",
    coreOffering: "Business Central: finance",
    layers: [
      { name: "Finance", detail: "Payments and reporting", offering: "Business Central: finance" },
      { name: "Inventory", detail: "Purchasing and stock", offering: "Business Central: inventory" },
      { name: "Service", detail: "Customer case management", offering: "Dynamics 365 Customer Service" },
    ],
  },
  "business-applications": {
    caption: "How Power Platform supports a workflow",
    source: "Your business process",
    sourceDetail: "Requests, records and decisions",
    core: "Power Platform",
    coreOffering: "Dataverse & data setup",
    layers: [
      { name: "Power Apps", detail: "Capture requests", offering: "Power Apps" },
      { name: "Power Automate", detail: "Route approvals", offering: "Power Automate" },
      { name: "Power BI", detail: "Report on results", offering: "Power BI reporting" },
    ],
  },
  "erp-integration": {
    caption: "How ERP data moves between systems",
    source: "Your ERP",
    sourceDetail: "Orders, invoices and stock",
    core: "Integration layer",
    coreOffering: "ERP integrations",
    layers: [
      { name: "APIs", detail: "Exchange records", offering: "API development" },
      { name: "Data sync", detail: "Keep systems aligned", offering: "Workflow & data sync" },
      { name: "Monitoring", detail: "Flag failed syncs", offering: "Error handling & monitoring" },
    ],
  },
  "custom-software": {
    caption: "How custom software comes together",
    source: "Your business workflow",
    sourceDetail: "People, tasks and information",
    core: "Custom web software",
    coreOffering: "Web applications",
    layers: [
      { name: "Web apps", detail: "Tools for everyday work", offering: "Web applications" },
      { name: "Portals", detail: "Customer and partner access", offering: "Customer & partner portals" },
      { name: "Hosting", detail: "Azure and monitoring", offering: "Cloud hosting on Azure" },
    ],
  },
};

const marks = ["network", "security", "backup"] as const;

export default function ServiceDiagram({ slug }: { slug: Service["slug"] }) {
  const diagram = diagrams[slug];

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
