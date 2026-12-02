"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { MenuCategory } from "@/lib/site-config";

type Props = {
  category: MenuCategory;
  index?: number;
};

export default function MenuCard({ category, index = 0 }: Props) {
  return (
    <motion.article
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link
        href={category.href}
        className="group gold-border relative block overflow-hidden focus-ring"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
          <Image
            src={category.image}
            alt={category.alt}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
          <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 group-hover:shadow-[inset_0_0_40px_rgba(229,169,0,0.35)]" />
        </div>
        <div className="bg-warm-black px-3 py-3 text-center">
          <h3 className="font-sans text-sm font-semibold tracking-wide text-brand-white md:text-base">
            {category.title}
          </h3>
        </div>
      </Link>
    </motion.article>
  );
}
