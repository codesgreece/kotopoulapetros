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
      <div className="flex flex-1 items-center justify-center px-6 py-11">
        <Image
          src={logoSrc}
          alt={`Λογότυπο ${name}`}
          width={220}
          height={64}
          className="h-12 w-auto object-contain md:h-14"
        />
      </div>
      <div
        className={`px-4 py-3.5 text-center text-sm font-semibold tracking-wide text-white transition ${buttonClass}`}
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
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={`overflow-hidden rounded-sm border border-black/10 shadow-[0_10px_28px_rgba(0,0,0,0.32)] transition duration-300 ${bgClass} ${
        isDisabled ? "" : "hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(0,0,0,0.4)]"
      }`}
    >
      {isDisabled ? (
        <div
          className="flex h-full min-h-[180px] cursor-not-allowed flex-col opacity-90"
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
