"use client";

import Link from "next/link";
import { ArrowRight, UtensilsCrossed } from "lucide-react";
import { motion } from "framer-motion";
import MenuCard from "@/components/MenuCard";
import { menuCategories } from "@/lib/site-config";

export default function MenuSection() {
  return (
    <section
      id="katalogos"
      className="relative scroll-mt-20 bg-warm-black py-14 md:py-20"
      aria-labelledby="katalogos-title"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center md:mb-12"
        >
          <div className="mb-4 flex items-center justify-center gap-4">
            <span className="hidden h-px w-16 bg-bright-yellow/70 sm:block" />
            <UtensilsCrossed
              className="h-6 w-6 text-bright-yellow"
              aria-hidden
            />
            <span className="hidden h-px w-16 bg-bright-yellow/70 sm:block" />
          </div>
          <h2
            id="katalogos-title"
            className="font-display text-3xl text-brand-white md:text-4xl"
          >
            Ο Κατάλογός μας
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:grid-cols-7 xl:gap-4">
          {menuCategories.map((category, index) => (
            <MenuCard key={category.id} category={category} index={index} />
          ))}
        </div>

        <div className="mt-10 flex justify-center md:mt-12">
          <Link href="/katalogos/kotopoula" className="btn-primary focus-ring">
            Δες όλο τον Κατάλογο
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
