import { NewsletterClient } from "@/components/sections/NewsletterClient";
import { getSection } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export async function Newsletter({ locale }: { locale: Locale }) {
  const copy = await getSection("newsletter", locale);
  return <NewsletterClient copy={copy} />;
}
