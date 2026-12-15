"use client";

import Image from "next/image";
import { Bike, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

const platforms = [
  {
    name: "efood",
    href: siteConfig.delivery.efoodUrl,
    logo: "/images/delivery/efood-wordmark.png",
    logoWidth: 120,
    logoHeight: 36,
    className: "bg-[#E4002B] hover:bg-[#c90026]",
  },
  {
    name: "Wolt",
    href: siteConfig.delivery.woltUrl,
    logo: "/images/delivery/wolt-wordmark.png",
    logoWidth: 100,
    logoHeight: 36,
    className: "bg-[#009DE0] hover:bg-[#0088c2]",
  },
  {
    name: "BOX",
    href: siteConfig.delivery.boxUrl,
    logo: "/images/delivery/box-mark.png",
    logoWidth: 44,
    logoHeight: 44,
    className: "bg-[#FF6A00] hover:bg-[#e05a00]",
  },
] as const;

export default function PhoneOrderSection() {
  return (
    <section
      id="paraggelies"
      className="relative scroll-mt-20 bg-warm-black px-4 py-10 md:px-8 md:py-14"
      aria-labelledby="order-title"
    >
      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mx-auto grid max-w-7xl items-center gap-8 rounded-[14px] border border-bright-yellow/20 bg-surface/80 px-5 py-8 md:grid-cols-2 md:gap-0 md:px-0 md:py-10"
      >
        <div className="md:border-r md:border-bright-yellow/20 md:px-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-bright-yellow/15 text-bright-yellow">
              <Phone className="h-4 w-4" aria-hidden />
            </span>
            <h2
              id="order-title"
              className="font-display text-xl text-brand-white md:text-2xl"
            >
              Τηλεφωνικές Παραγγελίες
            </h2>
          </div>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-3">
            {siteConfig.phones.map((phone, i) => (
              <span key={phone.tel} className="contents">
                {i > 0 && (
                  <span
                    className="hidden text-bright-yellow/40 sm:inline"
                    aria-hidden
                  >
                    |
                  </span>
                )}
                <a
                  href={`tel:${phone.tel}`}
                  className="inline-flex min-h-11 items-center font-sans text-[1.65rem] font-bold tracking-wide text-brand-white transition hover:text-bright-yellow focus-ring rounded-sm md:text-3xl"
                >
                  {phone.display}
                </a>
              </span>
            ))}
          </div>
        </div>

        <div className="md:px-10">
          <div className="mb-5 flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-bright-yellow/15 text-bright-yellow">
              <Bike className="h-4 w-4" aria-hidden />
            </span>
            <h3 className="font-display text-xl text-brand-white md:text-2xl">
              Παράγγειλε και Online
            </h3>
          </div>
          <div className="flex flex-col gap-3">
            {platforms.map((platform) => {
              const disabled = !platform.href;
              const className = `flex min-h-[3.35rem] items-center justify-between rounded-[8px] px-5 transition focus-ring ${platform.className} ${
                disabled
                  ? "cursor-not-allowed opacity-85"
                  : "hover:-translate-y-0.5"
              }`;

              const content = (
                <>
                  <Image
                    src={platform.logo}
                    alt={platform.name}
                    width={platform.logoWidth}
                    height={platform.logoHeight}
                    className="h-8 w-auto object-contain object-left md:h-9"
                  />
                  <span aria-hidden className="text-lg font-bold text-white">
                    ›
                  </span>
                </>
              );

              if (disabled) {
                return (
                  <span
                    key={platform.name}
                    className={className}
                    aria-disabled="true"
                    title="Το link θα προστεθεί όταν δοθεί η επίσημη διεύθυνση"
                  >
                    {content}
                  </span>
                );
              }

              return (
                <a
                  key={platform.name}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {content}
                </a>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
