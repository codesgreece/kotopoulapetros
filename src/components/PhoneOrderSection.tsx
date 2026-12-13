"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function PhoneOrderSection() {
  return (
    <section
      id="paraggelies"
      className="relative scroll-mt-20 bg-warm-black px-4 py-14 md:px-8 md:py-20"
      aria-labelledby="phone-order-title"
    >
      <div className="mx-auto max-w-7xl overflow-hidden rounded-sm border border-gold/30 bg-surface px-5 py-10 shadow-[0_16px_48px_rgba(0,0,0,0.35)] md:px-12 md:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-bright-yellow md:h-16 md:w-16">
              <Phone className="h-6 w-6 text-text-dark md:h-7 md:w-7" aria-hidden />
            </div>
            <p className="font-sans text-base text-muted md:text-lg">
              Οι παραγγελίες γίνονται
            </p>
            <h2
              id="phone-order-title"
              className="mt-1 font-display text-4xl text-bright-yellow md:text-5xl lg:text-6xl"
            >
              τηλεφωνικά!
            </h2>
            <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-muted md:text-base">
              Σας περιμένουμε να μας καλέσετε για γρήγορη εξυπηρέτηση και την
              γνωστή μας ποιότητα.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {siteConfig.phones.map((phone) => (
                <a
                  key={phone.tel}
                  href={`tel:${phone.tel}`}
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-sm border border-bright-yellow/40 bg-bright-yellow px-6 py-3 font-sans text-xl font-bold tracking-wide text-text-dark transition hover:bg-[#ffd24a] focus-ring md:text-2xl"
                >
                  <Phone className="h-5 w-5 shrink-0" aria-hidden />
                  {phone.display}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="relative text-center lg:text-right"
          >
            <p className="font-hand text-3xl leading-snug text-brand-white md:text-4xl">
              Ευκολία, γρήγορη εξυπηρέτηση
              <br />
              και η γνωστή μας ποιότητα!
            </p>
            <div className="mx-auto mt-3 h-0.5 w-28 bg-bright-yellow lg:ml-auto lg:mr-6" />
            <Image
              src="/images/rotary-phone.png"
              alt=""
              width={140}
              height={140}
              className="mx-auto mt-6 opacity-90 lg:ml-auto lg:mr-2"
              aria-hidden
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
