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
        className="group flex h-full flex-col items-center text-center focus-ring rounded-[12px]"
      >
        <div className="gold-frame relative aspect-square w-full overflow-hidden rounded-[12px] bg-surface">
          <Image
            src={category.image}
            alt={category.alt}
            fill
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 22vw, 12vw"
            className="object-cover object-center transition duration-500 ease-out group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-warm-black/40 via-transparent to-transparent opacity-70" />
        </div>
        <div className="mt-3.5 text-bright-yellow transition group-hover:scale-105">
          <MenuCategoryIcon icon={category.icon} className="mx-auto h-7 w-7" />
        </div>
        <h3 className="mt-2 max-w-[9.5rem] font-sans text-[0.82rem] font-semibold leading-snug tracking-wide text-brand-white md:text-sm">
          {category.title}
        </h3>
      </Link>
    </motion.article>
  );
}
