import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Open to all crawlers, including AI search bots (GPTBot, ClaudeBot, PerplexityBot).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
