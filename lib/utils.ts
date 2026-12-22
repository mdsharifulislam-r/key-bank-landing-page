export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Page-relative links ("#faq", "/terms") → locale-prefixed, so they work from any page. */
export function localizeHref(locale: string, href: string): string {
  if (href.startsWith("#")) return `/${locale}${href}`;
  if (href.startsWith("/") && href !== `/${locale}` && !href.startsWith(`/${locale}/`) && !href.startsWith(`/${locale}#`)) {
    return `/${locale}${href}`;
  }
  return href;
}

export function formatUsd(amount: number): string {
  const rounded = Math.round(amount * 100) / 100;
  const text = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
  return `$${text}`;
}
