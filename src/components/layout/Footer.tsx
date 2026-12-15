"use client";

import Link from "next/link";
import { SITE_CONFIG, SOCIAL_LINKS, FOOTER_NAV_ITEMS, NAV_LABEL_KEYS } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Rodapé do redesign "super clean": uma linha de texto com o essencial
 * (direitos, páginas, privacidade) e outra com email e redes.
 */
export function Footer() {
  const { t } = useLanguage();
  // O ano só muda à meia-noite de 31/12: suppressHydrationWarning cobre a diferença.
  const year = new Date().getFullYear();
  const label = (href: string) => t.nav[NAV_LABEL_KEYS[href] as keyof typeof t.nav] || href;

  return (
    <footer className="cl-ft">
      <div className="wrap">
        <span suppressHydrationWarning>
          © {year} {SITE_CONFIG.name} · {t.footer.location}
        </span>
        <nav aria-label={t.footer.navTitle}>
          {FOOTER_NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href}>
              {label(item.href)}
            </Link>
          ))}
          <Link href="/privacidade">{t.footer.privacy}</Link>
        </nav>
      </div>
      <div className="wrap cl-ft-2">
        <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
        <nav aria-label="Redes">
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </nav>
      </div>
    </footer>
  );
}
