"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

export default function SignatureSauceSection() {
  return (
    <motion.aside
      id="sos-petros"
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6 }}
      className="relative mx-auto w-full max-w-xs scroll-mt-28"
    >
      <div className="brush-yellow px-5 pb-6 pt-5 text-center">
        <div className="mx-auto mb-3 overflow-hidden">
          <Image
            src="/images/sauce-petros.jpg"
            alt="Η Σως Πέτρος σε ξύλινο μπολ"
            width={220}
            height={220}
            className="mx-auto h-36 w-36 rounded-full object-cover shadow-md"
          />
        </div>
        <h3 className="font-display text-xl font-bold text-text-dark md:text-2xl">
          {siteConfig.history.sauce.title}
        </h3>
        <p className="mt-2 font-sans text-sm italic text-text-dark/85">
          {siteConfig.history.sauce.text}
        </p>
      </div>
    </motion.aside>
  );
}
