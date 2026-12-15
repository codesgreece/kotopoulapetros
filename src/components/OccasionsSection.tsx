"use client";

import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import OccasionIcon from "@/components/OccasionIcon";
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
              className="group flex h-full flex-col rounded-[12px] border border-bright-yellow/25 bg-surface px-5 py-7 text-center shadow-[0_12px_32px_rgba(0,0,0,0.28)] transition duration-300 hover:-translate-y-1 hover:border-bright-yellow/45"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-bright-yellow/40 bg-bright-yellow/10 text-bright-yellow transition group-hover:bg-bright-yellow/15">
                <OccasionIcon name={occasion.icon} className="h-9 w-9" />
              </div>
              <h3 className="font-display text-xl text-bright-yellow">
                {occasion.title}
              </h3>
              <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-muted">
                {occasion.text}
              </p>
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
