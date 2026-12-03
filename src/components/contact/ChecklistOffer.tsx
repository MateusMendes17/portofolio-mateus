"use client";

/* ============================================================
   Oferta do checklist de conversão (página de contacto), 2.ª versão.
   Feedback do Mateus: o bloco chartreuse inteiro cansava a vista.
   Agora: cartão claro com hairline, o chartreuse só como acento, e
   à direita uma pré-visualização do PDF com pontos reais do checklist
   (scripts/generate-lead-magnet.ts). Fica por baixo do formulário.
   ============================================================ */

import { NewsletterSignup } from "@/components/ui/NewsletterSignup";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/motion/Scroll";

const COPY = {
  pt: {
    badge: "Recurso gratuito · PDF",
    titleA: "Receba o ",
    titleMark: "checklist",
    titleB: " de conversão",
    desc: "12 pontos para rever o seu site hoje, do que o Google mede ao que faz um visitante pedir orçamento.",
    note: "Sem spam. Cancela a subscrição com um clique.",
    docTitle: "Checklist de conversão",
    docSub: "12 pontos · Mateus Mendes",
    items: ["Velocidade no telemóvel", "Proposta de valor imediata", "Chamada à ação visível", "Prova social verdadeira"],
    more: "+ 8 pontos",
  },
  en: {
    badge: "Free resource · PDF",
    titleA: "Get the conversion ",
    titleMark: "checklist",
    titleB: "",
    desc: "12 points to review your site today, from what Google measures to what makes a visitor ask for a quote.",
    note: "No spam. Unsubscribe in one click.",
    docTitle: "Conversion checklist",
    docSub: "12 points · Mateus Mendes",
    items: ["Speed on mobile", "Clear value proposition", "Visible call to action", "Genuine social proof"],
    more: "+ 8 points",
  },
};

export function ChecklistOffer() {
  const { isEnglish } = useLanguage();
  const c = isEnglish ? COPY.en : COPY.pt;

  return (
    <Reveal className="mt-16 lg:mt-20">
      <section
        aria-labelledby="checklist-titulo"
        className="grid overflow-hidden rounded-[32px] border border-line bg-surface lg:grid-cols-[1.15fr_1fr]"
      >
        {/* Texto e formulário */}
        <div className="p-7 sm:p-10 lg:p-12">
          <p className="m-0 inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3 py-1 font-mono text-xs text-muted">
            <span className="size-1.5 rounded-full bg-highlight ring-1 ring-ink/30" aria-hidden="true" />
            {c.badge}
          </p>
          <h2
            id="checklist-titulo"
            className="m-0 mt-5 max-w-[18ch] font-heading text-[clamp(1.875rem,1.3rem+1.8vw,2.75rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink"
          >
            {c.titleA}
            <span className="home-hl">{c.titleMark}</span>
            {c.titleB}
          </h2>
          <p className="m-0 mt-4 max-w-[46ch] text-muted">{c.desc}</p>
          <div className="mt-7">
            <NewsletterSignup variant="inline" showName={true} />
          </div>
          <p className="m-0 mt-3 text-xs text-muted">{c.note}</p>
        </div>

        {/* Pré-visualização do PDF (decorativa) */}
        <div aria-hidden="true" className="dark relative isolate flex items-center justify-center overflow-hidden bg-[var(--code-bg)] px-8 py-12">
          <div className="pointer-events-none absolute -right-16 -bottom-20 -z-10 size-72 rd-glow opacity-25" />
          <div className="rd-float w-full max-w-[320px] rotate-[-3deg] rounded-[18px] bg-[#fbfaf5] p-6 text-[#0b0b0c] shadow-[0_40px_70px_-30px_rgb(0_0_0/0.7)]">
            <div className="flex items-center justify-between">
              <span className="rounded bg-[#d7ff3f] px-1.5 py-0.5 font-mono text-[0.625rem] font-semibold">PDF</span>
              <span className="font-mono text-[0.625rem] text-[#64645e]">01 / 12</span>
            </div>
            <p className="m-0 mt-4 font-heading text-xl leading-tight font-semibold tracking-[-0.03em]">{c.docTitle}</p>
            <p className="m-0 mt-1 text-xs text-[#64645e]">{c.docSub}</p>
            <ul className="m-0 mt-5 grid list-none gap-2.5 p-0 text-sm">
              {c.items.map((item, i) => (
                <li key={item} className="flex items-center gap-2.5 border-t border-[#e4e1d6] pt-2.5">
                  <span
                    className={
                      i < 2
                        ? "grid size-4 shrink-0 place-items-center rounded-[4px] bg-[#0b0b0c] text-[0.625rem] font-bold text-[#d7ff3f]"
                        : "size-4 shrink-0 rounded-[4px] border border-[#7e7a6f]"
                    }
                  >
                    {i < 2 ? "✓" : ""}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="m-0 mt-3 font-mono text-[0.6875rem] text-[#64645e]">{c.more}</p>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
