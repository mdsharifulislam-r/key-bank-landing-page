import { CalendarDays, Languages, LifeBuoy, ListOrdered } from "lucide-react";
import { RelatedLinks } from "@/components/legal/RelatedLinks";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { formatLegalDate, getLegal } from "@/data/legal";
import { LEGAL_EFFECTIVE_DATE } from "@/data/legal-content";
import type { Locale } from "@/lib/i18n";
import { getLegalDocument, type LegalType, type TocItem } from "@/lib/legal";
import { localizeHref } from "@/lib/utils";

export async function LegalPage({ type, locale }: { type: LegalType; locale: Locale }) {
  const copy = getLegal(locale);
  const page = copy[type];
  const { html, toc } = await getLegalDocument(type, locale);

  return (
    <>
      <Navbar locale={locale} />
      <main id="main" className="bg-mist">
        <PageHero eyebrow={page.eyebrow} title={page.title} description={page.description}>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80">
            <CalendarDays className="h-4 w-4 text-primary-300" aria-hidden="true" />
            {copy.updated}: {formatLegalDate(LEGAL_EFFECTIVE_DATE, locale)}
          </p>
        </PageHero>

        <Container className="py-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)]">
            {toc.length > 0 ? (
              <aside className="hidden lg:block">
                <div className="sticky top-28 rounded-3xl border border-navy/5 bg-white p-5 shadow-card">
                  <TocList title={copy.toc} toc={toc} />
                </div>
              </aside>
            ) : null}

            <div className={toc.length > 0 ? "" : "lg:col-span-2"}>
              {toc.length > 0 ? (
                <details className="group mb-6 rounded-3xl border border-navy/5 bg-white p-5 shadow-card lg:hidden">
                  <summary className="flex cursor-pointer list-none items-center gap-2 font-heading text-sm font-semibold text-navy">
                    <ListOrdered className="h-4 w-4 text-brown" aria-hidden="true" />
                    {copy.toc}
                  </summary>
                  <div className="mt-4">
                    <TocList toc={toc} />
                  </div>
                </details>
              ) : null}

              {copy.englishNotice ? (
                <p className="mb-6 flex items-start gap-3 rounded-2xl border border-primary-200 bg-cream px-4 py-3 text-sm leading-6 text-brown">
                  <Languages className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  {copy.englishNotice}
                </p>
              ) : null}

              <article
                lang="en"
                dir="ltr"
                className="legal-html rounded-3xl border border-navy/5 bg-white p-6 text-[15px] leading-7 text-navy/80 shadow-card sm:p-10 sm:text-base"
                dangerouslySetInnerHTML={{ __html: html }}
              />

              <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-500/15 text-primary-300">
                    <LifeBuoy className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-heading text-lg font-semibold">{copy.helpTitle}</h2>
                    <p className="mt-1 text-sm leading-6 text-white/70">{copy.helpBody}</p>
                  </div>
                </div>
                <ButtonLink href={localizeHref(locale, "/support#contact")} className="shrink-0">
                  {copy.helpAction}
                </ButtonLink>
              </div>

              <RelatedLinks locale={locale} current={`/${type}`} />
            </div>
          </div>
        </Container>
      </main>
      <Footer locale={locale} />
    </>
  );
}

function TocList({ title, toc }: { title?: string; toc: TocItem[] }) {
  return (
    <>
      {title ? (
        <p className="mb-3 flex items-center gap-2 font-heading text-sm font-semibold text-navy">
          <ListOrdered className="h-4 w-4 text-brown" aria-hidden="true" />
          {title}
        </p>
      ) : null}
      <ol className="max-h-[calc(100vh-12rem)] space-y-0.5 overflow-y-auto" dir="ltr" lang="en">
        {toc.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="flex gap-3 rounded-xl px-2 py-1.5 text-sm leading-5 text-navy/70 transition hover:bg-cream hover:text-navy"
            >
              <span className="w-5 shrink-0 text-end font-semibold tabular-nums text-primary-600">
                {index + 1}
              </span>
              <span>{item.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </>
  );
}
