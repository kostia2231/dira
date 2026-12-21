import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import {
  GERMAN_ONLY,
  PAGES,
  languageAlternates,
  pageUrl,
  type PageKey,
} from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = Object.keys(PAGES) as PageKey[];
  return pages.flatMap((page) => {
    const germanOnly = GERMAN_ONLY.includes(page);
    const locales = germanOnly ? [routing.defaultLocale] : routing.locales;
    return locales.map((locale) => ({
      url: pageUrl(locale, page),
      changeFrequency: "monthly" as const,
      priority: page === "home" ? 1 : germanOnly ? 0.3 : 0.8,
      ...(germanOnly
        ? {}
        : { alternates: { languages: languageAlternates(page) } }),
    }));
  });
}
