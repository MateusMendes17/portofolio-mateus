"use client";

/* ============================================================
   Página de caso do redesign "super clean" (design/redesign-clean/caso-*.html):
   o site inteiro a deslizar dentro de uma janela, ficha, medições a contar,
   brief, decisões, construção, acessibilidade, próximo passo e navegação.
   ============================================================ */

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { PROJECTS, type Project } from "@/content/projects";
import type { Strings } from "@/content/strings/pt";
import { useLanguage } from "@/context/LanguageContext";
import { projectCategoryLabel } from "@/lib/projectCategory";
import { SITE_METRICS } from "@/content/site-metrics";
import { ContactEnd } from "@/components/clean/Blocks";
import { Lines, Roll } from "@/components/clean/Text";
import { Count } from "@/components/clean/Widgets";

interface ProjectDetailViewProps {
  project: Project;
  prevProject: Project | null;
  nextProject: Project | null;
}

type StudyKey = keyof Strings["projectDetail"]["studies"];

/** `código` entre crases nos textos dos casos passa a <code>. */
function rich(text: string): ReactNode {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith("`") && part.endsWith("`") ? <code key={i}>{part.slice(1, -1)}</code> : part
  );
}

function host(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export function ProjectDetailView({ project, prevProject, nextProject }: ProjectDetailViewProps) {
  const { t, isEnglish } = useLanguage();
  const L = t.projectDetail.labels;
  const study = t.projectDetail.studies[project.slug as StudyKey];
  const m = SITE_METRICS[project.slug];
  const index = PROJECTS.findIndex((p) => p.slug === project.slug);

  const specs = [
    [L.type, study.format],
    [L.status, L.published],
    [L.stack, project.techStack.join(", ")],
    [L.role, L.roleValue],
  ];
  const nums: [number | null | undefined, string][] = m
    ? [
        [m.overall, isEnglish ? "Checker" : "Avaliador"],
        [m.performance, isEnglish ? "Mobile performance" : "Desempenho móvel"],
        [m.accessibility, isEnglish ? "Accessibility" : "Acessibilidade"],
        [m.seo, "SEO"],
      ]
    : [];
  const lcp = m?.lcp ? (m.lcp / 1000).toLocaleString(isEnglish ? "en-GB" : "pt-PT", { maximumFractionDigits: 1 }) : null;

  return (
    <article className="cl">
      <section className="page-hero wrap" data-load>
        <p className="kicker rv">
          <Link className="link" href="/projetos">
            {L.allProjects}
          </Link>{" "}
          · {String(index + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")} · {study.sector} · {study.location}
        </p>
        <Lines as="h1" lines={[project.name]} />
        <p className="lead rv" style={{ ["--i" as string]: 3 }}>
          {study.summary}
        </p>
        <div className="case-links rv" style={{ ["--i" as string]: 4 }}>
          <a className="btn" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${L.openSite} ${project.name} (${L.newWindow})`}>
            <Roll>{L.openSite}</Roll>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          {project.repoUrl ? (
            <a className="link" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              {L.viewCode} ↗
            </a>
          ) : (
            <span className="muted">{L.privateCode}</span>
          )}
        </div>
        <p className="disc rv" style={{ ["--i" as string]: 5 }}>
          {L.disclaimer} {projectCategoryLabel(project.category, t)}.
        </p>
      </section>

      <section className="shot" data-scrollshot aria-label={L.coverAlt.replace("{name}", project.name)} style={{ padding: 0 }}>
        <div className="stk wrap">
          <div className="frame">
            <div className="bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>{host(project.liveUrl)}</span>
            </div>
            <div className="view">
              <Image
                src={project.long.src}
                alt={L.coverAlt.replace("{name}", project.name)}
                width={project.long.width}
                height={project.long.height}
                sizes="(max-width: 1100px) 100vw, 1100px"
                priority
              />
              <span className="hint">{isEnglish ? "Keep scrolling to browse the site" : "Continue a descer para percorrer o site"}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 0 }}>
        <dl className="specs rv" aria-label={L.specs}>
          {specs.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {m ? (
        <section className="wrap">
          <div className="mgrid">
            {nums.map(([v, label], i) =>
              typeof v === "number" ? (
                <div key={label} className="stat rv" style={{ ["--i" as string]: i }}>
                  <b>
                    <Count value={v} />
                  </b>
                  <span>{label}</span>
                </div>
              ) : null
            )}
          </div>
          <p className="disc rv">
            {isEnglish
              ? `Measured on ${m.measuredAt} with the Website Checker and Google PageSpeed (mobile)${lcp ? `; main content visible in ${lcp} s` : ""}. `
              : `Medido a ${m.measuredAt} com o Avaliador e o Google PageSpeed (mobile)${lcp ? `; conteúdo principal visível em ${lcp} s` : ""}. `}
            {L.metricsNote}
          </p>
        </section>
      ) : null}

      <section className="wrap" style={{ paddingTop: 0 }}>
        <div className="cblock rv">
          <h2>{L.brief}</h2>
          <div>
            {study.brief.map((p, i) => (
              <p key={i}>{rich(p)}</p>
            ))}
          </div>
        </div>
        <div className="cblock rv">
          <h2>{L.decisions}</h2>
          <div className="dec">
            {study.decisions.map((d) => (
              <div key={d.title}>
                <h3>{d.title}</h3>
                <p>{rich(d.text)}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="cblock rv">
          <h2>{L.build}</h2>
          <ul>
            {study.build.map((b, i) => (
              <li key={i}>{rich(b)}</li>
            ))}
          </ul>
        </div>
        <div className="cblock rv">
          <h2>{L.accessibility}</h2>
          <div>
            {study.accessibility.map((p, i) => (
              <p key={i}>{rich(p)}</p>
            ))}
          </div>
        </div>
        <div className="cblock rv">
          <h2>{L.nextStep}</h2>
          <p>{rich(study.nextStep)}</p>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <nav className="pager" aria-label={L.pagination}>
          {prevProject ? (
            <Link className="prev" href={`/projetos/${prevProject.slug}`}>
              <small>← {L.previous}</small>
              <b>{prevProject.name}</b>
              <Image src={prevProject.cover.src} alt="" width={prevProject.cover.width} height={prevProject.cover.height} sizes="320px" />
            </Link>
          ) : (
            <span />
          )}
          {nextProject ? (
            <Link className="next" href={`/projetos/${nextProject.slug}`}>
              <small>{L.next} →</small>
              <b>{nextProject.name}</b>
              <Image src={nextProject.cover.src} alt="" width={nextProject.cover.width} height={nextProject.cover.height} sizes="320px" />
            </Link>
          ) : null}
        </nav>
      </section>

      <ContactEnd lines={isEnglish ? ["Want a site", "like this?"] : ["Quer um site", "assim?"]} sub={L.ctaDescription} />
    </article>
  );
}
