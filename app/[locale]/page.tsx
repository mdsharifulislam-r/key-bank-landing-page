import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { AppShowcase } from "@/components/sections/AppShowcase";
import { DownloadCta } from "@/components/sections/DownloadCta";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Integrations } from "@/components/sections/Integrations";
import { Locations } from "@/components/sections/Locations";
import { Navbar } from "@/components/sections/Navbar";
import { Newsletter } from "@/components/sections/Newsletter";
import { Notifications } from "@/components/sections/Notifications";
import { Pricing } from "@/components/sections/Pricing";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { getSection } from "@/lib/content";
import { hasLocale, locales, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};

  const seo = await getSection("seo", locale);
  const canonical = `${site.url}/${locale}`;
  const languages = Object.fromEntries([
    ...locales.map((item) => [item, `${site.url}/${item}`]),
    ["x-default", `${site.url}/en`],
  ]);

  const image = {
    url: `${site.url}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: seo.ogAlt,
  };

  return {
    metadataBase: new URL(site.url),
    title: { absolute: seo.title },
    description: seo.description,
    keywords: seo.keywords,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: "website",
      url: canonical,
      title: seo.title,
      description: seo.description,
      siteName: site.name,
      locale: locale === "ar" ? "ar" : locale === "fr" ? "fr_FR" : "en_US",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [image.url],
    },
  };
}

const homeSections: Record<string, (locale: Locale) => ReactNode> = {
  hero: (locale) => <Hero locale={locale} />,
  stats: (locale) => <Stats locale={locale} />,
  problem: (locale) => <ProblemSolution locale={locale} />,
  "how-it-works": (locale) => <HowItWorks locale={locale} />,
  features: (locale) => <Features locale={locale} />,
  showcase: (locale) => <AppShowcase locale={locale} />,
  notifications: (locale) => <Notifications locale={locale} />,
  pricing: (locale) => <Pricing locale={locale} />,
  locations: (locale) => <Locations locale={locale} />,
  integrations: (locale) => <Integrations locale={locale} />,
  download: (locale) => <DownloadCta locale={locale} />,
  testimonials: (locale) => <Testimonials locale={locale} />,
  faq: (locale) => <Faq locale={locale} />,
  newsletter: (locale) => <Newsletter locale={locale} />,
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const home = await getSection("home", locale);

  return (
    <>
      <JsonLd locale={locale} />
      <Navbar locale={locale} />
      <main id="main">
        {home.sections
          .filter((section) => section.visible !== false && homeSections[section.key])
          .map((section) => (
            <Fragment key={section.key}>{homeSections[section.key](locale)}</Fragment>
          ))}
      </main>
      <Footer locale={locale} />
    </>
  );
}
