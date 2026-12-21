import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { PAGES, languageAlternates, pageUrl, type PageKey } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = Object.keys(PAGES) as PageKey[];
  return pages.flatMap((page) =>
    routing.locales.map((locale) => ({
      url: pageUrl(locale, page),
      changeFrequency: "monthly" as const,
      priority: page === "home" ? 1 : page === "legal" ? 0.3 : 0.8,
      alternates: { languages: languageAlternates(page) },
    })),
  );
}
