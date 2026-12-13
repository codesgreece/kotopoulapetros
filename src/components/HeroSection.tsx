"use client";

import Image from "next/image";
import { ChevronDown, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-hidden bg-warm-black"
      aria-label="Αρχική"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero-chicken-grill.jpg"
          alt="Ψητό κοτόπουλο ανοιγμένο στη μέση πάνω σε σχάρα με κάρβουνα και φλόγες"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center] md:object-[78%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-warm-black via-warm-black/85 to-warm-black/25 md:via-warm-black/70 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-warm-black via-transparent to-warm-black/50" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-4 pb-28 pt-28 md:px-8">
        <div className="hero-copy max-w-xl md:max-w-2xl">
          <p className="section-eyebrow mb-4">Από το {siteConfig.foundedYear}</p>

          <h1 className="font-hand text-[3.25rem] font-bold leading-[0.92] text-brand-white sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            <span className="block">Ψητά Κοτόπουλα</span>
            <span className="mt-1 block tracking-[0.06em] text-bright-yellow">
              ΠΕΤΡΟΣ
            </span>
          </h1>

          <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-muted md:text-lg">
            {siteConfig.tagline}
          </p>

          <div className="relative mt-7 w-full max-w-xl">
            <Image
              src="/images/hero-lemon-sauce-banner.png"
              alt="Με το μυστικό λεμονάτο και τη μοναδική Σως Πέτρος!"
              width={1010}
              height={300}
              priority
              className="h-auto w-full"
            />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={`tel:${siteConfig.phones[0].tel}`}
              className="btn-primary focus-ring"
            >
              <Phone className="h-4 w-4" aria-hidden />
              Παραγγελία τηλεφωνικά
            </a>
            <a href="#katalogos" className="btn-ghost focus-ring">
              Δείτε τον κατάλογο
            </a>
          </div>
        </div>
      </div>

      <a
        href="#istoria"
        className="scroll-hint absolute bottom-7 left-1/2 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-brand-white/40 text-brand-white/80 transition hover:border-bright-yellow hover:text-bright-yellow focus-ring"
        aria-label="Μετάβαση στην ιστορία μας"
      >
        <ChevronDown className="h-4 w-4" />
      </a>
    </section>
  );
}
