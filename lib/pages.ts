import { cacheLife } from "next/cache";
import { apiGet } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { sanitizeHtml } from "@/lib/sanitize";

/** Free-form pages created in the admin panel, served at /<locale>/<slug>. */
type PageTranslation = { title: string; description: string; content: string };

export type PublishedPage = {
  slug: string;
  showInFooter: boolean;
  title: (locale: Locale) => string;
};

export type SitePage = {
  slug: string;
  updatedAt: string | null;
  translation: (locale: Locale) => PageTranslation;
};

function readTranslations(value: unknown): Partial<Record<Locale, PageTranslation>> {
  if (!value || typeof value !== "object") return {};
  const result: Partial<Record<Locale, PageTranslation>> = {};
  for (const locale of ["en", "ar", "fr"] as const) {
    const raw = (value as Record<string, unknown>)[locale];
    if (!raw || typeof raw !== "object") continue;
    const item = raw as Record<string, unknown>;
    const title = typeof item.title === "string" ? item.title.trim() : "";
    if (!title) continue;
    result[locale] = {
      title,
      description: typeof item.description === "string" ? item.description.trim() : "",
      content: typeof item.content === "string" ? item.content : "",
    };
  }
  return result;
}

function pick<T>(table: Partial<Record<Locale, T>>, locale: Locale): T | undefined {
  return table[locale] ?? table.en ?? table.ar ?? table.fr;
}

async function fetchPublishedPages() {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 60 * 60 * 24 * 7 });

  const data = await apiGet<unknown>("/site-content/pages");
  if (!Array.isArray(data)) return [];
  return data
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const page = item as Record<string, unknown>;
      const slug = typeof page.slug === "string" ? page.slug : "";
      const translations = readTranslations(page.translations);
      if (!slug || !pick(translations, "en")) return null;
      return { slug, showInFooter: page.show_in_footer === true, translations };
    })
    .filter((page) => page !== null);
}

export async function getPublishedPages(): Promise<PublishedPage[]> {
  const pages = await fetchPublishedPages();
  return pages.map((page) => ({
    slug: page.slug,
    showInFooter: page.showInFooter,
    title: (locale: Locale) => pick(page.translations, locale)?.title ?? page.slug,
  }));
}

async function fetchPage(slug: string) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 60 * 60 * 24 * 7 });

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  const data = await apiGet<unknown>(`/site-content/pages/${slug}`);
  if (!data || typeof data !== "object") return null;
  const page = data as Record<string, unknown>;
  const translations = readTranslations(page.translations);
  for (const value of Object.values(translations)) {
    if (value) value.content = sanitizeHtml(value.content);
  }
  if (!pick(translations, "en")) return null;
  return {
    slug,
    updatedAt: typeof page.updatedAt === "string" ? page.updatedAt : null,
    translations,
  };
}

export async function getPage(slug: string): Promise<SitePage | null> {
  const page = await fetchPage(slug);
  if (!page) return null;
  return {
    slug: page.slug,
    updatedAt: page.updatedAt,
    translation: (locale: Locale) => pick(page.translations, locale)!,
  };
}
