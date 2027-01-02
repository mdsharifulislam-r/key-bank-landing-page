import { BrandIconTile } from "@/components/ui/BrandIcon";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSection } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export async function Integrations({ locale }: { locale: Locale }) {
  const copy = await getSection("integrations", locale);

  return (
    <section aria-labelledby="integrations-heading" className="bg-mist py-20 sm:py-24">
      <Container>
        <SectionHeading
          id="integrations-heading"
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />
        <ul className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-3">
          {copy.items.map((item, index) => {
            return (
              <li key={`${item.id}-${index}`}>
                <div className="flex min-w-28 items-center justify-center gap-3 rounded-2xl border border-white bg-white py-3 ps-3 pe-5 shadow-card">
                  <BrandIconTile name={item.id} size="sm" />
                  <span className="text-sm font-semibold text-navy">{item.label}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
