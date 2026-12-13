"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import AthensSkyline from "@/components/AthensSkyline";
import { siteConfig } from "@/lib/site-config";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v7h4v-7h3.2l.8-4H13V9c0-.6.4-1 1-1z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
      <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5.2A3.8 3.8 0 1 0 15.8 12 3.8 3.8 0 0 0 12 8.2zm5.1-.9a1 1 0 1 0 1 1 1 1 0 0 0-1-1zM12 9.7A2.3 2.3 0 1 1 9.7 12 2.3 2.3 0 0 1 12 9.7z" />
    </svg>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  if (!href) {
    return (
      <span
        className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-brand-white/25 text-brand-white/55"
        title={`${label} — σύνδεσμος θα προστεθεί`}
        aria-label={`${label} (σύντομα)`}
      >
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-brand-white/30 text-brand-white transition hover:border-bright-yellow hover:text-bright-yellow focus-ring"
      aria-label={label}
    >
      {children}
    </a>
  );
}

export default function ContactFooter() {
  return (
    <footer
      id="epikoinonia"
      className="relative scroll-mt-20 border-t border-gold/25 bg-warm-black pt-12"
      aria-labelledby="contact-title"
    >
      <h2 id="contact-title" className="sr-only">
        Επικοινωνία
      </h2>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-10 md:grid-cols-[1.1fr_1fr_1fr] md:gap-8 md:px-8">
        <div>
          <Image
            src="/images/logo-petros.png"
            alt="Λογότυπο Ψητά Κοτόπουλα ΠΕΤΡΟΣ"
            width={120}
            height={104}
            className="h-16 w-auto"
          />
          <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-muted">
            {siteConfig.tagline}
          </p>
          <div className="mt-5 flex items-center gap-3">
            <SocialLink href={siteConfig.social.facebookUrl} label="Facebook">
              <FacebookIcon />
            </SocialLink>
            <SocialLink href={siteConfig.social.instagramUrl} label="Instagram">
              <InstagramIcon />
            </SocialLink>
          </div>
        </div>

        <div className="space-y-4">
          <p className="section-eyebrow">Επικοινωνία</p>
          <a
            href={siteConfig.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 text-brand-white transition hover:text-bright-yellow focus-ring rounded-sm"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bright-yellow" aria-hidden />
            <span className="font-sans text-sm leading-relaxed md:text-[0.95rem]">
              {siteConfig.address.full}
            </span>
          </a>
          <div className="space-y-2">
            {siteConfig.phones.map((phone) => (
              <a
                key={phone.tel}
                href={`tel:${phone.tel}`}
                className="flex items-center gap-3 text-brand-white transition hover:text-bright-yellow focus-ring rounded-sm"
              >
                <Phone className="h-4 w-4 shrink-0 text-bright-yellow" aria-hidden />
                <span className="font-sans text-sm font-semibold md:text-base">
                  {phone.display}
                </span>
              </a>
            ))}
          </div>
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-start gap-3 text-brand-white transition hover:text-bright-yellow focus-ring rounded-sm"
          >
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-bright-yellow" aria-hidden />
            <span className="font-sans text-sm md:text-[0.95rem]">{siteConfig.email}</span>
          </a>
        </div>

        <div className="space-y-4">
          <p className="section-eyebrow">Ωράριο</p>
          <div className="flex items-start gap-3 text-brand-white">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-bright-yellow" aria-hidden />
            <span className="font-sans text-sm md:text-[0.95rem]">
              {siteConfig.hours.display}
            </span>
          </div>
          <div className="pt-2">
            <Link
              href="/istoria"
              className="font-sans text-sm text-muted underline-offset-4 transition hover:text-bright-yellow hover:underline focus-ring"
            >
              Η ιστορία μας
            </Link>
          </div>
          <div>
            <Link
              href="/#katalogos"
              className="font-sans text-sm text-muted underline-offset-4 transition hover:text-bright-yellow hover:underline focus-ring"
            >
              Ο κατάλογος
            </Link>
          </div>
        </div>
      </div>

      <AthensSkyline />

      <div className="border-t border-gold/15 px-4 py-4 text-center">
        <p className="font-sans text-xs text-muted/80">
          © 2026 {siteConfig.name}. Όλα τα δικαιώματα κατοχυρωμένα.
        </p>
      </div>
    </footer>
  );
}
