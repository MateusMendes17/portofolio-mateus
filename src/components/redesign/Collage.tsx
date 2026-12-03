"use client";

/* ============================================================
   Visuais do topo das páginas interiores (redesign):
   - ProjectCollage: capturas reais de projetos em leque, com
     cartões a flutuar por cima;
   - ScoreCard: cartão de relatório com números medidos deste site.
   Decorativos para leitores de ecrã quando a informação já está
   no texto ao lado.
   ============================================================ */

import Image from "next/image";
import type { ReactNode } from "react";
import { PROJECTS } from "@/content/projects";
import { SITE_METRICS } from "@/content/site-metrics";
import { useLanguage } from "@/context/LanguageContext";
import { Drift } from "@/components/motion/Scroll";
import { cn } from "@/lib/utils";

/** Posições do leque (até 4 capturas), de trás para a frente. */
const SLOTS = [
  "top-[2%] left-[2%] w-[58%] -rotate-[7deg]",
  "top-[0%] right-[0%] w-[56%] rotate-[6deg]",
  "bottom-[4%] left-[8%] w-[54%] rotate-[3deg]",
  "bottom-[0%] right-[6%] w-[58%] -rotate-[3deg]",
];

export function ProjectCollage({ slugs, children }: { slugs: string[]; children?: ReactNode }) {
  const projects = slugs.map((s) => PROJECTS.find((p) => p.slug === s)).filter((p): p is (typeof PROJECTS)[number] => Boolean(p));
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-[5/4] w-full max-w-[620px]">
      {projects.slice(0, SLOTS.length).map((project, i) => (
        <Drift key={project.slug} distance={10 + i * 8} className={cn("absolute", SLOTS[i].split(" ").filter((c) => !c.includes("rotate")).join(" "))}>
          <div
            className={cn(
              "overflow-hidden rounded-[14px] border border-line bg-surface shadow-[0_30px_60px_-30px_rgb(11_11_12/0.45)]",
              SLOTS[i].split(" ").filter((c) => c.includes("rotate")).join(" ")
            )}
          >
            <div className="flex items-center gap-1 border-b border-line px-2.5 py-2">
              <i className="size-2 rounded-full bg-line" />
              <i className="size-2 rounded-full bg-line" />
              <i className="size-2 rounded-full bg-line" />
            </div>
            <Image
              src={project.cover.src}
              width={project.cover.width}
              height={project.cover.height}
              sizes="(min-width: 1024px) 22vw, 50vw"
              priority={i === projects.length - 1}
              alt=""
              className="block h-auto w-full"
            />
          </div>
        </Drift>
      ))}
      {children}
    </div>
  );
}

/** Cartão a flutuar por cima de um visual. `className` posiciona-o. */
export function FloatChip({ children, className, dark = false, delay = 0 }: { children: ReactNode; className?: string; dark?: boolean; delay?: number }) {
  return (
    <div className={cn("absolute", className)}>
      <div
        className={cn(
          "rd-float rounded-[18px] px-4 py-3 shadow-[0_20px_40px_-22px_rgb(11_11_12/0.5)]",
          dark ? "bg-ink text-bg" : "border border-line bg-surface text-ink"
        )}
        style={{ animationDelay: `${-delay}s` }}
      >
        {children}
      </div>
    </div>
  );
}

/** Médias reais dos projetos medidos (Avaliador e desempenho móvel) e a data. */
export function useProjectAverages() {
  const ms = PROJECTS.map((p) => SITE_METRICS[p.slug]).filter(Boolean);
  const avg = (vals: (number | null)[]) => {
    const v = vals.filter((x): x is number => x != null);
    return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null;
  };
  return {
    overall: avg(ms.map((m) => m.overall)),
    performance: avg(ms.map((m) => m.performance)),
    date: [...new Set(ms.map((m) => m.measuredAt))].join(", "),
  };
}

/** Cartão de relatório com os números medidos deste site (SITE_METRICS.site). */
export function ScoreCard() {
  const { isEnglish } = useLanguage();
  const m = SITE_METRICS.site;
  if (!m) return null;
  const rows = [
    [isEnglish ? "Mobile performance" : "Desempenho móvel", m.performance],
    [isEnglish ? "Accessibility" : "Acessibilidade", m.accessibility],
    [isEnglish ? "Best practices" : "Boas práticas", m.bestPractices],
    ["SEO", m.seo],
  ] as const;
  const r = 44;
  const len = 2 * Math.PI * r;
  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div className="rotate-[2deg] rounded-[24px] border border-line bg-surface p-6 shadow-[0_40px_80px_-40px_rgb(11_11_12/0.45)] sm:p-7">
        <div className="flex items-center gap-5">
          <div className="relative size-[104px] shrink-0">
            <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
              <circle cx="50" cy="50" r={r} fill="none" strokeWidth="8" className="stroke-line" />
              <circle
                cx="50"
                cy="50"
                r={r}
                fill="none"
                strokeWidth="8"
                strokeLinecap="round"
                className="stroke-highlight"
                strokeDasharray={len}
                strokeDashoffset={len * (1 - m.overall / 100)}
              />
            </svg>
            <span className="absolute inset-0 grid place-content-center font-heading text-3xl font-bold tracking-[-0.05em] text-ink">{m.overall}</span>
          </div>
          <div>
            <p className="m-0 font-mono text-xs text-muted">{isEnglish ? "Overall score" : "Nota geral"}</p>
            <p className="m-0 mt-1 font-heading text-xl font-semibold tracking-[-0.02em] text-ink">{m.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</p>
            <p className="m-0 mt-1 text-xs text-muted">{isEnglish ? `Measured on ${m.measuredAt}` : `Medido a ${m.measuredAt}`}</p>
          </div>
        </div>
        <ul className="m-0 mt-6 grid list-none gap-3 p-0">
          {rows.map(([label, value]) =>
            value == null ? null : (
              <li key={label}>
                <div className="mb-1 flex justify-between text-sm text-ink">
                  <span>{label}</span>
                  <span className="font-mono">{value}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-line">
                  <div className="h-full origin-left rounded-full bg-highlight" style={{ transform: `scaleX(${value / 100})` }} />
                </div>
              </li>
            )
          )}
        </ul>
      </div>
      <FloatChip className="-bottom-5 -left-3 sm:-left-8" dark delay={1}>
        <span className="text-sm font-semibold">
          <span className="text-highlight">✓</span> {isEnglish ? "Free · no sign-up" : "Grátis · sem registo"}
        </span>
      </FloatChip>
      <FloatChip className="-top-5 right-2 sm:-right-6" delay={3}>
        <span className="text-sm font-semibold">{isEnglish ? "PDF report included" : "Relatório em PDF"}</span>
      </FloatChip>
    </div>
  );
}
