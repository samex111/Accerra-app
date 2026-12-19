import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/seo";

/* Everything is public. Search crawlers and AI-search crawlers
   (OAI-SearchBot for ChatGPT search, Claude-SearchBot, PerplexityBot,
   Bingbot for Copilot) all fall under "*": blocking any of them
   would remove Aceraa from that assistant's answers. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
