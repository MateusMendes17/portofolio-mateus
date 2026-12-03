"use client";

/* ============================================================
   Secções de explicação por baixo da ferramenta do Avaliador
   (redesign): 3 passos, o momento forte desta página (pin: a nota
   deste site sobe num anel e aparecem os tipos de problema), as 7
   áreas com o peso de cada uma, frase, perguntas e contacto.
   A ferramenta em si (AvaliadorView) não muda.
   ============================================================ */

import { motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { SITE_METRICS } from "@/content/site-metrics";
import { useLanguage } from "@/context/LanguageContext";
import { EASE, Lines, Reveal, ScrollWords, useReducedMotionSafe } from "@/components/motion/Scroll";
import { ContactFinale, FaqSection, Mark, type } from "@/components/redesign/Sections";
import { cn } from "@/lib/utils";

/** Categorias e pesos reais do Avaliador (ver docs/avaliador-metodologia.md). */
const AUDIT_CATEGORIES = [
  { pt: "Segurança e base", en: "Security & basics", weight: 18 },
  { pt: "SEO técnico", en: "Technical SEO", weight: 18 },
  { pt: "Mobile e usabilidade", en: "Mobile & usability", weight: 14 },
  { pt: "Desempenho (Google PageSpeed)", en: "Performance (Google PageSpeed)", weight: 14 },
  { pt: "Acessibilidade básica", en: "Basic accessibility", weight: 12 },
  { pt: "Conteúdo e conversão", en: "Content & conversion", weight: 12 },
  { pt: "Peso da página", en: "Page weight", weight: 12 },
] as const;

const COPY = {
  pt: {
    steps: [
      ["Escreva o endereço", "O do seu site, ou o de um concorrente."],
      ["O Avaliador analisa", "Lê a página como o Google e mede a velocidade no PageSpeed."],
      ["Receba a nota", "Com os problemas ordenados por prioridade e o PDF para guardar."],
    ],
    stepsLabel: "Como funciona",
    pinEyebrow: "Exemplo real",
    pinTitle: (n: number) => [`Este site teve ${n}.`, "Eu também tenho", "trabalho a fazer."],
    pinSub: "O relatório mostra primeiro o que conta mais. Estes são os tipos de problema que aparecem:",
    issues: [
      ["Alta", "A página demora a mostrar o conteúdo principal no telemóvel"],
      ["Alta", "Falta a descrição que aparece nos resultados do Google"],
      ["Média", "Imagens sem texto alternativo"],
      ["Baixa", "Falta a política de privacidade no rodapé"],
    ],
    pinNote: (date: string) =>
      `Nota deste site no Avaliador, medida a ${date}. Os problemas acima são exemplos de tipos, não o relatório desse dia.`,
    of: "de 100",
    weightsTitle: ["O que o", "Avaliador mede."],
    weightsSub: "Sete áreas, com o peso que cada uma tem na nota final.",
    weight: "peso",
    statement: "Uma nota baixa não é uma sentença. É uma lista de tarefas. A maioria dos problemas resolve-se em dias, não em meses.",
    statementLabel: "Sobre a nota",
    faqTitle: ["Sobre o", "Avaliador"],
    faq: [
      ["É mesmo grátis?", "Sim. Não pede email para ver o resultado. O PDF pode ser descarregado logo; o email só é usado se pedir que lho envie."],
      ["Guardam o meu relatório?", "Não fica em nenhuma base de dados. O resultado fica em memória no servidor durante uma hora, para gerar o PDF sem voltar a analisar, e depois é apagado."],
      ["Porque é que a nota muda entre medições?", "A velocidade vem do Google PageSpeed, que varia um pouco de medição para medição. Por isso cada número tem a data."],
      ["Posso avaliar o site de um concorrente?", "Pode, e pode comparar os dois lado a lado com a opção de comparar."],
    ],
    contact: ["Quer que eu", "corrija isto?"],
  },
  en: {
    steps: [
      ["Enter the address", "Your site's, or a competitor's."],
      ["The Evaluator checks it", "It reads the page like Google and measures speed with PageSpeed."],
      ["Get the score", "With problems ordered by priority and a PDF to keep."],
    ],
    stepsLabel: "How it works",
    pinEyebrow: "A real example",
    pinTitle: (n: number) => [`This site scored ${n}.`, "I have work", "to do too."],
    pinSub: "The report shows what matters most first. These are the kinds of problem it finds:",
    issues: [
      ["High", "The page takes long to show its main content on mobile"],
      ["High", "Missing the description shown in Google results"],
      ["Medium", "Images without alternative text"],
      ["Low", "No privacy policy in the footer"],
    ],
    pinNote: (date: string) =>
      `This site's score in the Evaluator, measured on ${date}. The problems above are example types, not that day's report.`,
    of: "out of 100",
    weightsTitle: ["What the", "Evaluator measures."],
    weightsSub: "Seven areas, with the weight each one has in the final score.",
    weight: "weight",
    statement: "A low score is not a verdict. It is a to-do list. Most problems are fixed in days, not months.",
    statementLabel: "About the score",
    faqTitle: ["About the", "Evaluator"],
    faq: [
      ["Is it really free?", "Yes. No email is needed to see the result. The PDF can be downloaded right away; your email is only used if you ask me to send it."],
      ["Do you keep my report?", "It is not stored in any database. The result stays in the server memory for one hour, so the PDF can be made without re-running the check, and is then deleted."],
      ["Why does the score change between runs?", "Speed comes from Google PageSpeed, which varies a little from run to run. That is why every number has a date."],
      ["Can I check a competitor's site?", "Yes, and you can compare both side by side with the compare option."],
    ],
    contact: ["Want me to", "fix this?"],
  },
};

const SEVERITY = ["bg-[#ff8a65] text-[#0b0b0c]", "bg-[#ff8a65] text-[#0b0b0c]", "bg-highlight text-accent-ink", "bg-line text-ink"];

export function AvaliadorExplainer() {
  const { isEnglish } = useLanguage();
  const c = isEnglish ? COPY.en : COPY.pt;
  const site = SITE_METRICS.site;

  return (
    <div className="overflow-x-clip" data-hide-print>
      {/* 3 passos */}
      <section aria-label={c.stepsLabel} className="px-[var(--gutter)] pb-[clamp(5rem,3rem+7vw,10rem)]">
        <ol className="m-0 grid list-none gap-5 p-0 md:grid-cols-3">
          {c.steps.map(([title, text], i) => (
            <Reveal as="li" key={title} index={i} className="rounded-[24px] border border-line bg-surface p-7">
              <span className="font-heading text-[2.5rem] leading-none font-bold tracking-[-0.05em] text-ink">{i + 1}</span>
              <h2 className="m-0 mt-4 font-heading text-xl font-semibold tracking-[-0.02em] text-ink">{title}</h2>
              <p className="m-0 mt-1.5 text-muted">{text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Momento forte: a nota sobe */}
      {site && <ScorePin score={site.overall} date={site.measuredAt} c={c} />}

      {/* As 7 áreas */}
      <section aria-labelledby="areas-titulo" className="px-[var(--gutter)] py-[clamp(5rem,3rem+7vw,10rem)]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <Lines id="areas-titulo" className={cn(type.h2, "max-w-[15ch]")} lines={[c.weightsTitle[0], <Mark key="m">{c.weightsTitle[1]}</Mark>]} />
          <Reveal as="p" className={type.sub}>
            {c.weightsSub}
          </Reveal>
        </div>
        <WeightBars isEnglish={isEnglish} weightLabel={c.weight} />
      </section>

      {/* Frase */}
      <section aria-label={c.statementLabel} className="px-[var(--gutter)] pb-[clamp(3rem,2rem+4vw,6rem)]">
        <ScrollWords text={c.statement} className={type.statement} />
      </section>

      <FaqSection id="sobre-avaliador" title={c.faqTitle} items={c.faq as unknown as readonly (readonly [string, string])[]} />

      <ContactFinale lineA={c.contact[0]} lineB={c.contact[1]} />
    </div>
  );
}

type Copy = (typeof COPY)["pt"] | (typeof COPY)["en"];

/** Barras do peso de cada área. Observa-se a lista (as barras começam com largura 0). */
function WeightBars({ isEnglish, weightLabel }: { isEnglish: boolean; weightLabel: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <ul ref={ref} className="m-0 mt-12 grid max-w-[680px] list-none gap-4 p-0">
      {AUDIT_CATEGORIES.map((cat, i) => (
        <li key={cat.pt}>
          <div className="mb-1.5 flex justify-between gap-4 text-[0.9375rem] text-ink">
            <span>{isEnglish ? cat.en : cat.pt}</span>
            <span className="font-mono text-muted">
              {weightLabel} {cat.weight}%
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
            <motion.div
              className="anim-reveal h-full origin-left rounded-full bg-highlight"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: inView ? cat.weight / 18 : 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: i * 0.09 }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Versão com pin (≥ 768 px, sem reduced motion) e versão estática; o CSS escolhe qual se vê. */
function ScorePin(props: { score: number; date: string; c: Copy }) {
  return (
    <>
      <div className="pin-only">
        <ScoreBlock {...props} pinned />
      </div>
      <div className="pin-fallback">
        <ScoreBlock {...props} pinned={false} />
      </div>
    </>
  );
}

function ScoreBlock({ score, date, c, pinned }: { score: number; date: string; c: Copy; pinned: boolean }) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLElement>(null);
  const titleId = pinned ? "nota-titulo" : "nota-titulo-m";
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section
      ref={ref}
      aria-labelledby={titleId}
      className={cn("dark relative bg-[var(--code-bg)] text-ink", pinned ? "h-[260vh]" : "py-16")}
    >
      <div
        className={cn(
          "grid items-center gap-[clamp(2rem,5vw,6rem)] px-[var(--gutter)] md:grid-cols-[5fr_6fr]",
          pinned && "sticky top-[var(--header-h)] h-[calc(100svh-var(--header-h))]"
        )}
      >
        <Ring score={score} progress={scrollYProgress} still={!pinned || reduce} of={c.of} />
        <div>
          <p className={type.eyebrow}>{c.pinEyebrow}</p>
          <Lines
            id={titleId}
            className="m-0 mt-4 font-heading text-[clamp(2rem,1.4rem+2.4vw,3.5rem)] leading-[1] font-semibold tracking-[-0.04em] text-ink"
            lines={c.pinTitle(score)}
          />
          <p className="m-0 mt-5 max-w-[46ch] text-muted">{c.pinSub}</p>
          <ul className="m-0 mt-6 list-none p-0">
            {c.issues.map(([level, text], i) => (
              <Issue key={text} index={i} level={level} text={text} progress={scrollYProgress} still={!pinned || reduce} />
            ))}
          </ul>
          <p className="m-0 mt-5 max-w-[52ch] text-[0.8125rem] text-muted">{c.pinNote(date)}</p>
        </div>
      </div>
    </section>
  );
}

function Ring({ score, progress, still, of }: { score: number; progress: MotionValue<number>; still: boolean; of: string }) {
  // O anel enche até à nota nos primeiros 60% do pin.
  const fill = useTransform(progress, [0, 0.6], [0, score / 100]);
  const value = useTransform(progress, [0, 0.6], [0, score]);
  const rounded = useTransform(value, (v) => String(Math.round(v)));
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]" role="img" aria-label={`${score} ${of}`}>
      <svg viewBox="0 0 220 220" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="110" cy="110" r="96" fill="none" strokeWidth="10" className="stroke-line" />
        <motion.circle
          cx="110"
          cy="110"
          r="96"
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          className="stroke-highlight"
          style={{ pathLength: still ? score / 100 : fill }}
        />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center" aria-hidden="true">
        <motion.span className="font-heading text-[clamp(5rem,3rem+6vw,8rem)] leading-none font-bold tracking-[-0.06em] text-ink">
          {still ? String(score) : rounded}
        </motion.span>
        <span className="font-mono text-sm text-muted">{of}</span>
      </div>
    </div>
  );
}

function Issue({
  index,
  level,
  text,
  progress,
  still,
}: {
  index: number;
  level: string;
  text: string;
  progress: MotionValue<number>;
  still: boolean;
}) {
  const start = 0.25 + index * 0.12;
  const opacity = useTransform(progress, [start, start + 0.08], [0, 1]);
  const y = useTransform(progress, [start, start + 0.08], [16, 0]);
  return (
    <motion.li style={still ? undefined : { opacity, y }} className="anim-reveal flex gap-4 border-b border-line py-3.5 text-ink">
      <span className={cn("h-fit rounded px-2 py-0.5 font-mono text-xs whitespace-nowrap", SEVERITY[index])}>{level}</span>
      <span>{text}</span>
    </motion.li>
  );
}
