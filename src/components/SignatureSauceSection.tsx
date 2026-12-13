"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

export default function SignatureSauceSection() {
  const { lemonato, sauce } = siteConfig.history;

  return (
    <section
      id="sos-petros"
      className="relative scroll-mt-20 texture-surface py-16 md:py-24"
      aria-labelledby="signature-title"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center md:mb-12"
        >
          <p className="section-eyebrow">Υπογραφή γεύσης</p>
          <h2
            id="signature-title"
            className="mt-3 font-hand text-4xl text-brand-white md:text-5xl"
          >
            Λεμονάτο &amp; Σως Πέτρος
          </h2>
          <div className="section-rule mx-auto mt-4" />
        </motion.div>

        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-10 max-w-4xl overflow-hidden rounded-sm border border-gold/25 bg-warm-black/40 shadow-[0_12px_36px_rgba(0,0,0,0.3)]"
        >
          <Image
            src="/images/history-lemon-sauce.png"
            alt="Το μυστικό λεμονάτο και η Σως Πέτρος"
            width={819}
            height={409}
            className="h-auto w-full"
          />
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          <motion.article
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="surface-card overflow-hidden"
          >
            <div className="border-b border-bright-yellow/30 bg-bright-yellow/10 px-5 py-4 md:px-6">
              <h3 className="font-display text-xl text-bright-yellow md:text-2xl">
                {lemonato.title}
              </h3>
            </div>
            <div className="px-5 py-5 md:px-6 md:py-6">
              <p className="font-sans text-sm leading-relaxed text-muted md:text-base">
                {lemonato.text}
              </p>
            </div>
          </motion.article>

          <motion.article
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="surface-card overflow-hidden"
          >
            <div className="grid grid-cols-[auto_1fr] items-stretch">
              <div className="relative hidden w-28 overflow-hidden sm:block md:w-32">
                <Image
                  src="/images/sauce-petros.jpg"
                  alt="Η Σως Πέτρος σε ξύλινο μπολ"
                  fill
                  className="object-cover"
                  sizes="128px"
                />
              </div>
              <div>
                <div className="border-b border-deep-red/40 bg-deep-red/15 px-5 py-4 md:px-6">
                  <h3 className="font-display text-xl text-brand-white md:text-2xl">
                    {sauce.title}
                  </h3>
                </div>
                <div className="px-5 py-5 md:px-6 md:py-6">
                  <p className="font-sans text-sm leading-relaxed text-muted md:text-base">
                    {sauce.text}
                  </p>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
