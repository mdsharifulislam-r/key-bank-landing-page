import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { getPublishedPages } from "@/lib/pages";
import { site } from "@/lib/site";

const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/support", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.4, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.4, changeFrequency: "yearly" },
  { path: "/account-deletion", priority: 0.4, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const custom = (await getPublishedPages()).map((page) => ({
    path: `/${page.slug}`,
    priority: 0.5,
    changeFrequency: "monthly" as const,
  }));
  return [...pages, ...custom].flatMap(({ path, priority, changeFrequency }) => {
    const languages = {
      ...Object.fromEntries(locales.map((locale) => [locale, `${site.url}/${locale}${path}`])),
      "x-default": `${site.url}/en${path}`,
    };
    return locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      lastModified: new Date(path === "" ? "2026-12-30" : "2026-12-22"),
      changeFrequency,
      priority: locale === "en" ? priority : priority * 0.8,
      alternates: { languages },
    }));
  });
}
