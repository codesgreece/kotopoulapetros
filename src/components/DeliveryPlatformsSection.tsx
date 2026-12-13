"use client";

import { motion } from "framer-motion";
import DeliveryCard from "@/components/DeliveryCard";
import { siteConfig } from "@/lib/site-config";

const platforms = [
  {
    name: "efood",
    logoSrc: "/images/delivery/efood.svg",
    href: siteConfig.delivery.efoodUrl,
    cta: "Παραγγείλτε μέσω efood",
    bgClass: "bg-white",
    buttonClass: "bg-[#E4002B] group-hover:bg-[#c90026]",
  },
  {
    name: "Wolt",
    logoSrc: "/images/delivery/wolt.svg",
    href: siteConfig.delivery.woltUrl,
    cta: "Παραγγείλτε μέσω Wolt",
    bgClass: "bg-[#009DE0]",
    buttonClass: "bg-[#0077B3]",
  },
  {
    name: "BOX",
    logoSrc: "/images/delivery/box.svg",
    href: siteConfig.delivery.boxUrl,
    cta: "Παραγγείλτε μέσω BOX",
    bgClass: "bg-[#FF6A00]",
    buttonClass: "bg-[#E05A00]",
  },
] as const;

export default function DeliveryPlatformsSection() {
  return (
    <section
      className="relative bg-warm-black pb-16 pt-4 md:pb-20 md:pt-6"
      aria-labelledby="delivery-title"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto mb-10 max-w-3xl md:mb-12"
        >
          <div className="brush-cream px-6 py-5 text-center md:px-12 md:py-6">
            <h2
              id="delivery-title"
              className="font-hand text-2xl leading-snug text-deep-red md:text-3xl lg:text-[2.15rem]"
            >
              Βρείτε μας και στις αγαπημένες σας πλατφόρμες delivery
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {platforms.map((platform, index) => (
            <DeliveryCard key={platform.name} {...platform} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
