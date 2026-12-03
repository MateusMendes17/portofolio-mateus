"use client";

/* ============================================================
   Momento forte da home (pin + scrub, só ≥ 768 px e sem reduced
   motion): a página da Cota Zero desliza dentro de uma janela de
   browser enquanto trocam três números medidos. Abaixo de 768 px,
   ou com reduced motion, fica uma versão empilhada sem pin.
   ============================================================ */

import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { SITE_METRICS } from "@/content/site-metrics";
import { useLanguage } from "@/context/LanguageContext";
import { Lines } from "@/components/motion/Scroll";
import { type } from "./Sections";

const SLUG = "cota-zero";
const LONG = { src: "/projetos/cota-zero/long.webp", width: 960, height: 4213 };

function useClaims() {
  const { isEnglish } = useLanguage();
  const m = SITE_METRICS[SLUG];
  const lcp = m?.lcp ? (m.lcp / 1000).toFixed(1) : null;
  const claims = [
    lcp && {
      value: isEnglish ? lcp : lcp.replace(".", ","),
      unit: "s",
      text: isEnglish
        ? "Until the main content shows on a phone. Google recommends under 2.5 s."
        : "Até aparecer o conteúdo principal num telemóvel. O Google recomenda menos de 2,5 s.",
    },
    m?.seo != null && {
      value: String(m.seo),
      unit: "/100",
      text: isEnglish
        ? "Technical SEO in Lighthouse: Google understands the page straight away."
        : "SEO técnico no Lighthouse: o Google percebe a página à primeira.",
    },
    m?.performance != null && {
      value: String(m.performance),
      unit: "/100",
      text: isEnglish
        ? "Performance on mobile, where most of your customers are."
        : "Desempenho no telemóvel, onde está a maioria dos seus clientes.",
    },
  ].filter(Boolean) as { value: string; unit: string; text: string }[];
  const source = isEnglish
    ? `Cota Zero (concept project). Google PageSpeed, mobile, measured on ${m?.measuredAt}.`
    : `Cota Zero (projeto-conceito). Google PageSpeed, mobile, medido a ${m?.measuredAt}.`;
  return { claims, source, isEnglish };
}

/** As duas versões vão no HTML; o CSS (.pin-only / .pin-fallback) escolhe: sem saltos depois de carregar. */
export function SitePin() {
  return (
    <>
      <div className="pin-only">
        <Pinned />
      </div>
      <div className="pin-fallback">
        <Stacked />
      </div>
    </>
  );
}

function Heading({ isEnglish, id }: { isEnglish: boolean; id: string }) {
  return (
    <>
      <p className={type.eyebrow}>{isEnglish ? "One of my sites, measured" : "Um site meu, medido"}</p>
      <Lines
        id={id}
        className="m-0 mt-4 max-w-[14ch] font-heading text-[clamp(1.75rem,1.2rem+1.8vw,3rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-ink"
        lines={isEnglish ? ["Don't take my", "word for it.", "See the numbers."] : ["Não confie na", "minha palavra.", "Veja os números."]}
      />
    </>
  );
}

function BrowserFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-line bg-surface shadow-[0_40px_80px_-40px_rgb(11_11_12/0.35)]">
      <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-3" aria-hidden="true">
        <i className="size-[11px] rounded-full bg-line" />
        <i className="size-[11px] rounded-full bg-line" />
        <i className="size-[11px] rounded-full bg-line" />
        <b className="ml-3 truncate font-mono text-[0.8125rem] font-medium text-muted">cota-zero.vercel.app</b>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">{children}</div>
    </div>
  );
}

function Pinned() {
  const ref = useRef<HTMLElement>(null);
  const { claims, source, isEnglish } = useClaims();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const scale = useTransform(p, [0, 0.2], [0.84, 1]);
  // A imagem tem 4213 px para 960 de largura; a janela mostra 16:10 (600 de 4213).
  const y = useTransform(p, [0.1, 0.95], ["0%", `-${(((LONG.height - 600) / LONG.height) * 100).toFixed(2)}%`]);

  return (
    <section ref={ref} aria-labelledby="medido-titulo" className="relative h-[350vh]">
      <div className="sticky top-[var(--header-h)] grid h-[calc(100svh-var(--header-h))] grid-cols-[5fr_7fr] items-center gap-[clamp(2rem,4vw,5rem)] px-[var(--gutter)]">
        <div>
          <Heading isEnglish={isEnglish} id="medido-titulo" />
          <div className="relative mt-10 h-56" aria-hidden="true">
            {claims.map((claim, i) => (
              <Claim key={claim.text} claim={claim} index={i} total={claims.length} progress={p} />
            ))}
          </div>
          <div className="mt-5 flex gap-1.5" aria-hidden="true">
            {claims.map((claim, i) => (
              <Tick key={claim.text} index={i} progress={p} />
            ))}
          </div>
          {/* Leitores de ecrã recebem os números como lista, sem depender do scroll. */}
          <ul className="sr-only">
            {claims.map((claim) => (
              <li key={claim.text}>
                {claim.value}
                {claim.unit}: {claim.text}
              </li>
            ))}
          </ul>
          <p className="m-0 mt-4 max-w-[44ch] text-[0.8125rem] text-muted">{source}</p>
        </div>
        <motion.div style={{ scale }}>
          <BrowserFrame>
            <motion.div className="absolute inset-x-0 top-0" style={{ y }}>
              <Image
                src={LONG.src}
                width={LONG.width}
                height={LONG.height}
                sizes="(min-width: 1320px) 720px, 58vw"
                alt={isEnglish ? "Full Cota Zero page" : "Página completa da Cota Zero"}
                className="h-auto w-full"
              />
            </motion.div>
          </BrowserFrame>
        </motion.div>
      </div>
    </section>
  );
}

function Claim({
  claim,
  index,
  total,
  progress,
}: {
  claim: { value: string; unit: string; text: string };
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = 0.1 + index * 0.3;
  const end = start + 0.3;
  const last = index === total - 1;
  const opacity = useTransform(progress, last ? [start, start + 0.06] : [start, start + 0.06, end - 0.06, end], last ? [0, 1] : [0, 1, 1, 0]);
  const y = useTransform(progress, last ? [start, start + 0.06] : [start, start + 0.06, end - 0.06, end], last ? [24, 0] : [24, 0, 0, -24]);
  return (
    <motion.div className="absolute inset-0" style={{ opacity, y }}>
      <p className="m-0 font-heading text-[clamp(3.5rem,2rem+5vw,6rem)] leading-none font-bold tracking-[-0.05em] text-ink">
        {claim.value}
        <small className="ml-1 text-[0.38em] tracking-[-0.02em]">{claim.unit}</small>
      </p>
      <p className="m-0 mt-2 max-w-[32ch] text-muted">{claim.text}</p>
    </motion.div>
  );
}

function Tick({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const start = 0.1 + index * 0.3;
  const scaleX = useTransform(progress, [start, start + 0.3], [0, 1]);
  return (
    <i className="block h-[3px] w-[34px] overflow-hidden rounded-full bg-line">
      <motion.b className="block h-full origin-left bg-ink" style={{ scaleX }} />
    </i>
  );
}

function Stacked() {
  const { claims, source, isEnglish } = useClaims();
  return (
    <section aria-labelledby="medido-titulo-m" className="px-[var(--gutter)] py-16 md:grid md:grid-cols-[5fr_7fr] md:items-center md:gap-12">
      <div>
        <Heading isEnglish={isEnglish} id="medido-titulo-m" />
        <ul className="m-0 mt-8 grid list-none gap-3 p-0">
          {claims.map((claim) => (
            <li key={claim.text} className="rounded-[20px] border border-line bg-surface p-5">
              <p className="m-0 font-heading text-[2.75rem] leading-none font-bold tracking-[-0.05em] text-ink">
                {claim.value}
                {claim.unit === "s" ? " s" : claim.unit}
              </p>
              <p className="m-0 mt-1.5 text-muted">{claim.text}</p>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-4 text-[0.8125rem] text-muted">{source}</p>
      </div>
      <div className="mt-8 md:mt-0">
        <BrowserFrame>
          <Image
            src="/projetos/cota-zero/cover.webp"
            width={960}
            height={600}
            sizes="(min-width: 768px) 58vw, 100vw"
            alt={isEnglish ? "Cota Zero home page" : "Página inicial da Cota Zero"}
            className="h-full w-full object-cover object-top"
          />
        </BrowserFrame>
      </div>
    </section>
  );
}
