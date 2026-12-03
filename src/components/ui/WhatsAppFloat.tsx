"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/**
 * Barra fixa de contacto no telemóvel: "Pedir orçamento" e "WhatsApp"
 * escritos (não só um ícone). Aparece depois do primeiro ecrã, esconde-se
 * junto aos blocos de contacto ([data-hide-whatsapp]) e não existe na
 * página de contacto, onde o formulário é o caminho principal.
 */
export function WhatsAppFloat() {
  const [isVisible, setIsVisible] = useState(false);
  const [hideForContact, setHideForContact] = useState(false);
  const pathname = usePathname();
  const { isEnglish, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setIsVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-hide-whatsapp]");
    if (targets.length === 0) return;
    const intersecting = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) intersecting.add(entry.target);
          else intersecting.delete(entry.target);
        });
        setHideForContact(intersecting.size > 0);
      },
      { threshold: 0.01 }
    );
    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      // Ao mudar de página, a página seguinte volta a decidir.
      setHideForContact(false);
    };
  }, [pathname]);

  if (pathname === "/contacto") return null;

  const show = isVisible && !hideForContact;
  const whatsappUrl = getWhatsAppUrl(pathname, isEnglish ? "en" : "pt");

  return (
    <div
      aria-hidden={!show}
      inert={!show}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-line bg-bg/90 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden",
        "transition-transform duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]",
        show ? "translate-y-0" : "translate-y-full"
      )}
    >
      <Link
        href="/contacto"
        className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-ink px-4 font-semibold text-bg no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
      >
        {t.nav.cta}
      </Link>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border-[1.5px] border-ink px-4 font-semibold text-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
      >
        <WhatsAppIcon className="h-5 w-5" />
        WhatsApp
      </a>
    </div>
  );
}
