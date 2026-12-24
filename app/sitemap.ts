import type { MetadataRoute } from "next";

import { guideHref, guides } from "@/lib/guides";
import { paper } from "@/lib/research";
import { siteUrl } from "@/lib/seo";

/* Chapter guides are added automatically from lib/guides. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/physics`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}${paper.path}`, lastModified: new Date(paper.published), changeFrequency: "monthly", priority: 0.8 },
    ...guides.map((g) => ({
      url: `${siteUrl}${guideHref(g.slug)}`,
      lastModified: new Date(g.modified),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
