import { MapPin, Navigation } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getLockerLocations } from "@/lib/api";
import { getSection } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

/** Active lockers from the API. Hidden when there are none. */
export async function Locations({ locale }: { locale: Locale }) {
  const [copy, lockers] = await Promise.all([getSection("locations", locale), getLockerLocations()]);
  if (lockers.length === 0) return null;

  return (
    <section id="locations" aria-labelledby="locations-heading" className="scroll-mt-28 bg-mist py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="locations-heading"
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lockers.map((locker, index) => {
            const query =
              locker.lat !== null && locker.lng !== null
                ? `${locker.lat},${locker.lng}`
                : locker.address || locker.name;
            return (
              <li key={locker.id}>
              <Reveal delay={Math.min(index, 5) * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-white bg-white p-6 shadow-card">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cream text-brown">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-navy">{locker.name}</h3>
                  {locker.address ? (
                    <p className="mt-1 text-sm leading-6 text-navy/70">{locker.address}</p>
                  ) : null}
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brown hover:text-primary-700"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    {copy.directions}
                  </a>
                </div>
              </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
