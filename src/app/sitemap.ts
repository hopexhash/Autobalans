import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/autobanden", priority: 0.9 },
    { path: "/auto-uitlijnen", priority: 0.9 },
    { path: "/over-ons", priority: 0.6 },
    { path: "/contact", priority: 0.8 },
    { path: "/privacyverklaring", priority: 0.2 },
  ];
  return pages.map((p) => ({
    url: `${siteUrl}${p.path}`,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}
