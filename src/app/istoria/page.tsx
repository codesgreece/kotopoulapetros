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

          <p className="mt-6 font-sans text-sm font-semibold text-deep-red">
            {history.title}
          </p>
          <h1 className="mt-2 font-display text-4xl text-text-dark md:text-5xl">
            {history.headline}{" "}
            <span className="font-hand text-bright-yellow not-italic">
              {siteConfig.foundedYear}
            </span>
          </h1>

          <div className="relative my-8 overflow-hidden rounded-[10px] border-[8px] border-[#efe2c8] shadow-[0_12px_32px_rgba(0,0,0,0.18)]">
            <Image
              src="/images/history-shop.jpg"
              alt="Το κατάστημα Ψητά Κοτόπουλα Πέτρος"
              width={1024}
              height={1024}
              className="h-auto w-full object-cover grayscale-[0.3]"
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

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <article className="overflow-hidden rounded-[10px] border border-gold/30 bg-warm-black">
              <div className="relative aspect-[16/10]">
                <Image
                  src="/images/history-lemon-sauce.png"
                  alt={history.lemonato.title}
                  fill
                  className="object-cover"
                  sizes="(max-width:640px) 100vw, 50vw"
                />
              </div>
              <div className="px-5 py-5">
                <h2 className="font-display text-xl text-bright-yellow">
                  {history.lemonato.title}
                </h2>
                <p className="mt-2 font-sans text-sm leading-relaxed text-muted">
                  {history.lemonato.text}
                </p>
              </div>
            </article>
            <article className="overflow-hidden rounded-[10px] border border-gold/30 bg-warm-black">
              <div className="relative aspect-[16/10]">
                <Image
                  src="/images/sauce-petros.jpg"
                  alt={history.sauce.title}
                  fill
                  className="object-cover"
                  sizes="(max-width:640px) 100vw, 50vw"
                />
              </div>
              <div className="px-5 py-5">
                <h2 className="font-display text-xl text-bright-yellow">
                  {history.sauce.title}
                </h2>
                <p className="mt-2 font-sans text-sm leading-relaxed text-muted">
                  {history.sauce.text}
                </p>
              </div>
            </article>
          </div>

          <Link href="/#katalogos" className="btn-red mt-10 focus-ring">
            Δείτε τον κατάλογο
          </Link>
        </div>
      </section>
      <ContactFooter />
    </>
  );
}
