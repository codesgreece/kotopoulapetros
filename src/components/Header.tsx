"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith("/katalogos")) {
      setActive("katalogos");
    } else if (path.startsWith("/istoria")) {
      setActive("istoria");
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      if (window.location.pathname !== "/") return;

      const sections = ["home", "istoria", "katalogos", "epikoinonia"] as const;
      let current: string = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 130) {
          current = id;
        }
      }
      const sos = document.getElementById("sos-petros");
      if (sos) {
        const rect = sos.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.45 && rect.bottom > 160) {
          current = "sos-petros";
        }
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
          ? "border-b border-gold/15 bg-warm-black/92 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-warm-black/70 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 md:px-8">
        <Link
          href="/#home"
          className="relative z-50 shrink-0 rounded-sm focus-ring"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/logo-petros.png"
            alt="Λογότυπο Ψητά Κοτόπουλα ΠΕΤΡΟΣ"
            width={104}
            height={90}
            priority
            className="h-12 w-auto md:h-[3.75rem]"
          />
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
                className={`group relative px-3.5 py-2 text-[0.8125rem] font-medium tracking-[0.04em] transition-colors duration-200 focus-ring rounded-sm ${
                  isActive
                    ? "text-bright-yellow"
                    : "text-brand-white/85 hover:text-bright-yellow"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-bright-yellow transition-transform duration-300 ease-out ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
          <Image
            src="/images/acropolis-icon.png"
            alt="Η Ακρόπολη της Αθήνας"
            width={120}
            height={44}
            className="ml-5 h-9 w-auto opacity-95"
          />
        </nav>

        <div className="relative z-50 flex items-center gap-3 lg:hidden">
          <Image
            src="/images/acropolis-icon.png"
            alt="Η Ακρόπολη της Αθήνας"
            width={88}
            height={32}
            className="hidden h-7 w-auto sm:block"
          />
          <a
            href={`tel:${siteConfig.phones[0].tel}`}
            className="btn-primary hidden px-4 py-2 text-xs sm:inline-flex"
          >
            Κλήση
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-brand-white/20 text-brand-white transition hover:border-bright-yellow/50 hover:text-bright-yellow focus-ring"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Κλείσιμο μενού" : "Άνοιγμα μενού"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
            className="overflow-hidden border-t border-gold/15 bg-warm-black lg:hidden"
            aria-label="Κινητή πλοήγηση"
          >
            <ul className="flex flex-col gap-1 px-4 py-5">
              {siteConfig.nav.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-sm px-3 py-3.5 text-lg tracking-wide transition-colors focus-ring ${
                      active === item.id
                        ? "bg-bright-yellow/10 text-bright-yellow"
                        : "text-brand-white hover:bg-brand-white/5"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href={`tel:${siteConfig.phones[0].tel}`}
                  className="btn-primary w-full"
                  onClick={() => setOpen(false)}
                >
                  Κλήση {siteConfig.phones[0].display}
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
