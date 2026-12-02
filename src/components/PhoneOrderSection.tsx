"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function PhoneOrderSection() {
  return (
    <section
      id="paraggelies"
      className="relative scroll-mt-20 bg-warm-black px-4 py-10 md:px-8 md:py-14"
      aria-labelledby="phone-order-title"
    >
      <div className="gold-border mx-auto max-w-7xl bg-charcoal/80 px-5 py-8 md:px-10 md:py-10">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="flex flex-col items-start gap-5 sm:flex-row sm:items-center"
          >
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-bright-yellow shadow-[0_0_30px_rgba(255,196,0,0.25)] md:h-24 md:w-24">
              <Phone className="h-9 w-9 text-text-dark md:h-10 md:w-10" aria-hidden />
            </div>
            <div>
              <p className="font-sans text-base text-brand-white md:text-lg">
                Οι παραγγελίες γίνονται
              </p>
              <h2
                id="phone-order-title"
                className="font-display text-4xl font-bold text-bright-yellow md:text-5xl"
              >
                τηλεφωνικά!
              </h2>
              <p className="mt-3 font-sans text-sm text-brand-white/80">
                Σας περιμένουμε να μας καλέσετε:
              </p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                {siteConfig.phones.map((phone, i) => (
                  <span key={phone.tel} className="contents">
                    {i > 0 && (
                      <span className="hidden text-brand-white/40 sm:inline" aria-hidden>
                        |
                      </span>
                    )}
                    <a
                      href={`tel:${phone.tel}`}
                      className="inline-flex min-h-11 items-center font-sans text-xl font-bold text-brand-white transition hover:text-bright-yellow focus-ring rounded-sm md:text-2xl"
                    >
                      {phone.display}
                    </a>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={false}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative text-center lg:text-right"
          >
            <p className="font-hand text-2xl leading-snug text-brand-white md:text-3xl">
              Ευκολία, γρήγορη εξυπηρέτηση
              <br />
              και η γνωστή μας ποιότητα!
            </p>
            <svg
              className="mx-auto mt-2 h-8 w-40 text-bright-yellow lg:ml-auto lg:mr-8"
              viewBox="0 0 160 32"
              fill="none"
              aria-hidden
            >
              <path
                d="M4 22C36 4 70 4 100 14C124 22 140 10 156 8"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <Image
              src="/images/rotary-phone.png"
              alt=""
              width={120}
              height={120}
              className="mx-auto mt-2 opacity-90 lg:ml-auto lg:mr-4"
              aria-hidden
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
