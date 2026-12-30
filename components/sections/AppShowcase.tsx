import { AppShowcaseClient } from "@/components/sections/AppShowcaseClient";
import { getSection } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export async function AppShowcase({ locale }: { locale: Locale }) {
  const copy = await getSection("showcase", locale);
  return <AppShowcaseClient copy={copy} />;
}
