import { TestimonialsClient } from "@/components/sections/TestimonialsClient";
import { getSection } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export async function Testimonials({ locale }: { locale: Locale }) {
  const copy = await getSection("testimonials", locale);
  return <TestimonialsClient copy={copy} />;
}
