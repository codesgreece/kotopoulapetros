"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

export default function GallerySection() {
  return (
    <section
      id="fotografies"
      className="relative scroll-mt-20 texture-charcoal py-14 md:py-20"
      aria-labelledby="gallery-title"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="font-sans text-xs font-semibold tracking-[0.2em] text-bright-yellow">
            ΓΚΑΛΕΡΙ
          </p>
          <h2
            id="gallery-title"
            className="mt-3 font-display text-3xl text-brand-white md:text-4xl"
          >
            Φωτογραφίες
          </h2>
          <div className="mx-auto mt-4 h-0.5 w-16 bg-bright-yellow" />
        </motion.div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {siteConfig.gallery.map((photo, index) => (
            <motion.figure
              key={photo.src}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className={`relative overflow-hidden rounded-[10px] border border-gold/20 ${
                index === 2 ? "col-span-2 aspect-[2/1] md:col-span-1 md:aspect-square" : "aspect-square"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition duration-500 hover:scale-[1.04]"
              />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
