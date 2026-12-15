"use client";

/* ============================================================
   Projetos do redesign "super clean" (design/redesign-clean/projetos.html):
   números a contar, filtros com indicador que desliza e uma fila por
   projeto com a imagem a revelar-se e as medições reais.
   ============================================================ */

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { PROJECTS, type ProjectCategory } from "@/content/projects";
import { SITE_METRICS } from "@/content/site-metrics";
import { useLanguage } from "@/context/LanguageContext";
import { projectCategoryLabel } from "@/lib/projectCategory";
import { ContactEnd } from "@/components/clean/Blocks";
import { Lines } from "@/components/clean/Text";
import { Count, Tabs } from "@/components/clean/Widgets";

type Filter = "all" | ProjectCategory;

const COPY = {
  pt: {
    eyebrow: `${PROJECTS.length} projetos publicados`,
    title: ["Sites a sério,", "medidos."],
    lead: "Marcas fictícias, decisões reais. Cada projeto mostra os números medidos, mesmo quando não são perfeitos.",
    filterLabel: "Filtrar por tipo",
    all: "Todos",
    showing: (n: number) => `A mostrar ${n} projeto${n === 1 ? "" : "s"}`,
    scores: ["Avaliador", "Desempenho", "SEO"],
    caseStudy: "Ver o caso",
    stats: ["sites publicados", "média no Avaliador", "média de desempenho no telemóvel"],
    measured: (d: string) => `Medições de ${d} com o Avaliador e o Google PageSpeed (mobile). Projetos-conceito com marcas fictícias.`,
    contact: ["Quer um site", "assim?"] as [string, string],
  },
  en: {
    eyebrow: `${PROJECTS.length} published projects`,
    title: ["Real websites,", "measured."],
    lead: "Fictional brands, real decisions. Every project shows its measured numbers, even when they are not perfect.",
    filterLabel: "Filter by type",
    all: "All",
    showing: (n: number) => `Showing ${n} project${n === 1 ? "" : "s"}`,
    scores: ["Checker", "Performance", "SEO"],
    caseStudy: "See the case",
    stats: ["published sites", "average Checker score", "average mobile performance"],
    measured: (d: string) => `Measured on ${d} with the Website Checker and Google PageSpeed (mobile). Concept projects with fictional brands.`,
    contact: ["Want a site", "like this?"] as [string, string],
  },
};

const avg = (xs: (number | null | undefined)[]) => {
  const v = xs.filter((x): x is number => typeof x === "number");
  return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : 0;
};

export function ProjetosView() {
  const { isEnglish, t } = useLanguage();
  const c = isEnglish ? COPY.en : COPY.pt;
  const [filter, setFilter] = useState<Filter>("all");
  const studies = t.projectDetail.studies as Record<string, { sector: string; location: string }>;

  const filters = useMemo(() => {
    const cats: ProjectCategory[] = [];
    PROJECTS.forEach((p) => {
      if (!cats.includes(p.category)) cats.push(p.category);
    });
    return [{ id: "all" as Filter, label: c.all }, ...cats.map((cat) => ({ id: cat as Filter, label: projectCategoryLabel(cat, t) }))];
  }, [c.all, t]);

  const metrics = PROJECTS.map((p) => SITE_METRICS[p.slug]);
  const date = metrics.find(Boolean)?.measuredAt ?? "";
  const visible = PROJECTS.filter((p) => filter === "all" || p.category === filter);

  return (
    <div className="cl">
      <section className="page-hero wrap" data-load>
        <p className="kicker rv">{c.eyebrow}</p>
        <Lines as="h1" lines={c.title} />
        <p className="lead rv" style={{ ["--i" as string]: 3 }}>
          {c.lead}
        </p>
        <div className="stats rv" style={{ ["--i" as string]: 4, marginTop: "3.5rem" }}>
          <div className="stat">
            <b>
              <Count value={PROJECTS.length} />
            </b>
            <span>{c.stats[0]}</span>
          </div>
          <div className="stat">
            <b>
              <Count value={avg(metrics.map((m) => m?.overall))} />
            </b>
            <span>{c.stats[1]}</span>
          </div>
          <div className="stat">
            <b>
              <Count value={avg(metrics.map((m) => m?.performance))} />
            </b>
            <span>{c.stats[2]}</span>
          </div>
        </div>
        {date ? (
          <p className="disc rv" style={{ ["--i" as string]: 4 }}>
            {c.measured(date)}
          </p>
        ) : null}
        <div
          className="rv"
          style={{ ["--i" as string]: 5, marginTop: "3.5rem", display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}
        >
          <Tabs items={filters} value={filter} onChange={setFilter} label={c.filterLabel} />
          <span className="muted" aria-live="polite" style={{ fontSize: ".875rem" }}>
            {c.showing(visible.length)}
          </span>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: "2rem" }}>
        <div className="plist" key={filter}>
          {visible.map((p) => {
            const i = PROJECTS.indexOf(p);
            const m = SITE_METRICS[p.slug];
            const s = studies[p.slug];
            const nums: [number | null | undefined, string][] = [
              [m?.overall, c.scores[0]],
              [m?.performance, c.scores[1]],
              [m?.seo, c.scores[2]],
            ];
            return (
              <Link key={p.slug} className="prow" href={`/projetos/${p.slug}`}>
                <div className="pimg wipe">
                  <Image src={p.cover.src} alt="" width={p.cover.width} height={p.cover.height} sizes="(max-width: 800px) 100vw, 640px" />
                </div>
                <div className="pinfo">
                  <p className="idx rv">
                    {String(i + 1).padStart(2, "0")}
                    {s ? ` · ${s.sector} · ${s.location}` : ""}
                  </p>
                  <Lines lines={[p.name]} />
                  <p className="kind rv">{projectCategoryLabel(p.category, t)}</p>
                  <div className="nums rv">
                    {nums.map(([v, label]) =>
                      typeof v === "number" ? (
                        <div key={label}>
                          <b>
                            <Count value={v} />
                          </b>
                          <span>{label}</span>
                        </div>
                      ) : null
                    )}
                  </div>
                  <span className="go link rv">{c.caseStudy}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <ContactEnd lines={c.contact} />
    </div>
  );
}
