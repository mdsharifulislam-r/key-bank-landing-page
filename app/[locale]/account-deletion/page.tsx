import { AlertTriangle, Archive, CheckCircle2, Mail, PencilLine, Trash2 } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RelatedLinks } from "@/components/legal/RelatedLinks";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { getAccountDeletion } from "@/data/account-deletion";
import { hasLocale } from "@/lib/i18n";
import { getSection } from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return { robots: { index: false, follow: false } };
  const copy = (await getSection("seo", locale)).pages.accountDeletion;
  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical: `/${locale}/account-deletion` },
  };
}

export default async function AccountDeletionPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const copy = getAccountDeletion(locale);
  const { email } = await getSection("settings", locale);
  const mailto = `mailto:${email}?subject=${encodeURIComponent(copy.mailSubject)}&body=${encodeURIComponent(copy.mailBody)}`;

  return (
    <>
      <Navbar locale={locale} />
      <main id="main" className="bg-mist">
        <PageHero eyebrow={copy.eyebrow} title={copy.title} description={copy.description}>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <ButtonLink href={mailto}>
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              {copy.requestAction}
            </ButtonLink>
            <p className="text-sm text-white/70">
              {copy.emailLabel}{" "}
              <a href={`mailto:${email}`} className="font-semibold text-white underline decoration-primary-400 underline-offset-4">
                {email}
              </a>
            </p>
          </div>
        </PageHero>

        <Container className="py-14 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brown">{copy.stepsEyebrow}</p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">{copy.stepsTitle}</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.steps.map((step, index) => (
              <li key={step.title} className="relative rounded-3xl border border-navy/5 bg-white p-6 shadow-card">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-500 font-heading text-base font-bold text-navy">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-heading text-base font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-navy/70">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <section className="rounded-3xl border border-navy/5 bg-white p-6 shadow-card sm:p-8" aria-labelledby="deleted-heading">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <Trash2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 id="deleted-heading" className="font-heading text-xl font-semibold text-navy">{copy.deletedTitle}</h2>
              </div>
              <ul className="mt-6 space-y-3">
                {copy.deleted.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-navy/80 sm:text-base">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-3xl border border-navy/5 bg-white p-6 shadow-card sm:p-8" aria-labelledby="kept-heading">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-cream text-brown">
                  <Archive className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 id="kept-heading" className="font-heading text-xl font-semibold text-navy">{copy.keptTitle}</h2>
              </div>
              <dl className="mt-6 divide-y divide-navy/5">
                {copy.kept.map((row) => (
                  <div key={row.item} className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[1fr_1fr] sm:gap-4">
                    <dt className="text-sm font-semibold text-navy sm:text-base">{row.item}</dt>
                    <dd className="text-sm leading-6 text-navy/70">{row.period}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <section className="rounded-3xl border border-primary-200 bg-cream p-6 sm:p-8" aria-labelledby="before-heading">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-primary-700" aria-hidden="true" />
                <h2 id="before-heading" className="font-heading text-lg font-semibold text-navy">{copy.beforeTitle}</h2>
              </div>
              <ul className="mt-4 list-disc space-y-2 ps-5 text-sm leading-6 text-navy/80 marker:text-primary-600 sm:text-base">
                {copy.before.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="flex flex-col rounded-3xl bg-navy p-6 text-white sm:p-8" aria-labelledby="partial-heading">
              <div className="flex items-center gap-3">
                <PencilLine className="h-5 w-5 text-primary-300" aria-hidden="true" />
                <h2 id="partial-heading" className="font-heading text-lg font-semibold">{copy.partialTitle}</h2>
              </div>
              <p className="mt-3 text-sm leading-6 text-white/75">{copy.partialBody}</p>
              <a
                href={`mailto:${email}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-300 hover:text-primary-200"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {email}
              </a>
            </section>
          </div>

          <RelatedLinks locale={locale} current="/account-deletion" />
        </Container>
      </main>
      <Footer locale={locale} />
    </>
  );
}
