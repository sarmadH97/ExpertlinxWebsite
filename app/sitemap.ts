import type { MetadataRoute } from "next";
import { servicePath, services } from "./services/content";
import solutions from "./solutions/content.json";
import { readPublishedPosts } from "./blog/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://expertlinx.com",
      lastModified: new Date("2026-12-02"),
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: "https://expertlinx.com/our-services", changeFrequency: "monthly" },
    { url: "https://expertlinx.com/how-we-work", changeFrequency: "monthly" },
    { url: "https://expertlinx.com/solutions", changeFrequency: "monthly" },
    ...solutions.sections.flatMap(({ items }) => items.map(({ slug }) => ({ url: `https://expertlinx.com/solutions/${slug}`, changeFrequency: "monthly" as const }))),
    ...solutions.guides.map(({ slug }) => ({ url: `https://expertlinx.com/resources/${slug}`, changeFrequency: "monthly" as const })),
    { url: "https://expertlinx.com/blog", changeFrequency: "weekly" },
    ...readPublishedPosts().map(({ slug, date }) => ({ url: `https://expertlinx.com/blog/${slug}`, lastModified: new Date(date) })),
    ...["about", "contact", "careers", "clients"].map((page) => ({
      url: `https://expertlinx.com/company/${page}`,
      changeFrequency: "monthly" as const,
    })),
    ...services.map(({ slug }) => ({
      url: `https://expertlinx.com${servicePath(slug)}`,
      changeFrequency: "monthly" as const,
    })),
  ];
}

