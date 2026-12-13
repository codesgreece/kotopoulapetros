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
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="h-full"
    >
      <Link
        href={category.href}
        className="group gold-border relative flex h-full flex-col overflow-hidden focus-ring"
      >
        <div className="relative aspect-[3/2] w-full overflow-hidden bg-charcoal">
          <Image
            src={category.image}
            alt={category.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
            className="object-contain object-center transition duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/5" />
          <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 group-hover:shadow-[inset_0_0_40px_rgba(229,169,0,0.35)]" />
        </div>
        <div className="flex flex-1 items-center justify-center bg-warm-black px-3 py-3.5 text-center md:py-4">
          <h3 className="font-sans text-base font-semibold tracking-wide text-brand-white md:text-lg">
            {category.title}
          </h3>
        </div>
      </Link>
    </motion.article>
  );
}
