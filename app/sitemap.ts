import type { MetadataRoute } from "next";
import { SITE, SERVICES } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...SERVICES.map((s) => ({ url: `${SITE.url}/leistungen/${s.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    { url: `${SITE.url}/einsatzgebiet`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/unternehmen`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE.url}/kontakt`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
  ];
}
