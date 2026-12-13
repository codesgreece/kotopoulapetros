"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Home, Menu, X } from "lucide-react";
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
      setScrolled(window.scrollY > 24);
      if (window.location.pathname !== "/") return;

      // sos-petros lives inside the history layout, so keep it out of the linear spy.
      const sections = ["home", "istoria", "katalogos", "epikoinonia"] as const;
      let current: string = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      const sos = document.getElementById("sos-petros");
      if (sos) {
        const rect = sos.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.5 && rect.bottom > 180) {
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
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "bg-warm-black/95 backdrop-blur-md border-b border-gold/20"
          : "bg-gradient-to-b from-warm-black/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <Link href="/#home" className="relative z-50 shrink-0 focus-ring rounded-full">
          <Image
            src="/images/logo-petros.png"
            alt="Λογότυπο Ψητά Κοτόπουλα ΠΕΤΡΟΣ"
            width={96}
            height={84}
            priority
            className="h-14 w-auto md:h-16"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Κύρια πλοήγηση">
          {siteConfig.nav.map((item) => {
            const isActive = active === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`group relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium tracking-wide transition-colors focus-ring rounded-sm ${
                  isActive ? "text-bright-yellow" : "text-brand-white/90 hover:text-bright-yellow"
                }`}
              >
                {item.id === "home" && (
                  <Home className="h-3.5 w-3.5" aria-hidden />
                )}
                {item.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 origin-left bg-bright-yellow transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
          <Image
            src="/images/acropolis-icon.png"
            alt="Η Ακρόπολη της Αθήνας"
            width={140}
            height={52}
            className="ml-4 h-11 w-auto drop-shadow-[0_1px_6px_rgba(229,169,0,0.35)]"
          />
        </nav>

        <div className="relative z-50 flex items-center gap-2 lg:hidden">
          <Image
            src="/images/acropolis-icon.png"
            alt="Η Ακρόπολη της Αθήνας"
            width={96}
            height={36}
            className="h-8 w-auto"
          />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-brand-white focus-ring"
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
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="border-t border-gold/20 bg-warm-black px-4 py-6 lg:hidden"
            aria-label="Κινητή πλοήγηση"
          >
            <ul className="flex flex-col gap-2">
              {siteConfig.nav.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-md px-3 py-3 text-lg focus-ring ${
                      active === item.id
                        ? "text-bright-yellow"
                        : "text-brand-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
