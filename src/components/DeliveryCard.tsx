"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type Props = {
  name: string;
  logoSrc: string;
  href: string;
  cta: string;
  bgClass: string;
  buttonClass: string;
  index?: number;
};

export default function DeliveryCard({
  name,
  logoSrc,
  href,
  cta,
  bgClass,
  buttonClass,
  index = 0,
}: Props) {
  const isDisabled = !href;

  const content = (
    <>
      <div className="flex flex-1 items-center justify-center px-6 py-10">
        <Image
          src={logoSrc}
          alt={`Λογότυπο ${name}`}
          width={220}
          height={64}
          className="h-14 w-auto object-contain"
        />
      </div>
      <div
        className={`px-4 py-3 text-center text-sm font-semibold text-white ${buttonClass}`}
      >
        {cta} <span aria-hidden>›</span>
      </div>
    </>
  );

  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={isDisabled ? undefined : { y: -4 }}
      className={`overflow-hidden rounded-sm border border-black/10 shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition ${bgClass}`}
    >
      {isDisabled ? (
        <div
          className="flex h-full min-h-[190px] cursor-not-allowed flex-col"
          title="Το link θα προστεθεί όταν δοθεί η επίσημη διεύθυνση καταστήματος"
          aria-disabled="true"
        >
          {content}
        </div>
      ) : (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-full min-h-[180px] flex-col focus-ring"
        >
          {content}
        </a>
      )}
    </motion.div>
  );
}
