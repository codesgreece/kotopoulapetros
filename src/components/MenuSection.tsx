"use client";

import { motion } from "framer-motion";
import MenuCard from "@/components/MenuCard";
import { menuCategories } from "@/lib/site-config";

export default function MenuSection() {
  return (
    <section
      id="katalogos"
      className="relative scroll-mt-20 texture-charcoal py-16 md:py-24"
      aria-labelledby="katalogos-title"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center md:mb-14"
        >
          <p className="section-eyebrow">Κατάλογος</p>
          <h2
            id="katalogos-title"
            className="mt-3 font-hand text-5xl text-brand-white md:text-6xl"
          >
            Ο Κατάλογός μας
          </h2>
          <div className="section-rule mx-auto mt-4" />
          <p className="mx-auto mt-4 max-w-lg font-sans text-sm text-muted">
            Επιλέξτε κατηγορία — οι τελικές τιμές θα οριστούν από την επιχείρηση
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
