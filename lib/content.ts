import { cacheLife } from "next/cache";
import { getAccountDeletion } from "@/data/account-deletion";
import { getContactForm } from "@/data/contact-form";
import { getDownload } from "@/data/download";
import { getFaq } from "@/data/faq";
import { getFeatures } from "@/data/features";
import { getFooter } from "@/data/footer";
import { getHero } from "@/data/hero";
import { getHowItWorks } from "@/data/how-it-works";
import { getIntegrations } from "@/data/integrations";
import { getLegal } from "@/data/legal";
import { getNavigation } from "@/data/navigation";
import { getNewsletter } from "@/data/newsletter";
import { getNotifications } from "@/data/notifications";
import { getPricing } from "@/data/pricing";
import { getProblem } from "@/data/problem";
import { getSeo } from "@/data/seo";
import { getShowcase } from "@/data/showcase";
import {
  getHomeDefaults,
  getLocations,
  getSettingsDefaults,
  homeSectionKeys,
} from "@/data/site-settings";
import { getStats } from "@/data/stats";
import { getSupport } from "@/data/support";
import { getTestimonials } from "@/data/testimonials";
import { apiBase } from "@/lib/api";
import type { Locale } from "@/lib/i18n";
import { isAllowedImage } from "@/lib/media";
import { getPublishedPages } from "@/lib/pages";

/**
 * Website copy editable from the admin panel.
 *
 * Every section has bundled defaults (the data/ files). The admin panel saves only the
 * fields it edits, per language, at `/site-content`; those values are merged over the
 * defaults here, so a missing or partial save never blanks the page.
 */
function seoDefaults(locale: Locale) {
  const { title, description, ogAlt, keywords } = getSeo(locale);
  const support = getSupport(locale);
  const deletion = getAccountDeletion(locale);
  const legal = getLegal(locale);
  return {
    title,
    description,
    ogAlt,
    keywords: [...keywords],
    pages: {
      support: { title: support.metaTitle, description: support.metaDescription },
      privacy: { title: legal.privacy.title, description: legal.privacy.description },
      terms: { title: legal.terms.title, description: legal.terms.description },
      accountDeletion: { title: deletion.metaTitle, description: deletion.metaDescription },
    },
  };
}

export const sectionDefaults = {
  settings: () => getSettingsDefaults(),
  home: () => getHomeDefaults(),
  seo: seoDefaults,
  navigation: (locale: Locale) => ({ ...getNavigation(locale), getAppHref: "#download" }),
  hero: (locale: Locale) => ({
    ...getHero(locale),
    downloadHref: "#download",
    watchHref: "#how-it-works",
  }),
  stats: getStats,
  problem: getProblem,
  "how-it-works": getHowItWorks,
  features: getFeatures,
  showcase: getShowcase,
  notifications: getNotifications,
  pricing: (locale: Locale) => ({ ...getPricing(locale), ctaHref: "#download" }),
  locations: getLocations,
  integrations: getIntegrations,
  download: getDownload,
  testimonials: getTestimonials,
  faq: getFaq,
  newsletter: getNewsletter,
  "contact-form": getContactForm,
  footer: (locale: Locale) => ({
    ...getFooter(locale),
    email: "" as string,
    phone: "" as string,
    phoneHref: "" as string,
    address: "" as string,
  }),
} satisfies Record<string, (locale: Locale) => object>;

export type SectionKey = keyof typeof sectionDefaults;
export type SectionData<K extends SectionKey> = ReturnType<(typeof sectionDefaults)[K]>;

/** Saved once (under English) and used by every language. */
export const globalSections: SectionKey[] = ["settings", "home"];

type Overrides = Record<string, unknown>;

async function fetchOverrides(locale: Locale): Promise<Overrides | null> {
  "use cache";
  // Admin edits show up within about a minute.
  cacheLife({ stale: 60, revalidate: 60, expire: 60 * 60 * 24 * 30 });

  try {
    const response = await fetch(`${apiBase}/site-content?locale=${locale}`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return null;
    const body = (await response.json()) as { success?: boolean; data?: { sections?: unknown } };
    const sections = body.data?.sections;
    return body.success && isPlainObject(sections) ? sections : null;
  } catch {
    return null;
  }
}

/** Last successful answer per language, so a brief API outage never puts the default copy back. */
const lastGood = new Map<Locale, Overrides>();

async function getOverrides(locale: Locale): Promise<Overrides> {
  const fresh = await fetchOverrides(locale);
  if (fresh) {
    lastGood.set(locale, fresh);
    return fresh;
  }
  return lastGood.get(locale) ?? {};
}

export async function getSection<K extends SectionKey>(
  key: K,
  locale: Locale,
): Promise<SectionData<K>> {
  const isGlobal = globalSections.includes(key);
  const overrides = await getOverrides(isGlobal ? "en" : locale);
  const merged = mergeContent(sectionDefaults[key](locale), overrides[key]) as SectionData<K>;
  return finalize(key, merged, locale);
}

/** Cross-section rules applied after the merge. */
async function finalize<K extends SectionKey>(
  key: K,
  data: SectionData<K>,
  locale: Locale,
): Promise<SectionData<K>> {
  if (key === "settings") {
    const settings = data as SectionData<"settings">;
    return {
      ...settings,
      socials: settings.socials.filter((item) => item.label && item.href),
    } as SectionData<K>;
  }

  if (key === "home") {
    const home = data as SectionData<"home">;
    const known = new Set<string>(homeSectionKeys);
    const seen = new Set<string>();
    const sections = home.sections.filter((item) => {
      if (!known.has(item.key) || seen.has(item.key)) return false;
      seen.add(item.key);
      return true;
    });
    // Sections added to the site after the admin last saved the order go at the end.
    for (const sectionKey of homeSectionKeys) {
      if (!seen.has(sectionKey)) sections.push({ key: sectionKey, visible: sectionKey !== "locations" });
    }
    return { sections } as SectionData<K>;
  }

  if (key === "hero" || key === "download") {
    const settings = await getSection("settings", locale);
    return {
      ...data,
      appStoreHref: settings.appStoreUrl,
      playStoreHref: settings.playStoreUrl,
    } as SectionData<K>;
  }

  if (key === "footer") {
    const footer = data as SectionData<"footer">;
    const [settings, pages] = await Promise.all([
      getSection("settings", locale),
      getPublishedPages(),
    ]);
    const columns = footer.columns.map((column) => ({
      ...column,
      links: column.links
        .filter((link) => link.label && link.href)
        .map((link) =>
          link.href.startsWith("mailto:") && link.label.includes("@")
            ? { label: settings.email, href: `mailto:${settings.email}` }
            : link,
        ),
    }));

    const extra = pages
      .filter((page) => page.showInFooter)
      .map((page) => ({ label: page.title(locale), href: `/${page.slug}` }));
    if (extra.length > 0) {
      const target = columns[1] ?? columns[0];
      if (target) target.links = [...target.links, ...extra];
    }

    return {
      ...footer,
      columns,
      email: settings.email,
      phone: settings.phone,
      phoneHref: settings.phone ? `tel:${settings.phone.replace(/[^\d+]/g, "")}` : "",
      address: settings.address,
      socials: settings.socials,
    } as SectionData<K>;
  }

  return data;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Deep merge of saved values over defaults.
 * - Objects merge key by key.
 * - A saved list replaces the default list; each saved item is completed from the default
 *   item at the same position (or the last one), so fields the admin panel does not edit
 *   (icons, image sizes) are kept.
 * - A saved value of a different type than the default is ignored.
 * - An image path is only accepted from this site or the KeyBank media host.
 */
export function mergeContent(base: unknown, override: unknown): unknown {
  if (override === undefined || override === null) return base;

  if (Array.isArray(base)) {
    if (!Array.isArray(override)) return base;
    return override.map((item, index) => {
      const template = base[index] ?? base[base.length - 1];
      return isPlainObject(item) ? mergeContent(isPlainObject(template) ? template : {}, item) : item;
    });
  }

  if (isPlainObject(base)) {
    if (!isPlainObject(override)) return base;
    const result: Record<string, unknown> = { ...base };
    for (const [key, value] of Object.entries(override)) {
      result[key] = key in base ? mergeContent(base[key], value) : value;
    }
    return result;
  }

  if (base === undefined) return override;
  if (typeof base !== typeof override) return base;

  if (typeof base === "string" && typeof override === "string" && isImagePath(base)) {
    return isAllowedImage(override) ? override : base;
  }

  return override;
}

function isImagePath(value: string) {
  return value.startsWith("/images/");
}
