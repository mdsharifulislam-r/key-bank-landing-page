import { getCopy, type Locale } from "@/lib/i18n";

type LegalPageCopy = { eyebrow: string; title: string; description: string };

type LegalCopy = {
  privacy: LegalPageCopy;
  terms: LegalPageCopy;
  updated: string;
  toc: string;
  englishNotice: string;
  backToTop: string;
  helpTitle: string;
  helpBody: string;
  helpAction: string;
  related: string;
  links: { href: string; label: string; description: string }[];
};

const legal: { en: LegalCopy; ar: LegalCopy; fr: LegalCopy } = {
  en: {
    privacy: {
      eyebrow: "Legal",
      title: "Privacy Policy",
      description:
        "What personal data KeyBank collects when hosts and guests use the app, why we use it, who we share it with, and the rights you have.",
    },
    terms: {
      eyebrow: "Legal",
      title: "Terms & Conditions",
      description:
        "The agreement between you and KeyBank for booking smart lockers, sending access codes and paying for plans.",
    },
    updated: "Last updated",
    toc: "On this page",
    englishNotice: "",
    backToTop: "Back to top",
    helpTitle: "Questions about this page?",
    helpBody: "Our team answers privacy and account questions by email.",
    helpAction: "Contact support",
    related: "Related",
    links: [
      { href: "/terms", label: "Terms & Conditions", description: "Using KeyBank, bookings and payments" },
      { href: "/privacy", label: "Privacy Policy", description: "How we handle personal data" },
      { href: "/account-deletion", label: "Delete your account", description: "Steps and what we keep" },
      { href: "/support", label: "Support center", description: "Help with codes, lockers and billing" },
    ],
  },
  ar: {
    privacy: {
      eyebrow: "قانوني",
      title: "سياسة الخصوصية",
      description:
        "البيانات الشخصية التي يجمعها KeyBank عند استخدام المضيفين والضيوف للتطبيق، وسبب استخدامها، ومن نشاركها معه، وحقوقك.",
    },
    terms: {
      eyebrow: "قانوني",
      title: "الشروط والأحكام",
      description: "الاتفاقية بينك وبين KeyBank لحجز الخزائن الذكية وإرسال رموز الوصول ودفع الباقات.",
    },
    updated: "آخر تحديث",
    toc: "في هذه الصفحة",
    englishNotice:
      "هذا المستند متاح باللغة الإنجليزية. النسخة الإنجليزية هي النسخة المعتمدة. للاستفسار باللغة العربية، تواصل مع فريق الدعم.",
    backToTop: "العودة إلى الأعلى",
    helpTitle: "لديك سؤال عن هذه الصفحة؟",
    helpBody: "يجيب فريقنا عن أسئلة الخصوصية والحساب عبر البريد الإلكتروني.",
    helpAction: "تواصل مع الدعم",
    related: "صفحات ذات صلة",
    links: [
      { href: "/terms", label: "الشروط والأحكام", description: "استخدام KeyBank والحجوزات والمدفوعات" },
      { href: "/privacy", label: "سياسة الخصوصية", description: "كيف نتعامل مع البيانات الشخصية" },
      { href: "/account-deletion", label: "حذف حسابك", description: "الخطوات وما نحتفظ به" },
      { href: "/support", label: "مركز الدعم", description: "مساعدة في الرموز والخزائن والفوترة" },
    ],
  },
  fr: {
    privacy: {
      eyebrow: "Mentions légales",
      title: "Politique de confidentialité",
      description:
        "Les données personnelles que KeyBank collecte lorsque les hôtes et les voyageurs utilisent l'application, pourquoi, avec qui nous les partageons et vos droits.",
    },
    terms: {
      eyebrow: "Mentions légales",
      title: "Conditions générales",
      description:
        "Le contrat entre vous et KeyBank pour réserver des casiers connectés, envoyer des codes d'accès et payer les forfaits.",
    },
    updated: "Dernière mise à jour",
    toc: "Sur cette page",
    englishNotice:
      "Ce document est disponible en anglais. La version anglaise fait foi. Pour toute question en français, contactez l'assistance.",
    backToTop: "Retour en haut",
    helpTitle: "Une question sur cette page ?",
    helpBody: "Notre équipe répond par e-mail aux questions de confidentialité et de compte.",
    helpAction: "Contacter l'assistance",
    related: "Voir aussi",
    links: [
      { href: "/terms", label: "Conditions générales", description: "Utilisation, réservations et paiements" },
      { href: "/privacy", label: "Politique de confidentialité", description: "Le traitement des données personnelles" },
      { href: "/account-deletion", label: "Supprimer votre compte", description: "Les étapes et ce que nous conservons" },
      { href: "/support", label: "Centre d'assistance", description: "Aide sur les codes, casiers et la facturation" },
    ],
  },
};

export function getLegal(locale: Locale) {
  return getCopy(legal, locale);
}

const dateLocales: Record<Locale, string> = { en: "en-GB", ar: "ar", fr: "fr-FR" };

export function formatLegalDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(dateLocales[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}
