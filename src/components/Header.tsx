"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith("/katalogos")) setActive("katalogos");
    else if (path.startsWith("/istoria")) setActive("istoria");

    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (window.location.pathname !== "/") return;

      const sections = [
        "home",
        "istoria",
        "katalogos",
        "peristaseis",
        "epikoinonia",
      ] as const;
      let current: string = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 120) current = id;
      }
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 80) {
        current = "epikoinonia";
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-warm-black/95 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-warm-black/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 md:px-8 md:py-3">
        <Link
          href="/#home"
          className="relative z-50 flex min-w-0 items-center gap-3 focus-ring rounded-md"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/logo-petros.png"
            alt="Λογότυπο Ψητά Κοτόπουλα ΠΕΤΡΟΣ"
            width={76}
            height={68}
            priority
            className="h-[3.15rem] w-auto shrink-0 md:h-14"
          />
          <span className="hidden min-w-0 sm:block">
            <span className="block font-display text-[1.35rem] leading-none text-brand-white md:text-[1.55rem]">
              {siteConfig.shortName}
            </span>
            <span className="mt-1 block font-sans text-[0.62rem] font-bold tracking-[0.16em] text-deep-red">
              ΑΠΟ ΤΟ {siteConfig.foundedYear}
            </span>
            <span className="mt-0.5 block truncate font-sans text-[0.58rem] font-semibold tracking-[0.14em] text-bright-yellow">
              ΨΗΤΑ ΚΟΤΟΠΟΥΛΑ {siteConfig.address.neighborhood.toUpperCase()}
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-0.5 lg:flex"
          aria-label="Κύρια πλοήγηση"
        >
          {siteConfig.nav.map((item) => {
            const isActive = active === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`group relative px-3.5 py-2 text-[0.8rem] font-medium tracking-[0.05em] transition-colors duration-200 focus-ring rounded-sm ${
                  isActive
                    ? "text-bright-yellow"
                    : "text-brand-white/90 hover:text-bright-yellow"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-left rounded-full bg-bright-yellow transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="relative z-50 flex items-center gap-2 md:gap-3">
          <a
            href={`tel:${siteConfig.phones[0].tel}`}
            className="btn-primary hidden !min-h-10 px-4 py-2 text-sm sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {siteConfig.phones[0].display}
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-brand-white transition hover:text-bright-yellow focus-ring"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Κλείσιμο μενού" : "Άνοιγμα μενού"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/10 bg-warm-black"
            aria-label="Κινητή πλοήγηση"
          >
            <ul className="flex flex-col gap-1 px-4 py-5">
              {siteConfig.nav.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-md px-3 py-3.5 text-lg focus-ring ${
                      active === item.id
                        ? "bg-bright-yellow/10 text-bright-yellow"
                        : "text-brand-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3 sm:hidden">
                <a
                  href={`tel:${siteConfig.phones[0].tel}`}
                  className="btn-primary w-full"
                  onClick={() => setOpen(false)}
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {siteConfig.phones[0].display}
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
