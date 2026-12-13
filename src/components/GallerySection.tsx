"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

export default function GallerySection() {
  return (
    <section
      id="fotografies"
      className="relative scroll-mt-20 bg-[#14110f] py-12 md:py-16"
      aria-labelledby="gallery-title"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 text-center md:mb-10"
        >
          <div className="mb-3 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-bright-yellow/70" />
            <p className="font-sans text-[0.7rem] font-semibold tracking-[0.22em] text-bright-yellow">
              ΦΩΤΟΓΡΑΦΙΕΣ
            </p>
            <span className="h-px w-12 bg-bright-yellow/70" />
          </div>
          <h2
            id="gallery-title"
            className="font-display text-3xl text-brand-white md:text-4xl"
          >
            Από τη σχάρα στο τραπέζι
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {siteConfig.gallery.map((photo, index) => (
            <motion.figure
              key={photo.src}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className={`gold-frame relative overflow-hidden rounded-[12px] ${
                index === 2
                  ? "col-span-2 aspect-[2/1] md:col-span-1 md:aspect-square"
                  : "aspect-square"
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
