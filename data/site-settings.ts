import { getCopy, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

/** Sections of the home page, in display order. Keys match `homeSectionKeys` in app/[locale]/page.tsx. */
export const homeSectionKeys = [
  "hero",
  "stats",
  "problem",
  "how-it-works",
  "features",
  "showcase",
  "notifications",
  "pricing",
  "locations",
  "integrations",
  "download",
  "testimonials",
  "faq",
  "newsletter",
] as const;

export type HomeSectionKey = (typeof homeSectionKeys)[number];

export type SocialLink = { label: string; href: string };

/** Branding, contact details, store links and social profiles. Shared by every language. */
export function getSettingsDefaults() {
  return {
    favicon: "/images/favicon.png" as string,
    logo: "/images/logo.png" as string,
    email: site.email as string,
    phone: site.phone as string,
    address: "" as string,
    appStoreUrl: site.appStoreUrl as string,
    playStoreUrl: site.playStoreUrl as string,
    socials: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Facebook", href: "https://facebook.com" },
      { label: "X", href: "https://x.com" },
    ] as SocialLink[],
  };
}

/** Which home sections show, and in what order. Shared by every language. */
export function getHomeDefaults() {
  return {
    // Locations stays off until real lockers are listed; turn it on from the admin panel.
    sections: homeSectionKeys.map((key) => ({ key: key as string, visible: key !== "locations" })),
  };
}

const locations = {
  en: {
    eyebrow: "Locations",
    title: "Find a KeyBank locker",
    description: "Smart lockers where your guests can collect and return keys at any hour.",
    directions: "Get directions",
  },
  ar: {
    eyebrow: "المواقع",
    title: "اعثر على خزانة KeyBank",
    description: "خزائن ذكية يستلم فيها ضيوفك المفاتيح ويعيدونها في أي وقت.",
    directions: "الاتجاهات",
  },
  fr: {
    eyebrow: "Emplacements",
    title: "Trouver un casier KeyBank",
    description: "Des casiers connectés où vos voyageurs récupèrent et rendent les clés à toute heure.",
    directions: "Itinéraire",
  },
};

export function getLocations(locale: Locale) {
  return getCopy(locations, locale);
}
