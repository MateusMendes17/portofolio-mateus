"use client";

import { useEffect, useState } from "react";
import { onScrollFrame } from "@/lib/scroll-bus";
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

  useEffect(() => onScrollFrame({ write: (y) => setIsVisible(y > window.innerHeight * 0.7) }), []);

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
    <div className={cn("mbar", show && "show")} aria-hidden={!show} inert={!show}>
      <Link href="/contacto" className="btn">
        {t.nav.cta}
      </Link>
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn ghost">
        <WhatsAppIcon className="h-5 w-5" />
        WhatsApp
      </a>
    </div>
  );
}
