"use client";

import { Bike, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

const platforms = [
  {
    name: "efood",
    href: siteConfig.delivery.efoodUrl,
    className: "bg-[#E4002B] hover:bg-[#c90026]",
  },
  {
    name: "Wolt",
    href: siteConfig.delivery.woltUrl,
    className: "bg-[#009DE0] hover:bg-[#0088c2]",
  },
  {
    name: "BOX",
    href: siteConfig.delivery.boxUrl,
    className: "bg-[#FF6A00] hover:bg-[#e05a00]",
  },
] as const;

export default function PhoneOrderSection() {
  return (
    <section
      id="paraggelies"
      className="relative scroll-mt-20 bg-warm-black px-4 py-12 md:px-8 md:py-16"
      aria-labelledby="order-title"
    >
      <motion.div
        initial={false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mx-auto grid max-w-7xl overflow-hidden rounded-[12px] border border-gold/25 bg-surface md:grid-cols-2"
      >
        <div className="border-b border-gold/20 px-6 py-8 md:border-b-0 md:border-r md:px-10 md:py-10">
          <div className="mb-4 flex items-center gap-3">
            <Phone className="h-5 w-5 text-bright-yellow" aria-hidden />
            <h2
              id="order-title"
              className="font-display text-xl text-brand-white md:text-2xl"
            >
              Τηλεφωνικές Παραγγελίες
            </h2>
          </div>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            {siteConfig.phones.map((phone, i) => (
              <span key={phone.tel} className="contents">
                {i > 0 && (
                  <span
                    className="hidden text-brand-white/30 sm:inline"
                    aria-hidden
                  >
                    |
                  </span>
                )}
                <a
                  href={`tel:${phone.tel}`}
                  className="inline-flex min-h-12 items-center font-sans text-2xl font-bold tracking-wide text-brand-white transition hover:text-bright-yellow focus-ring rounded-sm md:text-3xl"
                >
                  {phone.display}
                </a>
              </span>
            ))}
          </div>
        </div>

        <div className="px-6 py-8 md:px-10 md:py-10">
          <div className="mb-5 flex items-center gap-3">
            <Bike className="h-5 w-5 text-bright-yellow" aria-hidden />
            <h3 className="font-display text-xl text-brand-white md:text-2xl">
              Παράγγειλε και Online
            </h3>
          </div>
          <div className="flex flex-col gap-3">
            {platforms.map((platform) => {
              const disabled = !platform.href;
              const className = `flex min-h-12 items-center justify-between rounded-md px-4 font-sans text-sm font-bold tracking-wide text-white transition focus-ring ${platform.className} ${
                disabled ? "cursor-not-allowed opacity-80" : ""
              }`;

              if (disabled) {
                return (
                  <span
                    key={platform.name}
                    className={className}
                    aria-disabled="true"
                    title="Το link θα προστεθεί όταν δοθεί η επίσημη διεύθυνση"
                  >
                    {platform.name}
                    <span aria-hidden>›</span>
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
                  {platform.name}
                  <span aria-hidden>›</span>
                </a>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
