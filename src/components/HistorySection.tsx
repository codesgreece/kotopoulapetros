"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SignatureSauceSection from "@/components/SignatureSauceSection";
import { siteConfig } from "@/lib/site-config";

export default function HistorySection() {
  const { history } = siteConfig;

  return (
    <section
      id="istoria"
      className="relative z-10 -mt-1 scroll-mt-20 texture-parchment torn-top torn-bottom py-16 md:py-24"
      aria-labelledby="istoria-title"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid items-start gap-10 md:grid-cols-3 md:gap-8">
          <motion.figure
            initial={false}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div className="rotate-[-2deg] overflow-hidden border-[10px] border-[#e8d4b0] shadow-[0_12px_30px_rgba(0,0,0,0.25)]">
              <Image
                src="/images/history-placeholder.jpg"
                alt="Εικονογραφημένη αναπαράσταση του ιστορικού καταστήματος — placeholder, όχι αυθεντική φωτογραφία"
                width={640}
                height={800}
                className="h-auto w-full object-cover sepia-[0.35]"
              />
            </div>
            <figcaption className="mt-3 text-center font-sans text-[11px] text-text-dark/55">
              Καλλιτεχνική αναπαράσταση (όχι αυθεντική φωτογραφία)
            </figcaption>
          </motion.figure>

          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65 }}
            className="text-center md:col-span-1"
          >
            <h2
              id="istoria-title"
              className="font-hand text-5xl text-deep-red md:text-6xl"
            >
              {history.title}
            </h2>
            <p className="mx-auto mt-4 max-w-md font-sans text-base font-semibold leading-relaxed text-text-dark md:text-lg">
              {history.subtitle}
            </p>
            <p className="mx-auto mt-4 max-w-md font-sans text-base leading-relaxed text-text-dark md:text-lg">
              {history.paragraphs[0]}
            </p>
            <Link
              href="/istoria"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#d9d3c8] px-6 py-3 font-sans text-sm font-semibold text-text-dark transition hover:bg-[#cfc7b8] focus-ring"
            >
              Μάθετε περισσότερα
              <span aria-hidden>›</span>
            </Link>
          </motion.div>

          <SignatureSauceSection />
        </div>
      </div>
    </section>
  );
}
