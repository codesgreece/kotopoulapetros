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
      <section className="bg-warm-black px-4 pb-16 pt-28 md:px-8 md:pb-20">
        <div className="mx-auto max-w-5xl">
          <p className="font-sans text-sm text-muted">
            <Link
              href="/#katalogos"
              className="transition hover:text-bright-yellow focus-ring"
            >
              Μενού
            </Link>{" "}
            / {category.title}
          </p>
          <h1 className="mt-4 font-display text-4xl text-brand-white md:text-5xl">
            {category.title}
          </h1>
          <p className="mt-3 font-sans text-base text-muted">{category.blurb}</p>
          <div className="mt-4 h-0.5 w-16 bg-bright-yellow" />

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1.05fr] md:items-start md:gap-10">
            <div className="relative aspect-square overflow-hidden rounded-[12px] border border-gold/25">
              <Image
                src={category.image}
                alt={category.alt}
                fill
                className="object-cover object-center"
                sizes="(max-width:768px) 100vw, 50vw"
                priority
              />
            </div>

            <div>
              <p className="mb-5 rounded-[8px] border border-bright-yellow/25 bg-bright-yellow/10 px-3.5 py-2.5 font-sans text-xs leading-relaxed text-bright-yellow">
                Placeholder περιεχόμενο — οι τελικές περιγραφές και τιμές θα
                οριστούν από την επιχείρηση.
              </p>
              <ul className="space-y-3">
                {category.items.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-[10px] border border-gold/20 bg-surface px-4 py-4 md:px-5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="font-display text-xl text-brand-white">
                          {item.name}
                        </h2>
                        <p className="mt-1.5 font-sans text-sm leading-relaxed text-muted">
                          {item.description}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-md bg-bright-yellow/15 px-2.5 py-1 font-sans text-sm font-bold text-bright-yellow">
                        {item.price}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/#paraggelies" className="btn-primary focus-ring">
                  Παράγγειλε τώρα
                </Link>
                <Link href="/#katalogos" className="btn-ghost focus-ring">
                  Πίσω στο μενού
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
