"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

export default function HistorySection() {
  const { history } = siteConfig;

  return (
    <section
      id="istoria"
      className="relative z-10 -mt-1 scroll-mt-20 texture-parchment torn-top torn-bottom py-16 md:py-24"
      aria-labelledby="istoria-title"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-14 md:px-8">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="order-2 md:order-1"
        >
          <figure className="relative mx-auto w-full max-w-md md:sticky md:top-28 md:mx-0">
            <div className="absolute -left-3 -top-3 font-display text-7xl leading-none text-deep-red/15 md:text-8xl">
              {siteConfig.foundedYear}
            </div>
            <div className="relative rotate-[-1.5deg] overflow-hidden border-[8px] border-[#e6d3b0] shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
              <Image
                src="/images/history-shop.jpg"
                alt="Το κατάστημα Ψητά Κοτόπουλα Πέτρος"
                width={1024}
                height={1024}
                className="h-auto w-full object-cover"
              />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(80,50,20,0.18))]" />
            </div>
            <figcaption className="mt-4 text-center font-sans text-xs tracking-wide text-text-dark/55 md:text-left">
              Οικογενειακή παράδοση από το {siteConfig.foundedYear}
            </figcaption>
          </figure>
        </motion.div>

        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="order-1 text-left md:order-2"
        >
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-deep-red">
            Από το {siteConfig.foundedYear}
          </p>
          <h2
            id="istoria-title"
            className="mt-2 font-hand text-5xl text-deep-red md:text-6xl"
          >
            {history.title}
          </h2>
          <div className="mt-3 h-0.5 w-16 bg-deep-red/70" />
          <p className="mt-5 font-display text-xl leading-snug text-text-dark md:text-2xl">
            {history.subtitle}
          </p>
          <div className="mt-6 space-y-4 font-sans text-[0.98rem] leading-relaxed text-text-dark/90 md:text-base">
            {history.paragraphs.slice(0, 4).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <Link
            href="/istoria"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-text-dark/20 bg-text-dark/5 px-6 py-3 font-sans text-sm font-semibold text-text-dark transition hover:border-deep-red/40 hover:bg-deep-red hover:text-brand-white focus-ring"
          >
            Μάθετε περισσότερα
            <span aria-hidden>›</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
