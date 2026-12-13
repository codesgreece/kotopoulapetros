import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactFooter from "@/components/ContactFooter";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Η Ιστορία μας",
  description: siteConfig.history.subtitle,
  alternates: { canonical: "/istoria" },
};

export default function IstoriaPage() {
  const { history } = siteConfig;

  return (
    <>
      <section className="texture-parchment px-4 pb-20 pt-28 md:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="font-sans text-sm text-text-dark/65">
            <Link href="/" className="transition hover:text-deep-red focus-ring">
              Αρχική
            </Link>{" "}
            / Η Ιστορία μας
          </p>

          <p className="mt-6 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-deep-red">
            Από το {siteConfig.foundedYear}
          </p>
          <h1 className="mt-2 font-hand text-5xl text-deep-red md:text-6xl">
            {history.title}
          </h1>
          <div className="mt-3 h-0.5 w-16 bg-deep-red/70" />

          <div className="relative my-8 overflow-hidden border-[8px] border-[#e6d3b0] shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
            <Image
              src="/images/history-shop.jpg"
              alt="Το κατάστημα Ψητά Κοτόπουλα Πέτρος"
              width={1024}
              height={1024}
              className="h-auto w-full object-cover"
              priority
            />
          </div>

          <p className="font-display text-xl leading-snug text-text-dark md:text-2xl">
            {history.subtitle}
          </p>
          <div className="mt-8 space-y-5 font-sans text-base leading-relaxed text-text-dark md:text-lg">
            {history.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-sm border border-gold/30 bg-warm-black/5 shadow-sm">
            <Image
              src="/images/history-lemon-sauce.png"
              alt="Το μυστικό λεμονάτο και η Σως Πέτρος"
              width={819}
              height={409}
              className="h-auto w-full"
            />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <article className="rounded-sm border border-gold/35 bg-bright-yellow/90 px-5 py-6">
              <h2 className="font-display text-xl font-bold text-text-dark">
                {history.lemonato.title}
              </h2>
              <p className="mt-3 font-sans text-sm leading-relaxed text-text-dark md:text-base">
                {history.lemonato.text}
              </p>
            </article>
            <article className="rounded-sm border border-gold/35 bg-[#fff7e6] px-5 py-6">
              <div className="mb-4 overflow-hidden rounded-sm">
                <Image
                  src="/images/sauce-petros.jpg"
                  alt="Η Σως Πέτρος"
                  width={400}
                  height={280}
                  className="h-36 w-full object-cover"
                />
              </div>
              <h2 className="font-display text-xl font-bold text-text-dark">
                {history.sauce.title}
              </h2>
              <p className="mt-3 font-sans text-sm leading-relaxed text-text-dark md:text-base">
                {history.sauce.text}
              </p>
            </article>
          </div>

          <Link
            href="/#katalogos"
            className="mt-10 inline-flex rounded-full bg-deep-red px-6 py-3 font-sans text-sm font-semibold text-brand-white transition hover:bg-[#9a0f0f] focus-ring"
          >
            Δείτε τον κατάλογο
          </Link>
        </div>
      </section>
      <ContactFooter />
    </>
  );
}
