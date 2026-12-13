"use client";

import Image from "next/image";
import { Phone, UtensilsCrossed } from "lucide-react";
import LaurelBadge from "@/components/LaurelBadge";
import { siteConfig } from "@/lib/site-config";

export default function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-hidden bg-warm-black"
      aria-label="Αρχική"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero-chicken-grill.jpg"
          alt="Ψητό κοτόπουλο στη σχάρα με κάρβουνα"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] md:object-[75%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-warm-black via-warm-black/80 to-warm-black/15 md:via-warm-black/65 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-warm-black via-transparent to-warm-black/45" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl items-center px-4 pb-28 pt-28 md:px-8">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-semibold tracking-[0.22em] text-brand-white/85 md:text-sm">
              {hero.overline}
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[1.1] text-brand-white sm:text-5xl md:text-6xl lg:text-[3.6rem]">
              {hero.headlineBefore}
              <span className="font-hand text-bright-yellow not-italic md:text-[1.15em]">
                {hero.headlineYear}
              </span>
            </h1>
            <p className="mt-5 max-w-lg font-sans text-base leading-relaxed text-brand-white/85 md:text-lg">
              {hero.body}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`tel:${siteConfig.phones[0].tel}`}
                className="btn-primary focus-ring"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Παράγγειλε τώρα
              </a>
              <a href="#katalogos" className="btn-ghost focus-ring">
                <UtensilsCrossed className="h-4 w-4" aria-hidden />
                Δες το Μενού
              </a>
            </div>
          </div>

          <div className="hidden justify-end lg:flex">
            <LaurelBadge year={siteConfig.foundedYear} />
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2"
        aria-hidden
      >
        <span className="h-2 w-2 rounded-full bg-bright-yellow" />
        <span className="h-2 w-2 rounded-full bg-brand-white/35" />
        <span className="h-2 w-2 rounded-full bg-brand-white/35" />
      </div>
    </section>
  );
}
