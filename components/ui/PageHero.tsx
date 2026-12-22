import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

/** Navy header band for inner pages (legal, support, account deletion). */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="dot-grid absolute -end-24 -top-24 -z-10 h-80 w-80 rounded-full opacity-40 [mask-image:radial-gradient(closest-side,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -start-32 -z-10 h-96 w-96 rounded-full bg-primary-500/15 blur-3xl"
      />
      <Container className="py-16 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-300">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </section>
  );
}
