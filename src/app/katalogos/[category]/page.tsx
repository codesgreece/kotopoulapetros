import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactFooter from "@/components/ContactFooter";
import { getMenuCategory, menuCategories } from "@/lib/site-config";

type Props = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return menuCategories.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: id } = await params;
  const category = getMenuCategory(id);
  if (!category) return { title: "Κατάλογος" };
  return {
    title: category.title,
    description: `${category.title} — ${category.alt}. Προσωρινά δεδομένα παρουσίασης.`,
    alternates: { canonical: category.href },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: id } = await params;
  const category = getMenuCategory(id);
  if (!category) notFound();

  return (
    <>
      <section className="texture-charcoal px-4 pb-16 pt-28 md:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="font-sans text-sm text-brand-white/60">
            <Link href="/#katalogos" className="hover:text-bright-yellow focus-ring">
              Ο Κατάλογος
            </Link>{" "}
            / {category.title}
          </p>
          <h1 className="mt-4 font-hand text-5xl text-brand-white md:text-6xl">
            {category.title}
          </h1>
          <div className="mt-2 h-1 w-24 bg-bright-yellow" />

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-start">
            <div className="gold-border relative aspect-[3/2] overflow-hidden">
              <Image
                src={category.image}
                alt={category.alt}
                fill
                className="object-contain object-center bg-charcoal"
                sizes="(max-width:768px) 100vw, 50vw"
                priority
              />
            </div>

            <div>
              <p className="mb-4 rounded-md border border-bright-yellow/30 bg-bright-yellow/10 px-3 py-2 font-sans text-xs text-bright-yellow">
                Placeholder περιεχόμενο — οι τελικές περιγραφές και τιμές θα
                οριστούν από την επιχείρηση.
              </p>
              <ul className="space-y-4">
                {category.items.map((item) => (
                  <li
                    key={item.id}
                    className="border-b border-gold/20 pb-4 last:border-0"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="font-display text-xl text-brand-white">
                        {item.name}
                      </h2>
                      <span className="font-sans text-bright-yellow">
                        {item.price}
                      </span>
                    </div>
                    <p className="mt-1 font-sans text-sm text-brand-white/70">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/#paraggelies"
                  className="inline-flex min-h-11 items-center rounded-full bg-bright-yellow px-5 py-2.5 font-sans text-sm font-bold text-text-dark focus-ring"
                >
                  Παραγγελία τηλεφωνικά
                </Link>
                <Link
                  href="/#katalogos"
                  className="inline-flex min-h-11 items-center rounded-full border border-brand-white/40 px-5 py-2.5 font-sans text-sm text-brand-white focus-ring"
                >
                  Πίσω στον κατάλογο
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ContactFooter />
    </>
  );
}
