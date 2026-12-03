"use client";

/* Secções partilhadas pelas páginas do redesign: contacto final, garantias e perguntas. */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { CAL_URL, SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { EASE, Lines, Reveal, ScrollWords, SlideIn } from "@/components/motion/Scroll";

export const btn = {
  primary:
    "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-ink px-7 font-semibold text-bg no-underline transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus)]",
  line: "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border-[1.5px] border-current px-7 font-semibold text-inherit no-underline transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus)]",
  highlight:
    "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-highlight px-7 font-semibold text-accent-ink no-underline transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus)]",
};

export const type = {
  h1: "m-0 font-heading text-[clamp(2.375rem,1.5rem+3.2vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-ink",
  h2: "m-0 font-heading text-[clamp(2.125rem,1.4rem+2.6vw,3.75rem)] leading-[1] font-semibold tracking-[-0.04em] text-ink",
  eyebrow: "inline-flex items-center gap-2.5 font-mono text-sm text-muted",
  lead: "m-0 max-w-[46ch] text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] leading-relaxed text-muted",
  sub: "m-0 max-w-[46ch] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] text-muted",
  statement:
    "m-0 mx-auto max-w-[24ch] text-center text-balance font-heading text-[clamp(1.625rem,1.1rem+2vw,3rem)] leading-[1.12] font-semibold tracking-[-0.035em] text-ink",
};

/** Marcador chartreuse por baixo de uma palavra (classe já usada no site). */
export function Mark({ children }: { children: React.ReactNode }) {
  return <span className="home-hl">{children}</span>;
}

/* ---------- Contacto final ---------- */

export function ContactFinale({ lineA, lineB }: { lineA: string; lineB: string }) {
  const { isEnglish } = useLanguage();
  const pathname = usePathname();
  const whatsapp = getWhatsAppUrl(pathname, isEnglish ? "en" : "pt");
  return (
    <section
      id="contacto"
      data-hide-whatsapp
      aria-labelledby="contacto-titulo"
      className="dark overflow-hidden rounded-t-[40px] bg-[var(--code-bg)] px-[var(--gutter)] pt-[clamp(5rem,3rem+7vw,9rem)] pb-16 text-ink"
    >
      <Reveal as="p" className={type.eyebrow}>
        <span className="home-dot" aria-hidden="true" />
        {isEnglish ? "I reply in under 24 hours" : "Respondo em menos de 24 horas"}
      </Reveal>
      <h2
        id="contacto-titulo"
        className="m-0 mt-6 font-heading text-[clamp(2.75rem,1.2rem+5.5vw,6.5rem)] leading-[0.95] font-semibold tracking-[-0.05em] text-ink"
      >
        <SlideIn from="left">{lineA}</SlideIn>
        <SlideIn from="right" className="text-highlight">
          {lineB}
        </SlideIn>
      </h2>
      <div className="mt-12 flex flex-wrap gap-3">
        <Reveal index={0}>
          <Link href="/contacto" className={btn.highlight}>
            {isEnglish ? "Get a quote" : "Pedir orçamento"} <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
        <Reveal index={1}>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={btn.line}>
            WhatsApp
          </a>
        </Reveal>
        {CAL_URL && (
          <Reveal index={2}>
            <Link href="/contacto?aba=chamada" className={btn.line}>
              {isEnglish ? "Book a call" : "Marcar chamada"}
            </Link>
          </Reveal>
        )}
      </div>
      <Reveal className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-[0.9375rem] text-muted">
        <a href={`mailto:${SITE_CONFIG.email}`} className="text-inherit underline decoration-line underline-offset-4 hover:text-ink">
          {SITE_CONFIG.email}
        </a>
        <span>{isEnglish ? "Lisbon · working with all of Portugal" : "Lisboa · trabalho com todo o país"}</span>
      </Reveal>
    </section>
  );
}

/* ---------- Garantias ---------- */

const GUARANTEES = {
  pt: [
    ["O site é seu", "Código, domínio e acessos ficam em seu nome. Sem fidelização nem ficheiros retidos."],
    ["Rápido no telemóvel", "Cada página é medida antes da entrega, e mostro-lhe os números com a data."],
    ["Pronto para o Google", "Estrutura, dados para pesquisa, partilhas nas redes e sitemap desde o primeiro dia."],
    ["Muda sozinho", "Um painel simples para alterar textos, fotos e produtos sem tocar em código."],
    ["RGPD tratado", "HTTPS, consentimento nos formulários e política de privacidade de acordo com a lei."],
    ["Fatura com NIF", "Tudo faturado, e as dúvidas são tiradas com quem fez o site."],
  ],
  en: [
    ["The site is yours", "Code, domain and access stay in your name. No lock-in, no files held back."],
    ["Fast on mobile", "Every page is measured before handover, and you get the numbers with the date."],
    ["Ready for Google", "Structure, search data, social previews and sitemap from day one."],
    ["Edit it yourself", "A simple panel to change text, photos and products without touching code."],
    ["GDPR handled", "HTTPS, consent on forms and a privacy policy in line with the law."],
    ["Proper invoicing", "Everything invoiced, and questions answered by the person who built the site."],
  ],
} as const;

export function Guarantees({ className }: { className?: string }) {
  const { isEnglish } = useLanguage();
  const items = isEnglish ? GUARANTEES.en : GUARANTEES.pt;
  return (
    <div className={cn("grid border-t-[1.5px] border-ink sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map(([title, text], i) => (
        <Reveal key={title} index={i % 3} className="border-b border-line py-7 pr-6">
          <span className="inline-block bg-highlight px-1.5 py-0.5 font-mono text-[0.8125rem] text-accent-ink">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="m-0 mt-4 font-heading text-[1.375rem] leading-tight font-semibold tracking-[-0.02em] text-ink">{title}</h3>
          <p className="m-0 mt-1.5 text-muted">{text}</p>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Perguntas ---------- */

export function FaqSection({
  id,
  title,
  items,
}: {
  id: string;
  title: string[];
  items: readonly (readonly [string, string])[];
}) {
  const [open, setOpen] = useState(0);
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="px-[var(--gutter)] py-[clamp(5rem,3rem+7vw,10rem)]">
      <div className="grid gap-12 lg:grid-cols-[4fr_8fr]">
        <Lines id={`${id}-titulo`} lines={title} className={type.h2} />
        <div className="border-t-[1.5px] border-ink">
          {items.map(([q, a], i) => {
            const isOpen = open === i;
            const panel = `${id}-r${i}`;
            return (
              <Reveal key={q} index={i} y={20} className="border-b border-line">
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panel}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-6 bg-transparent py-5 text-left font-heading text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] leading-tight font-semibold tracking-[-0.02em] text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus)]"
                  >
                    <span>{q}</span>
                    <span
                      aria-hidden="true"
                      className={cn("shrink-0 text-3xl leading-none font-normal transition-transform duration-400", isOpen && "rotate-45")}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panel}
                      role="region"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                    >
                      <p className="m-0 max-w-[62ch] pr-10 pb-6 text-muted">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Frase que acende com o scroll (uma por página) ---------- */

export function Statement({ pt, en, className }: { pt: string; en: string; className?: string }) {
  const { isEnglish } = useLanguage();
  return (
    <section
      aria-label={isEnglish ? "In a sentence" : "Numa frase"}
      className={cn("mx-auto max-w-[1320px] px-[var(--gutter)] py-[clamp(4rem,3rem+5vw,8rem)]", className)}
    >
      <ScrollWords text={isEnglish ? en : pt} className={type.statement} />
    </section>
  );
}
