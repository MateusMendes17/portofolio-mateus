"use client";

/* ============================================================
   /projetos (redesign): todos os projetos, um por "momento", com
   janela de browser, setor, resumo e três números medidos que contam
   ao entrar. Filtros por tipo. Sem pin nesta página.
   ============================================================ */

import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import { PROJECTS, type ProjectCategory } from "@/content/projects";
import { SITE_METRICS } from "@/content/site-metrics";
import { useLanguage } from "@/context/LanguageContext";
import { projectCategoryLabel } from "@/lib/projectCategory";
import { Counter, Lines, ParallaxImage, Reveal } from "@/components/motion/Scroll";
import { ContactFinale, Mark, Statement, btn, type } from "@/components/redesign/Sections";
import { FloatChip, ProjectCollage, useProjectAverages } from "@/components/redesign/Collage";
import { cn } from "@/lib/utils";

type Filter = "all" | ProjectCategory;

const COPY = {
  pt: {
    eyebrow: `${PROJECTS.length} projetos publicados`,
    title: ["Sites a sério,", "medidos."],
    lead: "Marcas fictícias, decisões reais: estrutura, textos, interação e código. Cada projeto mostra os números medidos, mesmo quando não são perfeitos.",
    filterLabel: "Filtrar por tipo",
    all: "Todos",
    showing: (n: number) => `A mostrar ${n} projeto${n === 1 ? "" : "s"}`,
    scores: ["Avaliador", "Desempenho móvel", "SEO"],
    caseStudy: "Ver o caso",
    openSite: "Abrir site",
    openSiteAria: (name: string) => `Abrir o site ${name} (abre noutro separador)`,
    measured: (date: string) =>
      `Medições: Avaliador de Sites e Google PageSpeed (mobile), ${date}. Projetos-conceito com marcas fictícias; o código está no GitHub.`,
    contact: ["Quer um site", "assim?"],
    statSites: "sites publicados",
    statOverall: "média no Avaliador",
    statPerf: "média de desempenho no telemóvel",
    statNote: (date: string) => `Médias das medições de ${date} (Avaliador e Google PageSpeed, mobile).`,
    chipCode: (n: number, total: number) => `${n} de ${total} com código aberto no GitHub`,
  },
  en: {
    eyebrow: `${PROJECTS.length} published projects`,
    title: ["Real websites,", "measured."],
    lead: "Fictional brands, real decisions: structure, copy, interaction and code. Every project shows its measured numbers, even when they are not perfect.",
    filterLabel: "Filter by type",
    all: "All",
    showing: (n: number) => `Showing ${n} project${n === 1 ? "" : "s"}`,
    scores: ["Evaluator", "Mobile performance", "SEO"],
    caseStudy: "See the case",
    openSite: "Open site",
    openSiteAria: (name: string) => `Open the ${name} site (opens in a new tab)`,
    measured: (date: string) =>
      `Measurements: Site Evaluator and Google PageSpeed (mobile), ${date}. Concept projects with fictional brands; the code is on GitHub.`,
    contact: ["Want a site", "like this?"],
    statSites: "published sites",
    statOverall: "average Evaluator score",
    statPerf: "average mobile performance",
    statNote: (date: string) => `Averages of the measurements from ${date} (Evaluator and Google PageSpeed, mobile).`,
    chipCode: (n: number, total: number) => `${n} of ${total} with open code on GitHub`,
  },
};

export function ProjetosView() {
  const { isEnglish, t } = useLanguage();
  const c = isEnglish ? COPY.en : COPY.pt;
  const [filter, setFilter] = useState<Filter>("all");
  const averages = useProjectAverages();

  const categories = useMemo(() => {
    const seen = new Map<ProjectCategory, number>();
    PROJECTS.forEach((p) => seen.set(p.category, (seen.get(p.category) ?? 0) + 1));
    return [...seen.entries()];
  }, []);
  const visible = PROJECTS.filter((p) => filter === "all" || p.category === filter);
  const dates = [...new Set(PROJECTS.map((p) => SITE_METRICS[p.slug]?.measuredAt).filter(Boolean))].join(", ");
  const filters = [
    ["all", c.all, PROJECTS.length] as const,
    ...categories.map(([cat, n]) => [cat, projectCategoryLabel(cat, t), n] as const),
  ];

  return (
    <div className="overflow-x-clip">
      {/* Topo: texto, números reais e colagem de capturas */}
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="rd-hero-bg">
          <div className="rd-hero-grid absolute inset-0" />
          <div className="pointer-events-none absolute top-[5%] right-[-12%] size-[min(70vw,680px)] rd-glow opacity-20" />
        </div>
        <div className="mx-auto grid max-w-[1320px] items-center gap-x-12 gap-y-14 px-[var(--gutter)] pt-[clamp(2.5rem,1.5rem+4vw,5.5rem)] pb-[clamp(2rem,1.5rem+2vw,3.5rem)] lg:grid-cols-[1fr_1.05fr]">
          <div>
            <Reveal onLoad as="p" className="m-0 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-sm text-muted">
              <span className="home-dot" aria-hidden="true" />
              {c.eyebrow}
            </Reveal>
            <Lines onLoad as="h1" className={cn(type.h1, "mt-6 max-w-[14ch]")} lines={[c.title[0], <Mark key="m">{c.title[1]}</Mark>]} />
            <Reveal onLoad delay={0.3} as="p" className={cn(type.lead, "mt-6")}>
              {c.lead}
            </Reveal>
            {/* Números reais (médias das medições) */}
            <Reveal onLoad delay={0.36}>
              <dl className="m-0 mt-8 grid max-w-[520px] grid-cols-3 gap-4">
                {[
                  [String(PROJECTS.length), c.statSites],
                  [averages.overall != null ? String(averages.overall) : "—", c.statOverall],
                  [averages.performance != null ? String(averages.performance) : "—", c.statPerf],
                ].map(([value, label]) => (
                  <div key={label} className="flex flex-col-reverse justify-end border-t-[1.5px] border-ink pt-3">
                    <dt className="mt-1 text-[0.8125rem] leading-snug text-muted">{label}</dt>
                    <dd className="m-0 font-heading text-[2.25rem] leading-none font-bold tracking-[-0.05em] text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="m-0 mt-3 text-xs text-muted">{c.statNote(averages.date)}</p>
            </Reveal>
            <Reveal onLoad delay={0.44} className="mt-8">
              <div role="group" aria-label={c.filterLabel} className="flex flex-wrap gap-2">
                {filters.map(([value, label, n]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={filter === value}
                    onClick={() => setFilter(value)}
                    className={cn(
                      "min-h-11 cursor-pointer rounded-full border-[1.5px] border-ink px-4 text-[0.9375rem] font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]",
                      filter === value ? "bg-ink text-bg" : "bg-transparent text-ink hover:bg-highlight hover:text-accent-ink"
                    )}
                  >
                    {label}
                    <span className="ml-1.5 font-medium opacity-60">{n}</span>
                  </button>
                ))}
              </div>
            </Reveal>
            <p className="m-0 mt-3 text-sm text-muted" aria-live="polite">
              {c.showing(visible.length)}
            </p>
          </div>
          <div className="rd-rise" style={{ "--d": "250ms" } as CSSProperties}>
            <ProjectCollage slugs={["lumina", "dentilusa", "torra-lusa", "aqualis"]}>
              <FloatChip className="bottom-[8%] left-[-2%]" delay={1}>
                <p className="m-0 text-xs text-muted">{c.statOverall}</p>
                <p className="m-0 font-heading text-3xl leading-none font-bold tracking-[-0.05em]">
                  {averages.overall}
                  <small className="ml-0.5 text-sm font-semibold tracking-normal text-muted">/100</small>
                </p>
              </FloatChip>
              <FloatChip className="top-[4%] left-[30%]" dark delay={3}>
                <span className="text-sm font-semibold">
                  <span className="text-highlight">✓</span> {c.chipCode(PROJECTS.filter((p) => p.repoUrl).length, PROJECTS.length)}
                </span>
              </FloatChip>
            </ProjectCollage>
          </div>
        </div>
      </section>

      {/* Lista */}
      <section aria-label={t.projects.grid.index} className="px-[var(--gutter)] pt-[clamp(3rem,2rem+3vw,5rem)] pb-[clamp(5rem,3rem+7vw,10rem)]">
        <ul className="m-0 grid list-none gap-[clamp(4rem,3rem+4vw,8rem)] p-0">
          {visible.map((project, i) => {
            const study = t.projectDetail.studies[project.slug as keyof typeof t.projectDetail.studies];
            const m = SITE_METRICS[project.slug];
            const even = i % 2 === 1;
            const index = PROJECTS.indexOf(project) + 1;
            return (
              <li key={project.slug} className="grid items-center gap-[clamp(1.5rem,4vw,4.5rem)] md:grid-cols-[7fr_5fr]">
                <Reveal x={even ? 40 : -40} y={0} className={cn(even && "md:order-2")}>
                  <Link
                    href={`/projetos/${project.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="group block overflow-hidden rounded-[18px] border border-line bg-surface shadow-[0_40px_80px_-40px_rgb(11_11_12/0.3)]"
                  >
                    <span className="flex items-center gap-1.5 border-b border-line px-3.5 py-3">
                      <i className="size-[11px] rounded-full bg-line" />
                      <i className="size-[11px] rounded-full bg-line" />
                      <i className="size-[11px] rounded-full bg-line" />
                      <b className="ml-3 truncate font-mono text-[0.8125rem] font-medium text-muted">
                        {project.liveUrl.replace(/^https?:\/\//, "")}
                      </b>
                    </span>
                    <ParallaxImage
                      src={project.cover.src}
                      width={project.cover.width}
                      height={project.cover.height}
                      alt=""
                      sizes="(min-width: 768px) 56vw, 100vw"
                      className="aspect-[16/10]"
                      imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                      priority={i === 0}
                    />
                  </Link>
                </Reveal>
                <div>
                  <Reveal as="p" className="m-0 font-mono text-sm text-muted">
                    {String(index).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
                    {study && ` · ${study.sector} · ${study.location}`}
                  </Reveal>
                  <Lines
                    lines={[project.name]}
                    className="m-0 mt-3 font-heading text-[clamp(2.25rem,1.5rem+3vw,4rem)] leading-[0.95] font-semibold tracking-[-0.045em] text-ink"
                  />
                  <Reveal as="p" className="m-0 mt-3 font-semibold text-ink">
                    {study?.format ?? projectCategoryLabel(project.category, t)}
                  </Reveal>
                  {study && (
                    <Reveal as="p" className="m-0 mt-3 max-w-[44ch] text-muted">
                      {study.summary}
                    </Reveal>
                  )}
                  {m && (
                    <Reveal>
                      <dl className="m-0 mt-6 flex flex-wrap gap-6">
                        {[m.overall, m.performance, m.seo].map((value, k) =>
                          value == null ? null : (
                            <div key={c.scores[k]} className="flex min-w-[7rem] flex-col-reverse border-t-[1.5px] border-ink pt-2.5">
                              <dt className="mt-1 text-[0.8125rem] text-muted">{c.scores[k]}</dt>
                              <dd className="m-0 font-heading text-[2rem] leading-none font-bold tracking-[-0.04em] text-ink">
                                <Counter value={value} />
                              </dd>
                            </div>
                          )
                        )}
                      </dl>
                    </Reveal>
                  )}
                  <Reveal className="mt-7 flex flex-wrap gap-2.5">
                    <Link href={`/projetos/${project.slug}`} className={cn(btn.primary, "min-h-[46px] px-5 text-[0.9375rem]")}>
                      {c.caseStudy}
                      <span className="sr-only">: {project.name}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={c.openSiteAria(project.name)}
                      className={cn(btn.line, "min-h-[46px] px-5 text-[0.9375rem] text-ink")}
                    >
                      {c.openSite} <span aria-hidden="true">↗</span>
                    </a>
                  </Reveal>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="m-0 mt-16 text-[0.8125rem] text-muted">{c.measured(dates)}</p>
      </section>

      <Statement pt="Cada projeto começou com a mesma pergunta: o que é que o cliente deste negócio precisa de encontrar, e em quantos segundos? O design veio depois da resposta." en="Every project started with the same question: what does this business’s customer need to find, and in how many seconds? The design came after the answer." />
      <ContactFinale lineA={c.contact[0]} lineB={c.contact[1]} />
    </div>
  );
}
