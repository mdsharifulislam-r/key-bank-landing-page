import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { getDirection, hasLocale } from "@/lib/i18n";
import { getPage, getPublishedPages } from "@/lib/pages";

type Params = Promise<{ locale: string; slug: string }>;

/** Pages created in the admin panel (Website → Pages). */
export async function generateStaticParams() {
  const pages = await getPublishedPages();
  // Cache Components needs at least one entry; the placeholder renders as not found.
  return pages.length > 0 ? pages.map((page) => ({ slug: page.slug })) : [{ slug: "page-not-found" }];
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) return {};
  const page = await getPage(slug);
  if (!page) return { robots: { index: false, follow: false } };
  const copy = page.translation(locale);
  return {
    title: copy.title,
    description: copy.description || undefined,
    alternates: { canonical: `/${locale}/${slug}` },
  };
}

export default function CustomPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-mist" />}>
      <PageBody params={params} />
    </Suspense>
  );
}

async function PageBody({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();
  const page = await getPage(slug);
  if (!page) notFound();
  const copy = page.translation(locale);
  const fallbackLanguage = !copy.content.trim() ? page.translation("en") : copy;

  return (
    <>
      <Navbar locale={locale} />
      <main id="main">
        <PageHero eyebrow="KeyBank" title={copy.title} description={copy.description || undefined} />
        <Container className="py-12 sm:py-16">
          <article
            dir={getDirection(locale)}
            className="legal-html mx-auto max-w-3xl rounded-3xl border border-navy/5 bg-white p-6 text-[15px] leading-7 text-navy/80 shadow-card sm:p-10 sm:text-base"
            dangerouslySetInnerHTML={{ __html: fallbackLanguage.content }}
          />
        </Container>
      </main>
      <Footer locale={locale} />
    </>
  );
}
