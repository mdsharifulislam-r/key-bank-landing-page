import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContactForm } from "@/components/sections/ContactForm";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { getSection } from "@/lib/content";
import { getDirection, hasLocale } from "@/lib/i18n";
import { getPage, getPublishedPages } from "@/lib/pages";
import { cn } from "@/lib/utils";

type Params = Promise<{ locale: string; slug: string }>;

/** Pages whose banner is plain navy with the logo, as the client asked. Add slugs to roll it out. */
const SOLID_BANNER_PAGES = new Set(["who-we-serve"]);

/** Pages that show the contact form next to their text. "Enquire Now" links to /enquiries. */
const CONTACT_FORM_PAGES = new Set(["enquiries"]);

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
  const withForm = CONTACT_FORM_PAGES.has(slug);
  const [page, settings, formCopy] = await Promise.all([
    getPage(slug),
    getSection("settings", locale),
    withForm ? getSection("contact-form", locale) : null,
  ]);
  if (!page) notFound();
  const copy = page.translation(locale);
  const fallbackLanguage = !copy.content.trim() ? page.translation("en") : copy;
  const article = fallbackLanguage.content.trim() ? (
    <article
      dir={getDirection(locale)}
      className={cn(
        "legal-html rounded-3xl border border-navy/5 bg-white p-6 text-[15px] leading-7 text-navy/80 shadow-card sm:p-10 sm:text-base",
        !formCopy && "mx-auto max-w-3xl",
      )}
      dangerouslySetInnerHTML={{ __html: fallbackLanguage.content }}
    />
  ) : null;

  return (
    <>
      <Navbar locale={locale} />
      <main id="main">
        <PageHero
          eyebrow="KeyBank"
          title={copy.title}
          description={copy.description || undefined}
          variant={SOLID_BANNER_PAGES.has(slug) ? "solid" : "glow"}
          logoSrc={settings.logo}
        />
        <Container className="py-12 sm:py-16">
          {formCopy ? (
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
              <div id="contact-form" className="scroll-mt-28">
                <ContactForm copy={formCopy} locale={locale} />
              </div>
              {article}
            </div>
          ) : (
            article
          )}
        </Container>
      </main>
      <Footer locale={locale} />
    </>
  );
}
