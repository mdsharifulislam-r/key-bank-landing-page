import { getCopy, type Locale } from "@/lib/i18n";
import type { ApiPlan } from "@/lib/api";

export type PricingPlan = {
  id: string;
  name: string;
  description: string;
  price: number;
  periodLabel: string;
  cadence: string;
  features: string[];
  badge: string;
  highlight: boolean;
  promoLabel: string;
};

type PeriodCopy = {
  label: string;
  cadence: string;
};

const periods: Record<Locale, Record<string, PeriodCopy>> = {
  en: {
    day: { label: "/24 hours", cadence: "Billed per 24 hours" },
    daily: { label: "/24 hours", cadence: "Billed per 24 hours" },
    week: { label: "/week", cadence: "Billed per week" },
    weekly: { label: "/week", cadence: "Billed per week" },
    month: { label: "/month", cadence: "Billed monthly" },
    monthly: { label: "/month", cadence: "Billed monthly" },
    year: { label: "/year", cadence: "Billed yearly" },
    yearly: { label: "/year", cadence: "Billed yearly" },
    annual: { label: "/year", cadence: "Billed yearly" },
    annually: { label: "/year", cadence: "Billed yearly" },
  },
  ar: {
    day: { label: "/24 ساعة", cadence: "يُحاسب كل 24 ساعة" },
    daily: { label: "/24 ساعة", cadence: "يُحاسب كل 24 ساعة" },
    week: { label: "/أسبوع", cadence: "يُحاسب عن كل أسبوع" },
    weekly: { label: "/أسبوع", cadence: "يُحاسب عن كل أسبوع" },
    month: { label: "/شهر", cadence: "يُحاسب شهرياً" },
    monthly: { label: "/شهر", cadence: "يُحاسب شهرياً" },
    year: { label: "/سنة", cadence: "يُحاسب سنوياً" },
    yearly: { label: "/سنة", cadence: "يُحاسب سنوياً" },
    annual: { label: "/سنة", cadence: "يُحاسب سنوياً" },
    annually: { label: "/سنة", cadence: "يُحاسب سنوياً" },
  },
  fr: {
    day: { label: "/24 h", cadence: "Facturé par tranche de 24 h" },
    daily: { label: "/24 h", cadence: "Facturé par tranche de 24 h" },
    week: { label: "/semaine", cadence: "Facturé à la semaine" },
    weekly: { label: "/semaine", cadence: "Facturé à la semaine" },
    month: { label: "/mois", cadence: "Facturé au mois" },
    monthly: { label: "/mois", cadence: "Facturé au mois" },
    year: { label: "/an", cadence: "Facturé à l'année" },
    yearly: { label: "/an", cadence: "Facturé à l'année" },
    annual: { label: "/an", cadence: "Facturé à l'année" },
    annually: { label: "/an", cadence: "Facturé à l'année" },
  },
};

const pricing = {
  en: {
    eyebrow: "Pricing",
    title: "Duration packages",
    description: "Start with a single turnover or keep a locker on a longer plan.",
    cta: "Get the App",
    currency: "AED",
    perUnit: "per locker compartment",
    note: "All prices are in UAE dirhams (AED) and apply per locker compartment.",
    highlightLabel: "Best Value",
    paymentNote: "Pay securely by card with Stripe.",
    screenAlt: "KeyBank duration packages screen with daily, weekly, and yearly plans",
    unavailable: "Plans are unavailable right now. Please try again in a moment.",
  },
  ar: {
    eyebrow: "الأسعار",
    title: "باقات المدة",
    description: "ابدأ بإقامة واحدة أو أبقِ الخزانة على خطة أطول.",
    cta: "حمّل التطبيق",
    currency: "AED",
    perUnit: "لكل حجيرة خزانة",
    note: "جميع الأسعار بالدرهم الإماراتي (AED) ولكل حجيرة خزانة.",
    highlightLabel: "القيمة الأفضل",
    paymentNote: "ادفع بأمان بالبطاقة عبر Stripe.",
    screenAlt: "شاشة باقات المدة في KeyBank للخطط اليومية والأسبوعية والسنوية",
    unavailable: "الباقات غير متاحة الآن. حاول مرة أخرى بعد قليل.",
  },
  fr: {
    eyebrow: "Tarifs",
    title: "Forfaits de durée",
    description: "Commencez par une seule rotation ou gardez un casier sur une formule plus longue.",
    cta: "Obtenir l'application",
    currency: "AED",
    perUnit: "par compartiment de casier",
    note: "Tous les prix sont en dirhams des EAU (AED) et s'entendent par compartiment de casier.",
    highlightLabel: "Meilleure offre",
    paymentNote: "Paiement sécurisé par carte avec Stripe.",
    screenAlt: "Écran des forfaits KeyBank : formules au jour, à la semaine et à l'année",
    unavailable: "Les forfaits sont indisponibles pour le moment. Réessayez dans un instant.",
  },
};

export function getPricing(locale: Locale) {
  return {
    ...getCopy(pricing, locale),
    screenSrc: "/images/app-pricing.png",
  };
}

export function toPricingPlans(plans: ApiPlan[], locale: Locale): PricingPlan[] {
  const labels = periods[locale];
  return plans.map((plan) => {
    const period = labels[plan.recurring];
    return {
      id: plan.id,
      name: plan.name,
      description: plan.description,
      price: plan.price,
      periodLabel: period?.label ?? (plan.recurring ? `/${plan.recurring}` : ""),
      cadence: period?.cadence ?? plan.recurring,
      features: plan.features,
      badge: plan.badge,
      highlight: plan.highlight,
      promoLabel: plan.promoLabel,
    };
  });
}
