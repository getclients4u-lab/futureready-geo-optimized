import { MetadataRoute } from "next";
import { INSIGHTS } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://futurereadyadvisors.com";
  const now = new Date();

  const staticPages = [
    { url: base, priority: 1.0, changeFrequency: "weekly" as const },
    { url: `${base}/who-we-help`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${base}/solutions`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${base}/ai-transformation`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${base}/geo-optimization`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${base}/leadership`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${base}/insights`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${base}/contact`, priority: 0.7, changeFrequency: "monthly" as const },
  ].map((page) => ({ ...page, lastModified: now }));

  const articlePages = INSIGHTS.map((ins) => ({
    url: `${base}/insights/${ins.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...articlePages];
}
