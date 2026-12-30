import {
  ArrowRight,
  BoxSelect,
  Clock3,
  CreditCard,
  Mail,
  QrCode,
  Siren,
  UserRoundCog,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RelatedLinks } from "@/components/legal/RelatedLinks";
import { FaqList } from "@/components/sections/FaqList";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { getFaq } from "@/data/faq";
import { getSupport, type SupportTopicIcon } from "@/data/support";
import { getLocalizedFaqs, type FaqItem } from "@/lib/api";
import { hasLocale } from "@/lib/i18n";
import { getSection } from "@/lib/content";
import { localizeHref } from "@/lib/utils";

const topicIcons: Record<SupportTopicIcon, LucideIcon> = {
  code: QrCode,
  locker: BoxSelect,
  billing: CreditCard,
  account: UserRoundCog,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return { robots: { index: false, follow: false } };
  const copy = (await getSection("seo", locale)).pages.support;
  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical: `/${locale}/support` },
  };
}

export default async function SupportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const copy = getSupport(locale);
  const { email } = await getSection("settings", locale);
  const mailto = `mailto:${email}?subject=${encodeURIComponent(copy.mailSubject)}`;

  const remoteFaqs = await getLocalizedFaqs(locale);
  const faqs: FaqItem[] =
    remoteFaqs && remoteFaqs.length > 0
      ? remoteFaqs
      : getFaq(locale).items.map((item, index) => ({
          id: `local-${index}`,
          question: item.question,
          answer: item.answer,
        }));

  return (
    <>
      <Navbar locale={locale} />
      <main id="main" className="bg-mist">
        <PageHero eyebrow={copy.eyebrow} title={copy.title} description={copy.description}>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <ButtonLink href={mailto}>
              <Mail className="h-4 w-4" aria-hidden="true" />
              {copy.emailAction}
            </ButtonLink>
            <p className="inline-flex items-center gap-2 text-sm text-white/70">
              <Clock3 className="h-4 w-4 text-primary-300" aria-hidden="true" />
              {copy.replyTime}
            </p>
          </div>
        </PageHero>

        <Container className="py-14 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brown">{copy.topicsEyebrow}</p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">{copy.topicsTitle}</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {copy.topics.map((topic) => {
              const Icon = topicIcons[topic.icon];
              return (
                <li key={topic.title} className="flex flex-col rounded-3xl border border-navy/5 bg-white p-6 shadow-card sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cream text-brown">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-lg font-semibold text-navy">{topic.title}</h3>
                  </div>
                  <ul className="mt-5 flex-1 list-disc space-y-2 ps-5 text-sm leading-6 text-navy/75 marker:text-primary-500">
                    {topic.tips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                  {topic.link ? (
                    <a
                      href={localizeHref(locale, topic.link.href)}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brown hover:text-primary-700"
                    >
                      {topic.link.label}
                      <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                    </a>
                  ) : null}
                </li>
              );
            })}
          </ul>

          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="mt-14 scroll-mt-28 grid gap-6 lg:grid-cols-[1.3fr_1fr]"
          >
            <div className="rounded-3xl bg-navy p-6 text-white sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-300">{copy.contactEyebrow}</p>
              <h2 id="contact-heading" className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                {copy.contactTitle}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 sm:text-base">{copy.contactBody}</p>
              <a
                href={mailto}
                className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-base font-semibold transition hover:border-primary-400"
              >
                <Mail className="h-5 w-5 text-primary-300" aria-hidden="true" />
                {email}
              </a>
              <h3 className="mt-8 text-sm font-semibold text-white">{copy.includeTitle}</h3>
              <ul className="mt-3 grid gap-2 text-sm text-white/75 sm:grid-cols-2">
                {copy.include.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-400" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="self-start rounded-3xl border border-primary-200 bg-cream p-6 sm:p-8">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-primary-700 shadow-card">
                <Siren className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-heading text-lg font-semibold text-navy">{copy.urgentTitle}</h2>
              <p className="mt-2 text-sm leading-6 text-navy/75 sm:text-base">{copy.urgentBody}</p>
            </div>
          </section>

          <section id="faq" aria-labelledby="support-faq-heading" className="mt-16 scroll-mt-28">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brown">{copy.faqEyebrow}</p>
              <h2 id="support-faq-heading" className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                {copy.faqTitle}
              </h2>
            </div>
            <FaqList items={faqs} />
          </section>

          <RelatedLinks locale={locale} current="/support" />
        </Container>
      </main>
      <Footer locale={locale} />
    </>
  );
}
