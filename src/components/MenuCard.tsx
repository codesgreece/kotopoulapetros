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
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      className="h-full"
    >
      <Link
        href={category.href}
        className="group surface-card relative flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-gold/50 focus-ring"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-warm-black">
          <Image
            src={category.image}
            alt={category.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
            className="object-cover object-center transition duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-warm-black/80 via-warm-black/10 to-transparent" />
          <span className="absolute right-3 top-3 rounded-sm bg-bright-yellow px-2.5 py-1 font-sans text-[0.7rem] font-bold tracking-wide text-text-dark shadow-sm">
            Δείτε
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-1.5 bg-surface px-4 py-4 md:px-5 md:py-5">
          <h3 className="font-display text-xl text-brand-white md:text-[1.35rem]">
            {category.title}
          </h3>
          <p className="font-sans text-sm leading-snug text-muted">
            {category.blurb}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
