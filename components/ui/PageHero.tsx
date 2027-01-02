import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

/** Navy header band for inner pages (legal, support, account deletion, admin-made pages). */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
  variant = "glow",
  logoSrc,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
  /** "glow": navy with a faint dot pattern. "solid": plain navy with the logo on the end side. */
  variant?: "glow" | "solid";
  logoSrc?: string;
}) {
  const solid = variant === "solid";
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {solid ? null : (
        <>
          <div
            aria-hidden="true"
            className="dot-grid absolute -end-24 -top-24 -z-10 h-80 w-80 rounded-full opacity-40 [mask-image:radial-gradient(closest-side,black,transparent)]"
          />
        </>
      )}
      <Container
        className={cn(
          "py-16 sm:py-20",
          solid && "flex items-center justify-between gap-10",
        )}
      >
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary-300">
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
        {solid ? (
          <Image
            src={logoSrc || "/images/logo.png"}
            alt=""
            width={240}
            height={240}
            priority
            sizes="(min-width: 1024px) 208px, 160px"
            className="hidden h-40 w-40 shrink-0 object-contain sm:block lg:h-52 lg:w-52"
          />
        ) : null}
      </Container>
    </section>
  );
}
