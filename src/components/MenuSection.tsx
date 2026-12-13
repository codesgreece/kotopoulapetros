"use client";

import { motion } from "framer-motion";
import MenuCard from "@/components/MenuCard";
import { menuCategories } from "@/lib/site-config";

export default function MenuSection() {
  return (
    <section
      id="katalogos"
      className="relative scroll-mt-20 texture-charcoal py-20 md:py-28"
      aria-labelledby="katalogos-title"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <h2
            id="katalogos-title"
            className="font-hand text-5xl text-brand-white md:text-6xl"
          >
            Ο Κατάλογός μας
          </h2>
          <div className="mx-auto mt-3 h-1 w-28 rounded-full bg-bright-yellow" />
          <p className="mt-4 font-sans text-xs tracking-wide text-brand-white/45">
            Προσωρινά δείγματα παρουσίασης — οι τελικές τιμές θα οριστούν από την επιχείρηση
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-4">
          {menuCategories.map((category, index) => (
            <MenuCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
