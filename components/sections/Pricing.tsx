import { Check, CreditCard, Gift, Star } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { toPricingPlans, type PricingPlan } from "@/data/pricing";
import { getPlans } from "@/lib/api";
import { getSection } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { cn, formatMoney, localizeHref } from "@/lib/utils";

export async function Pricing({ locale }: { locale: Locale }) {
  const copy = await getSection("pricing", locale);
  const plans = toPricingPlans((await getPlans()) ?? [], locale);
  const ctaHref = localizeHref(locale, copy.ctaHref);

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="scroll-mt-28 bg-white py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          id="pricing-heading"
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />
        {copy.note ? (
          <p className="mx-auto mt-5 max-w-2xl text-center text-sm font-medium text-brown">{copy.note}</p>
        ) : null}

        <div className="mt-14 grid items-center gap-10 xl:grid-cols-[220px_minmax(0,1fr)]">
          <Reveal className="mx-auto hidden xl:block">
            <PhoneMockup src={copy.screenSrc} alt={copy.screenAlt} width={390} height={844} sizes="220px" />
          </Reveal>

          {plans.length === 0 ? (
            <p className="text-center text-sm leading-6 text-navy/70">{copy.unavailable}</p>
          ) : (
            <ul
              className={cn(
                "mx-auto grid w-full items-stretch gap-6 pt-4",
                plans.length === 1 && "max-w-sm",
                plans.length === 2 && "max-w-3xl md:grid-cols-2",
                plans.length >= 3 && "md:grid-cols-2 lg:grid-cols-3",
              )}
            >
              {plans.map((plan, index) => (
                <li
                  key={plan.id}
                  className={cn(
                    "flex",
                    // Three cards on a two-column tablet row: the last one centres below.
                    plans.length >= 3 &&
                      index === plans.length - 1 &&
                      plans.length % 2 === 1 &&
                      "md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)] lg:col-span-1 lg:w-auto",
                  )}
                >
                  <PlanCard
                    plan={plan}
                    currency={copy.currency}
                    perUnit={copy.perUnit}
                    highlightLabel={copy.highlightLabel}
                    cta={copy.cta}
                    ctaHref={ctaHref}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="mt-10 flex items-center justify-center gap-2 text-sm text-navy/70">
          <CreditCard className="h-4 w-4 text-brown" aria-hidden="true" />
          {copy.paymentNote}
        </p>
        <div className="mx-auto mt-8 max-w-[200px] xl:hidden">
          <PhoneMockup src={copy.screenSrc} alt={copy.screenAlt} width={390} height={844} sizes="200px" />
        </div>
      </Container>
    </section>
  );
}

function PlanCard({
  plan,
  currency,
  perUnit,
  highlightLabel,
  cta,
  ctaHref,
}: {
  plan: PricingPlan;
  currency: string;
  perUnit: string;
  highlightLabel: string;
  cta: string;
  ctaHref: string;
}) {
  const featured = plan.highlight;
  const badge = plan.badge || (featured ? highlightLabel : "");

  return (
    <article
      className={cn(
        "relative flex w-full flex-col rounded-3xl p-6 sm:p-7",
        featured
          ? "border-2 border-primary-500 bg-navy text-white shadow-[0_30px_70px_-30px_rgba(15,16,51,0.8)]"
          : "border border-navy/10 bg-white text-navy shadow-card",
      )}
    >
      {badge ? (
        <span
          className={cn(
            "absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em]",
            featured ? "bg-primary-500 text-navy shadow-glow" : "border border-primary-300 bg-cream text-brown",
          )}
        >
          <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          <bdi>{badge}</bdi>
        </span>
      ) : null}

      <h3 className={cn("font-heading text-xl font-bold", featured ? "text-white" : "text-navy")}>
        <bdi>{plan.name}</bdi>
      </h3>
      {plan.description ? (
        <p className={cn("mt-2 text-sm leading-6", featured ? "text-white/70" : "text-navy/70")}>
          <bdi>{plan.description}</bdi>
        </p>
      ) : null}

      <div className={cn("mt-6 border-t pt-6", featured ? "border-white/10" : "border-navy/10")}>
        <p className="flex flex-wrap items-baseline gap-x-1.5">
          <span
            dir="ltr"
            className={cn("font-heading text-4xl font-bold tracking-tight", featured ? "text-primary-300" : "text-navy")}
          >
            {formatMoney(plan.price, currency)}
          </span>
          <span className={cn("text-sm font-medium", featured ? "text-white/70" : "text-navy/60")}>{plan.periodLabel}</span>
        </p>
        <p className={cn("mt-1 text-sm font-semibold", featured ? "text-primary-200" : "text-brown")}>{perUnit}</p>
        {plan.cadence ? (
          <p className={cn("mt-0.5 text-xs", featured ? "text-white/55" : "text-navy/55")}>{plan.cadence}</p>
        ) : null}
      </div>

      {plan.promoLabel ? (
        <p
          className={cn(
            "mt-5 flex items-start gap-2 rounded-2xl px-4 py-3 text-sm font-semibold",
            featured
              ? "bg-primary-500/15 text-primary-200 ring-1 ring-primary-400/40"
              : "bg-cream text-brown ring-1 ring-primary-200",
          )}
        >
          <Gift className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <bdi>{plan.promoLabel}</bdi>
        </p>
      ) : null}

      {plan.features.length > 0 ? (
        <ul className="mt-6 flex-1 space-y-3">
          {plan.features.map((feature) => (
            <li
              key={feature}
              className={cn("flex items-start gap-2.5 text-sm leading-6", featured ? "text-white/85" : "text-navy/80")}
            >
              <span
                className={cn(
                  "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                  featured ? "bg-primary-500 text-navy" : "bg-cream text-brown",
                )}
                aria-hidden="true"
              >
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              <bdi>{feature}</bdi>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex-1" />
      )}

      <ButtonLink href={ctaHref} variant={featured ? "primary" : "secondary"} className="mt-8 w-full">
        {cta}
      </ButtonLink>
    </article>
  );
}
