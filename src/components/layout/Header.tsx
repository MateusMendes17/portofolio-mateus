"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, NAV_LABEL_KEYS, SITE_CONFIG } from "@/lib/constants";
import { MobileNav } from "./MobileNav";
import { CommandPalette } from "./CommandPalette";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";
import { ReadingProgress } from "../motion/ReadingProgress";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

/**
 * Navbar do redesign (como no mock aprovado): nome à esquerda, quatro
 * links discretos, botão "Pedir orçamento" e a linha de progresso de leitura.
 * Idioma e tema à direita (no telemóvel ficam no menu); a pesquisa
 * rápida continua no atalho Ctrl+K.
 */
export function Header() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getNavLabel = (href: string) => t.nav[NAV_LABEL_KEYS[href] as keyof typeof t.nav] || href;

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  const handleOpenMobileMenu = useCallback(() => setMobileMenuOpen(true), []);
  const handleCloseMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-line bg-bg/80 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-[var(--gutter)]">
          <Link
            href="/"
            aria-label={t.nav.homeAria}
            className="font-heading text-lg font-bold tracking-[-0.03em] whitespace-nowrap text-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus)]"
          >
            {SITE_CONFIG.name}
          </Link>

          <nav aria-label={t.nav.mainAria} className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "py-2 text-[0.9375rem] no-underline transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus)]",
                    active ? "text-ink shadow-[inset_0_-2px_0_var(--ink)]" : "text-muted hover:text-ink"
                  )}
                >
                  {getNavLabel(item.href)}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {/* Pesquisa rápida: só o atalho Ctrl+K (o botão fica escondido). */}
            <div className="hidden">
              <CommandPalette />
            </div>

            {/* Idioma e tema no estilo da navbar: hairline discreta em vez do contorno de tinta. */}
            <LanguageToggle className="h-9 border border-line max-md:hidden" />
            <ThemeToggle className="h-9 w-9 border border-line hover:border-ink max-md:hidden" />

            <Link
              href="/contacto"
              className="ml-1 inline-flex h-10 items-center rounded-full bg-ink px-4 text-[0.9375rem] font-semibold whitespace-nowrap text-bg no-underline transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus)] max-sm:hidden"
            >
              {t.nav.cta}
            </Link>

            <button
              type="button"
              onClick={handleOpenMobileMenu}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors duration-200 hover:border-ink md:hidden"
              aria-label={t.nav.openMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 9h16M4 15h16" />
              </svg>
            </button>
          </div>
        </div>
        <ReadingProgress />
      </header>

      <MobileNav isOpen={mobileMenuOpen} onClose={handleCloseMobileMenu} />
    </>
  );
}
