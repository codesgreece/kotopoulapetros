import type { Metadata } from "next";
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
          <p className="font-sans text-sm text-text-dark/70">
            <Link href="/" className="hover:text-deep-red focus-ring">
              Αρχική
            </Link>{" "}
            / Η Ιστορία μας
          </p>
          <h1 className="mt-4 font-hand text-5xl text-deep-red md:text-6xl">
            {history.title}
          </h1>
          <p className="mt-5 font-sans text-lg font-semibold leading-relaxed text-text-dark md:text-xl">
            {history.subtitle}
          </p>
          <div className="mt-8 space-y-5 font-sans text-base leading-relaxed text-text-dark md:text-lg">
            {history.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            <article className="rounded-sm border border-gold/40 bg-bright-yellow/90 px-5 py-6">
              <h2 className="font-display text-xl font-bold text-text-dark">
                {history.lemonato.title}
              </h2>
              <p className="mt-3 font-sans text-sm leading-relaxed text-text-dark md:text-base">
                {history.lemonato.text}
              </p>
            </article>
            <article className="rounded-sm border border-gold/40 bg-[#fff7e6] px-5 py-6">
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
