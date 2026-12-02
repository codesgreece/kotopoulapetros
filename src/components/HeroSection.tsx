"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-hidden texture-charcoal"
      aria-label="Αρχική"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero-chicken-grill.jpg"
          alt="Ψητό κοτόπουλο ανοιγμένο στη μέση πάνω σε σχάρα με κάρβουνα και φλόγες"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] md:object-[80%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-warm-black via-warm-black/88 to-warm-black/20 md:via-warm-black/75 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-warm-black/90 via-transparent to-warm-black/45" />
        <div
          className="smoke-layer pointer-events-none absolute inset-x-[18%] top-[6%] h-44 rounded-full bg-brand-white/5 blur-3xl"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-4 pb-24 pt-28 md:px-8">
        <div className="hero-copy max-w-xl">
          <h1 className="font-hand text-5xl font-bold leading-[0.95] text-brand-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            <span className="block">Ψητά Κοτόπουλα</span>
            <span className="mt-1 block tracking-[0.04em]">ΠΕΤΡΟΣ</span>
          </h1>

          <p className="mt-6 max-w-md font-sans text-base text-brand-white/90 md:text-lg">
            {siteConfig.tagline}
          </p>

          <div className="relative mt-8 max-w-md">
            <div className="brush-yellow px-6 py-4 md:px-8 md:py-5">
              <p className="text-center font-sans text-sm font-bold leading-snug text-text-dark sm:text-base md:text-lg">
                Με το μυστικό λεμονάτο
                <br className="hidden sm:block" /> και τη μοναδική Σως Πέτρος!
              </p>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#istoria"
        className="scroll-hint absolute bottom-8 left-1/2 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-brand-white/70 text-brand-white transition hover:border-bright-yellow hover:text-bright-yellow focus-ring"
        aria-label="Μετάβαση στην ιστορία μας"
      >
        <ChevronDown className="h-5 w-5" />
      </a>
    </section>
  );
}
