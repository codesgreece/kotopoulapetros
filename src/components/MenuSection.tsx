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
      className="relative scroll-mt-20 bg-warm-black py-12 md:py-16"
      aria-labelledby="katalogos-title"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-9 text-center md:mb-11"
        >
          <div className="mb-3 flex items-center justify-center gap-3 md:gap-5">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-bright-yellow sm:w-20 md:w-28" />
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-bright-yellow/50 text-bright-yellow">
              <UtensilsCrossed className="h-5 w-5" aria-hidden />
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-bright-yellow sm:w-20 md:w-28" />
          </div>
          <h2
            id="katalogos-title"
            className="font-display text-[1.85rem] text-brand-white md:text-4xl"
          >
            Ο Κατάλογός μας
          </h2>
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:gap-x-5 lg:grid-cols-4 xl:max-w-none xl:grid-cols-7 xl:gap-x-4">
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
