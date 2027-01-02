import { BrandIconTile } from "@/components/ui/BrandIcon";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSection } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export async function Features({ locale }: { locale: Locale }) {
  const copy = await getSection("features", locale);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="scroll-mt-28 bg-mist py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          id="features-heading"
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.items.map((item, index) => {
            return (
              <li key={`${item.title}-${index}`} className="h-full">
                <Reveal
                  delay={index * 0.05}
                  className="hover-lift h-full rounded-3xl border border-white bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(15,16,51,0.45)]"
                >
                  <BrandIconTile name={item.icon} />
                  <h3 className="mt-5 font-heading text-lg font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-navy/70">{item.description}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
