"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FOOTER_NAV_ITEMS, NAV_ITEMS, NAV_LABEL_KEYS, SITE_CONFIG } from "@/lib/constants";
import { ReadingProgress } from "../motion/ReadingProgress";
import { onScrollFrame } from "@/lib/scroll-bus";
import { useLanguage } from "@/context/LanguageContext";
import { Roll } from "@/components/clean/Text";
import { useThemeSwitch } from "@/components/clean/useThemeSwitch";

/**
 * Navbar do redesign "super clean": só texto (links, PT / EN, Escuro/Claro e
 * um botão preto). Esconde-se ao descer e volta ao subir. Abaixo de 860 px
 * passa a um botão de menu que abre o menu de ecrã inteiro num círculo.
 * A pesquisa rápida continua no atalho Ctrl+K.
 */
export function Header() {
  const pathname = usePathname();
  const { t, isEnglish, toggleLanguage } = useLanguage();
  const { isDark, toggle } = useThemeSwitch();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);

  const label = (href: string) => t.nav[NAV_LABEL_KEYS[href] as keyof typeof t.nav] || href;
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const setLang = (en: boolean) => {
    if (en !== isEnglish) toggleLanguage();
  };

  // Fecha o menu ao mudar de página.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Menu aberto: bloqueia o scroll (classe menu-open) e Escape fecha.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.classList.remove("menu-open");
    };
  }, [open]);

  // Esconde ao descer, volta ao subir.
  useEffect(() => {
    let last = window.scrollY;
    return onScrollFrame({
      write: (y) => {
        setHidden(y > 200 && y > last && !document.documentElement.classList.contains("menu-open"));
        last = y;
      },
    });
  }, []);

  const closeMenu = useCallback(() => setOpen(false), []);
  const themeWord = isDark ? (isEnglish ? "Light" : "Claro") : isEnglish ? "Dark" : "Escuro";
  const themeLabel = isDark ? t.themeToggle.switchToLight : t.themeToggle.switchToDark;

  const langSwitch = (
    <span className="lang">
      <button type="button" aria-pressed={!isEnglish} onClick={() => setLang(false)} aria-label="Português">
        PT
      </button>{" "}
      /{" "}
      <button type="button" aria-pressed={isEnglish} onClick={() => setLang(true)} aria-label="English">
        EN
      </button>
    </span>
  );

  return (
    <>
      <header className={`cl-hd${hidden ? " hide" : ""}`}>
        <div className="wrap">
          <Link href="/" className="logo" aria-label={t.nav.homeAria}>
            {SITE_CONFIG.name}
          </Link>
          <nav className="main" aria-label={t.nav.mainAria}>
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
                <Roll>{label(item.href)}</Roll>
              </Link>
            ))}
          </nav>
          <div className="tools">
            {langSwitch}
            <button
              type="button"
              className="theme-btn"
              onClick={(e) => toggle(e)}
              aria-label={themeLabel}
              title={themeLabel}
              suppressHydrationWarning
            >
              {themeWord}
            </button>
            <Link className="btn sm cta-top" href="/contacto">
              <Roll>{t.nav.cta}</Roll>
            </Link>
            <button
              ref={btnRef}
              type="button"
              className="menu-btn"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              aria-controls="mmenu"
              onClick={() => setOpen((v) => !v)}
            >
              <i />
              <i />
            </button>
          </div>
        </div>
        <ReadingProgress />
      </header>

      <div className="mmenu" id="mmenu" aria-hidden={!open} inert={!open}>
        <nav aria-label={t.nav.mainAria}>
          {FOOTER_NAV_ITEMS.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ ["--i" as string]: i }}
              aria-current={isActive(item.href) ? "page" : undefined}
              onClick={closeMenu}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              {label(item.href)}
            </Link>
          ))}
        </nav>
        <div className="mm-foot">
          {langSwitch}
          <button type="button" className="mm-theme" onClick={(e) => toggle(e)}>
            {isDark ? (isEnglish ? "Light theme" : "Tema claro") : isEnglish ? "Dark theme" : "Tema escuro"}
          </button>
        </div>
        <Link className="btn mm-cta" href="/contacto" onClick={closeMenu}>
          {t.nav.cta} <span className="arrow">→</span>
        </Link>
      </div>
    </>
  );
}
