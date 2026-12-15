"use client";

import Image from "next/image";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

export default function OccasionsSection() {
  return (
    <section
      id="peristaseis"
      className="relative scroll-mt-20 bg-[#14110f] py-12 md:py-16"
      aria-labelledby="occasions-title"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center md:mb-11"
        >
          <div className="mb-3 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-bright-yellow/70" />
            <p className="font-sans text-[0.7rem] font-semibold tracking-[0.22em] text-bright-yellow">
              ΓΙΑ ΚΑΘΕ ΣΤΙΓΜΗ
            </p>
            <span className="h-px w-12 bg-bright-yellow/70" />
          </div>
          <h2
            id="occasions-title"
            className="font-display text-3xl text-brand-white md:text-4xl"
          >
            Για κάθε περίσταση
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-muted md:text-base">
            Από το οικογενειακό τραπέζι μέχρι την παρέα και το γραφείο — η ίδια
            ποιότητα Πέτρος, όποτε τη χρειάζεστε.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {siteConfig.occasions.map((occasion, index) => (
            <motion.article
              key={occasion.id}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group overflow-hidden rounded-[12px] border border-bright-yellow/25 bg-surface shadow-[0_12px_32px_rgba(0,0,0,0.28)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={occasion.image}
                  alt={occasion.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-black/75 via-warm-black/15 to-transparent" />
              </div>
              <div className="px-4 py-5 md:px-5">
                <h3 className="font-display text-xl text-bright-yellow">
                  {occasion.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-muted">
                  {occasion.text}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={`tel:${siteConfig.phones[0].tel}`}
            className="btn-primary focus-ring"
          >
            <Phone className="h-4 w-4" aria-hidden />
            Παράγγειλε τώρα
          </a>
        </div>
      </div>
    </section>
  );
}
