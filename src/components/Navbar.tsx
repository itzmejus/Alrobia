"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import mark from "../../public/logo-mark.png";
import type { Dict } from "@/lib/i18n";
import { site } from "@/lib/site";
import { ArrowUpRight } from "./icons";

function LangSwitch({ t, light, className = "" }: { t: Dict; light: boolean; className?: string }) {
  return (
    <a
      href={t.switch.href}
      hrefLang={t.altLang}
      lang={t.altLang}
      aria-label={t.switch.aria}
      className={`inline-flex h-10 items-center justify-center rounded-full border px-3.5 text-sm font-semibold transition-colors ${
        t.altLang === "ar" ? "font-arabic" : ""
      } ${light ? "border-cream/30 text-cream hover:border-gold hover:text-gold-light" : "border-ink/15 text-ink hover:border-gold-deep hover:text-gold-deep"} ${className}`}
    >
      {t.switch.label}
    </a>
  );
}

export default function Navbar({ t }: { t: Dict }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Light text while over the dark hero (or when the mobile menu is open).
  const light = !scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled && !open ? "bg-cream/90 shadow-[0_1px_0_rgba(43,31,23,.08)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 sm:px-8 ${scrolled ? "py-2.5" : "py-5"}`}>
        <a href="#top" className="relative z-50 flex items-center gap-3" aria-label={t.nav.homeAria}>
          <Image src={mark} alt="" preload className={`w-auto drop-shadow-sm transition-all duration-500 ${scrolled ? "h-11" : "h-14"}`} />
          <span className="leading-tight">
            <span className={`block text-lg font-bold tracking-tight transition-colors ${light ? "text-cream" : "text-espresso"}`}>
              {t.brand.line1}
            </span>
            <span className={`block text-[10px] font-semibold uppercase tracking-[0.3em] transition-colors ${light ? "text-gold-light" : "text-gold-deep"}`}>
              {t.brand.line2}
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {t.nav.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`group relative text-sm font-medium transition-colors ${
                  light ? "text-cream/80 hover:text-cream" : "text-ink/75 hover:text-ink"
                }`}
              >
                {l.label}
                <span className="absolute -bottom-1.5 start-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <LangSwitch t={t} light={light} className="relative z-50" />
          <a
            href={site.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors sm:inline-flex ${
              light ? "bg-gold text-espresso hover:bg-gold-light" : "bg-espresso text-cream hover:bg-gold-deep"
            }`}
          >
            {t.nav.order} <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`relative z-50 flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden ${
              light ? "border-cream/30 text-cream" : "border-ink/15 text-ink"
            }`}
            aria-label={open ? t.nav.close : t.nav.open}
            aria-expanded={open}
          >
            <span className={`absolute h-px w-5 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute h-px w-5 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-espresso px-6 pt-24 pb-8 text-cream transition-all duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">{t.nav.menu}</p>
        <ul className="mt-3 border-t border-cream/10">
          {t.nav.links.map((l, i) => (
            <li
              key={l.href}
              style={{ transitionDelay: `${open ? 80 + i * 50 : 0}ms` }}
              className={`border-b border-cream/10 transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
            >
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-4 text-base font-medium text-cream/90 transition-colors active:text-gold-light"
              >
                {l.label}
                <ArrowUpRight className="h-4 w-4 rotate-45 text-gold/70" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href={site.orderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-espresso"
        >
          {t.nav.order} <ArrowUpRight className="h-4 w-4" />
        </a>

        <div className="mt-auto pt-8 text-center">
          <p className="text-base font-semibold text-gold-light">{t.brand.full}</p>
          <p lang={t.altLang} className={`mt-1 text-xs text-cream/50 ${t.altLang === "ar" ? "font-arabic" : ""}`}>
            {t.hero.accent}
          </p>
        </div>
      </div>
    </header>
  );
}
