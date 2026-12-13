"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import MenuCategoryIcon from "@/components/MenuCategoryIcon";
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
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="h-full"
    >
      <Link
        href={category.href}
        className="group flex h-full flex-col items-center text-center focus-ring rounded-[10px]"
      >
        <div className="relative aspect-square w-full overflow-hidden rounded-[12px] border border-gold/30 bg-surface shadow-[0_10px_28px_rgba(0,0,0,0.28)]">
          <Image
            src={category.image}
            alt={category.alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 14vw"
            className="object-cover object-center transition duration-500 ease-out group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-warm-black/35 to-transparent opacity-60" />
        </div>
        <div className="mt-4 text-bright-yellow">
          <MenuCategoryIcon icon={category.icon} className="mx-auto h-7 w-7" />
        </div>
        <h3 className="mt-2 font-sans text-sm font-semibold tracking-wide text-brand-white md:text-[0.95rem]">
          {category.title}
        </h3>
      </Link>
    </motion.article>
  );
}
