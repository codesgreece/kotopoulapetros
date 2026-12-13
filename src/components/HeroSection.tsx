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
          className="scale-[1.02] object-cover object-[70%_42%] md:object-[78%_40%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(16,13,11,0.92)_0%,rgba(16,13,11,0.72)_42%,rgba(16,13,11,0.28)_68%,rgba(16,13,11,0.12)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-warm-black via-transparent to-warm-black/55" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-warm-black to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl items-center px-4 pb-32 pt-28 md:px-8">
        <div className="grid w-full items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="max-w-2xl">
            <p className="font-sans text-[0.7rem] font-semibold tracking-[0.28em] text-brand-white/90 md:text-xs">
              {hero.overline}
            </p>
            <h1 className="mt-5 font-display text-[2.55rem] leading-[1.08] text-brand-white sm:text-5xl md:text-6xl lg:text-[3.75rem]">
              <span className="block">Αυθεντική γεύση</span>
              <span className="mt-1 block">
                από το{" "}
                <span className="font-hand text-[1.18em] text-bright-yellow not-italic">
                  {hero.headlineYear}
                </span>
              </span>
            </h1>
            <p className="mt-6 max-w-md font-sans text-[0.98rem] leading-relaxed text-brand-white/88 md:text-lg">
              {hero.body}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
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

          <div className="flex justify-center lg:justify-end lg:pr-6">
            <div className="hidden sm:block">
              <LaurelBadge year={siteConfig.foundedYear} />
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5"
        aria-hidden
      >
        <span className="h-2 w-2 rounded-full bg-bright-yellow shadow-[0_0_10px_rgba(255,196,0,0.55)]" />
        <span className="h-2 w-2 rounded-full bg-brand-white/30" />
        <span className="h-2 w-2 rounded-full bg-brand-white/30" />
      </div>
    </section>
  );
}
