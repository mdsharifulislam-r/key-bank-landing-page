import { ArrowUpRight } from "lucide-react";
import { getLegal } from "@/data/legal";
import type { Locale } from "@/lib/i18n";
import { cn, localizeHref } from "@/lib/utils";

/** Cards linking the legal / support / account-deletion pages to each other. */
export function RelatedLinks({ locale, current }: { locale: Locale; current: string }) {
  const copy = getLegal(locale);
  const links = copy.links.filter((link) => link.href !== current);

  return (
    <nav aria-label={copy.related} className="mt-14">
      <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-brown">{copy.related}</h2>
      <ul className={cn("mt-4 grid gap-4", links.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={localizeHref(locale, link.href)}
              className="group flex h-full items-start justify-between gap-4 rounded-3xl border border-navy/5 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-primary-300"
            >
              <span>
                <span className="block font-heading text-base font-semibold text-navy">{link.label}</span>
                <span className="mt-1 block text-sm leading-6 text-navy/65">{link.description}</span>
              </span>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-brown transition group-hover:text-primary-600 rtl:-scale-x-100"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
