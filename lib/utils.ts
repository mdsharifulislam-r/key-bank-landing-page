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

/** "AED 1,199": whole amounts without decimals, Latin digits with a thousands separator. */
export function formatMoney(amount: number, currency = "AED"): string {
  const rounded = Math.round(amount * 100) / 100;
  const text = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: Number.isInteger(rounded) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(rounded);
  return `${currency} ${text}`;
}
