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
      className="relative z-20 -mt-16 scroll-mt-24 px-4 pb-6 md:-mt-24 md:px-8 md:pb-8"
      aria-labelledby="istoria-title"
    >
      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="texture-parchment mx-auto max-w-7xl overflow-hidden rounded-[12px] px-5 py-8 shadow-[0_20px_60px_rgba(0,0,0,0.4)] md:px-10 md:py-12"
      >
        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <div className="grid gap-6 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:items-start">
            <figure className="mx-auto w-full max-w-[220px] sm:mx-0">
              <div className="overflow-hidden rounded-[10px] border-[8px] border-[#efe2c8] bg-[#efe2c8] shadow-[0_10px_28px_rgba(0,0,0,0.18)] rotate-[-2deg]">
                <Image
                  src="/images/history-shop.jpg"
                  alt="Το κατάστημα Ψητά Κοτόπουλα Πέτρος"
                  width={640}
                  height={800}
                  className="aspect-[4/5] h-auto w-full object-cover grayscale-[0.35] contrast-[1.05]"
                />
              </div>
            </figure>

            <div>
              <p
                id="istoria-title"
                className="font-sans text-sm font-semibold text-deep-red"
              >
                {history.title}
              </p>
              <h2 className="mt-2 font-display text-3xl text-text-dark md:text-4xl">
                {history.headline}{" "}
                <span className="font-hand text-bright-yellow not-italic md:text-[1.2em]">
                  {siteConfig.foundedYear}
                </span>
              </h2>
              <p className="mt-4 font-sans text-sm leading-relaxed text-text-dark/85 md:text-[0.95rem]">
                {history.teaser}
              </p>
              <Link href="/istoria" className="btn-red mt-6 focus-ring">
                Διάβασε την ιστορία μας
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>

          <div id="sos-petros" className="flex flex-col gap-4 scroll-mt-28">
            <article className="overflow-hidden rounded-[10px] border border-gold/25 bg-warm-black shadow-[0_10px_28px_rgba(0,0,0,0.22)]">
              <div className="grid grid-cols-[96px_1fr] sm:grid-cols-[112px_1fr]">
                <div className="relative min-h-[110px]">
                  <Image
                    src="/images/history-lemon-sauce.png"
                    alt="Το μυστικό λεμονάτο"
                    fill
                    className="object-cover object-left"
                    sizes="112px"
                  />
                </div>
                <div className="px-4 py-4 sm:px-5">
                  <h3 className="font-display text-lg text-bright-yellow md:text-xl">
                    {history.lemonato.title}
                  </h3>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-muted md:text-sm">
                    {history.lemonato.text}
                  </p>
                </div>
              </div>
            </article>

            <article className="overflow-hidden rounded-[10px] border border-gold/25 bg-warm-black shadow-[0_10px_28px_rgba(0,0,0,0.22)]">
              <div className="grid grid-cols-[96px_1fr] sm:grid-cols-[112px_1fr]">
                <div className="relative min-h-[110px]">
                  <Image
                    src="/images/sauce-petros.jpg"
                    alt="Η Σως Πέτρος"
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>
                <div className="px-4 py-4 sm:px-5">
                  <h3 className="font-display text-lg text-bright-yellow md:text-xl">
                    {history.sauce.title}
                  </h3>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-muted md:text-sm">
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
