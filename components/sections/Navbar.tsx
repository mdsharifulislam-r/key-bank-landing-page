import { NavbarClient } from "@/components/sections/NavbarClient";
import { getSection } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export async function Navbar({ locale }: { locale: Locale }) {
  const copy = await getSection("navigation", locale);
  return <NavbarClient locale={locale} copy={copy} />;
}
