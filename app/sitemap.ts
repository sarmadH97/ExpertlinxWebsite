import type { MetadataRoute } from "next";
import { servicePath, services } from "./services/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://expertlinx.com",
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: "https://expertlinx.com/our-services", changeFrequency: "monthly" },
    ...["about", "contact", "careers"].map((page) => ({
      url: `https://expertlinx.com/company/${page}`,
      changeFrequency: "monthly" as const,
    })),
    ...services.map(({ slug }) => ({
      url: `https://expertlinx.com${servicePath(slug)}`,
      changeFrequency: "monthly" as const,
    })),
  ];
}

