import type { Metadata } from "next";
import Link from "next/link";
import ContactFooter from "@/components/ContactFooter";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Η Ιστορία μας",
  description:
    "Από το 1975, η οικογένεια Πέτρου ψήνει με μεράκι στον Νέο Κόσμο Αθηνών.",
  alternates: { canonical: "/istoria" },
};

export default function IstoriaPage() {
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
            Η Ιστορία μας
          </h1>
          <div className="mt-8 space-y-5 font-sans text-base leading-relaxed text-text-dark md:text-lg">
            <p>
              Από το {siteConfig.foundedYear}, η οικογένεια Πέτρου ψήνει με
              μεράκι και σερβίρει αυθεντικές γεύσεις, περνώντας την παράδοση από
              γενιά σε γενιά.
            </p>
            <p>
              Στο κατάστημά μας στη {siteConfig.address.street}, στον{" "}
              {siteConfig.address.neighborhood}, συνεχίζουμε την ίδια συνταγή:
              φρέσκο κοτόπουλο, μυστικό λεμονάτο και τη μοναδική Σως Πέτρος.
            </p>
            <p className="rounded-md bg-black/5 px-4 py-3 text-sm text-text-dark/75">
              Σημείωση: Επιπλέον ιστορικό υλικό και αυθεντικές φωτογραφίες μπορούν
              να προστεθούν όταν παρασχεθούν από την επιχείρηση. Δεν
              χρησιμοποιούμε κατασκευασμένες «αυθεντικές» φωτογραφίες.
            </p>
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
