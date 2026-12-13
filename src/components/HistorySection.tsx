"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

export default function HistorySection() {
  const { history } = siteConfig;

  return (
    <section
      id="istoria"
      className="relative z-20 -mt-20 scroll-mt-24 px-3 pb-4 md:-mt-28 md:px-8 md:pb-6"
      aria-labelledby="istoria-title"
    >
      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5 }}
        className="texture-parchment mx-auto max-w-7xl overflow-hidden rounded-[14px] px-4 py-7 shadow-[0_24px_70px_rgba(0,0,0,0.45)] md:px-10 md:py-11"
      >
        <div className="grid items-stretch gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:gap-9">
          <div className="grid gap-6 md:grid-cols-[200px_1fr] md:items-center lg:grid-cols-[220px_1fr]">
            <figure className="mx-auto w-full max-w-[220px] md:mx-0">
              <div className="relative rotate-[-2.5deg]">
                <div className="overflow-hidden rounded-[4px] border-[10px] border-[#f4e8d0] bg-[#f4e8d0] shadow-[0_14px_32px_rgba(0,0,0,0.22)]">
                  <Image
                    src="/images/history-shop-vintage.jpg"
                    alt="Το κατάστημα Ψητά Κοτόπουλα Πέτρος"
                    width={640}
                    height={640}
                    className="aspect-square h-auto w-full object-cover"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-[4px] shadow-[inset_0_0_40px_rgba(80,50,20,0.18)]" />
              </div>
            </figure>

            <div className="text-center md:text-left">
              <p
                id="istoria-title"
                className="font-sans text-sm font-semibold tracking-wide text-deep-red"
              >
                {history.title}
              </p>
              <h2 className="mt-2 font-display text-[2rem] leading-tight text-text-dark md:text-[2.4rem]">
                {history.headline}{" "}
                <span className="font-hand text-[1.25em] text-bright-yellow not-italic">
                  {siteConfig.foundedYear}
                </span>
              </h2>
              <p className="mt-4 font-sans text-sm leading-relaxed text-text-dark/88 md:text-[0.95rem]">
                {history.teaser}
              </p>
              <Link
                href="/istoria"
                className="btn-red mt-6 focus-ring md:inline-flex"
              >
                Διάβασε την ιστορία μας
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>

          <div id="sos-petros" className="flex flex-col justify-center gap-4 scroll-mt-28">
            <article className="overflow-hidden rounded-[12px] border border-bright-yellow/35 bg-[#14110f] shadow-[0_12px_30px_rgba(0,0,0,0.28)]">
              <div className="grid grid-cols-[108px_1fr] sm:grid-cols-[124px_1fr]">
                <div className="relative min-h-[118px]">
                  <Image
                    src="/images/card-lemonato.jpg"
                    alt="Το μυστικό λεμονάτο"
                    fill
                    className="object-cover"
                    sizes="124px"
                  />
                </div>
                <div className="flex flex-col justify-center px-4 py-4 sm:px-5">
                  <h3 className="font-display text-[1.05rem] text-bright-yellow sm:text-xl">
                    {history.lemonato.title}
                  </h3>
                  <p className="mt-2 font-sans text-[0.78rem] leading-relaxed text-muted sm:text-sm">
                    {history.lemonato.text}
                  </p>
                </div>
              </div>
            </article>

            <article className="overflow-hidden rounded-[12px] border border-bright-yellow/35 bg-[#14110f] shadow-[0_12px_30px_rgba(0,0,0,0.28)]">
              <div className="grid grid-cols-[108px_1fr] sm:grid-cols-[124px_1fr]">
                <div className="relative min-h-[118px]">
                  <Image
                    src="/images/card-sauce.jpg"
                    alt="Η Σως Πέτρος"
                    fill
                    className="object-cover"
                    sizes="124px"
                  />
                </div>
                <div className="flex flex-col justify-center px-4 py-4 sm:px-5">
                  <h3 className="font-display text-[1.05rem] text-bright-yellow sm:text-xl">
                    {history.sauce.title}
                  </h3>
                  <p className="mt-2 font-sans text-[0.78rem] leading-relaxed text-muted sm:text-sm">
                    {history.sauce.text}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
