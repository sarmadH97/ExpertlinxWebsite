import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Script from "next/script";

export const dynamic = "force-static";

const title = "Microsoft Partner for Dynamics 365, Licensing, Cloud & Custom Apps | ExpertLinx";
const description = "ExpertLinx is a Microsoft licensed partner for Dynamics 365 Business Central, Power BI, CRM and licensing, plus data migration, Azure, Microsoft 365, ExpenseLinx, custom web and mobile apps, and Odoo ERP for small businesses. Book a free consultation.";
const shareImage = "/legacy/assets/expertlinx-og-1200x630.jpg";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    type: "website",
    title,
    description,
    siteName: "ExpertLinx",
    url: "/",
    images: [{ url: shareImage, width: 1200, height: 630, alt: "ExpertLinx Dynamics 365 ERP, CRM and AI" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

const legacyDocument = readFileSync(
  path.join(process.cwd(), "public", "legacy", "index.html"),
  "utf8",
);

const bodyMatch = legacyDocument.match(/<body>([\s\S]*?)<\/body>/i);
const bodyHtml = (bodyMatch?.[1] ?? "")
  .replace(/<script\s+src=["']script\.js(?:\?[^"']*)?["']><\/script>/i, "")
  .trim();

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://expertlinx.com/#organization",
      name: "ExpertLinx",
      url: "https://expertlinx.com",
      email: "sales@expertlinx.com",
      telephone: "+12892050570",
      description:
        "Microsoft Dynamics 365 ERP and CRM implementation, Microsoft licensing, cloud and data services, and custom applications.",
    },
    {
      "@type": "WebSite",
      "@id": "https://expertlinx.com/#website",
      url: "https://expertlinx.com",
      name: "ExpertLinx",
      publisher: { "@id": "https://expertlinx.com/#organization" },
      inLanguage: "en",
    },
    {
      "@type": "Service",
      "@id": "https://expertlinx.com/#technology-consulting",
      name: "Technology consulting and engineering",
      provider: { "@id": "https://expertlinx.com/#organization" },
      serviceType: [
        "Dynamics 365 Business Solutions & Licensing",
        "Data Integration, Management & Migration",
        "Office Infrastructure",
        "ExpenseLinx Financial Management",
        "Custom Web & Mobile Applications",
        "Odoo ERP for Small Businesses & Startups",
      ],
      areaServed: "Worldwide",
      url: "https://expertlinx.com/#capabilities",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <Script
        id="expertlinx-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
      <script src="/legacy/script.js?v=solutions-directory" defer />
    </>
  );
}
