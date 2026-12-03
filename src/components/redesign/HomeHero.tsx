"use client";

/* ============================================================
   Topo da home e cartões de serviços (2.ª versão, 2026-12-02).
   Feedback do Mateus: letras grandes demais e topo "nu".
   Pesquisa (guias de CRO, ver Changelog): título com o benefício a
   tamanho moderado, subtítulo curto, UMA ação principal (a segunda
   como link), um visual forte e prova junto ao botão. Por isso:
   título menor em duas colunas, composição com sites reais e números
   medidos, e a cara de quem atende logo no topo.
   ============================================================ */

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PROJECTS } from "@/content/projects";
import { SITE_METRICS } from "@/content/site-metrics";
import { useLanguage } from "@/context/LanguageContext";
import { Drift, Lines, Reveal } from "@/components/motion/Scroll";
import { Mark, btn } from "./Sections";
import { cn } from "@/lib/utils";

const MAIN = "mendes-valadares";
const BACK = "barbearia-sete-colinas";

const COPY = {
  pt: {
    available: "Disponível para novos projetos · Lisboa",
    title: ["Sites que trazem", "clientes,", "não só visitas."],
    lead: "Websites, lojas online e apps para pequenos negócios em Portugal: rápidos, fáceis de encontrar no Google e feitos para o cliente ligar.",
    cta: "Pedir orçamento",
    audit: "ou avalie o seu site grátis",
    me: "Fala diretamente comigo",
    meNote: "Resposta em 24 h",
    seeProjects: `Ver os ${PROJECTS.length} projetos`,
    portrait: "Mateus Mendes",
    mainAlt: "Página inicial da Mendes Valadares, site de advocacia (projeto-conceito)",
    perf: "Desempenho no telemóvel",
    measured: (name: string, date: string) => `${name}, medido a ${date}`,
    payments: "MB WAY · Multibanco · Cartão",
    owner: "O site e o domínio ficam seus",
  },
  en: {
    available: "Available for new projects · Lisbon",
    title: ["Websites that bring", "customers,", "not just visits."],
    lead: "Websites, online stores and apps for small businesses in Portugal: fast, easy to find on Google and built to make the phone ring.",
    cta: "Get a quote",
    audit: "or check your site for free",
    me: "You talk to me directly",
    meNote: "Reply within 24 h",
    seeProjects: `See all ${PROJECTS.length} projects`,
    portrait: "Mateus Mendes",
    mainAlt: "Mendes Valadares home page, a law firm website (concept project)",
    perf: "Mobile performance",
    measured: (name: string, date: string) => `${name}, measured on ${date}`,
    payments: "MB WAY · Multibanco · Card",
    owner: "The site and domain are yours",
  },
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function HomeHero() {
  const { isEnglish } = useLanguage();
  const c = isEnglish ? COPY.en : COPY.pt;
  const main = PROJECTS.find((p) => p.slug === MAIN);
  const back = PROJECTS.find((p) => p.slug === BACK);
  const m = SITE_METRICS[MAIN];

  return (
    <section className="relative isolate overflow-hidden">
      {/* Fundo: grelha fina que desvanece e um brilho chartreuse por trás do visual. */}
      <div aria-hidden="true" className="rd-hero-bg">
        <div className="rd-hero-grid absolute inset-0" />
        <div className="pointer-events-none absolute top-[10%] right-[-10%] size-[min(70vw,720px)] rd-glow opacity-25" />
      </div>

      <div className="mx-auto grid max-w-[1320px] items-center gap-x-12 gap-y-14 px-[var(--gutter)] pt-[clamp(2.5rem,1.5rem+4vw,5.5rem)] pb-[clamp(4rem,3rem+4vw,7rem)] lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-[1fr_1.05fr]">
        {/* Texto */}
        <div>
          <Reveal onLoad as="p" className="m-0 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-sm text-muted">
            <span className="home-dot" aria-hidden="true" />
            {c.available}
          </Reveal>
          <Lines
            onLoad
            as="h1"
            className="m-0 mt-6 max-w-[15ch] font-heading text-[clamp(2.375rem,1.5rem+3.2vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-ink"
            lines={[c.title[0], <Mark key="m">{c.title[1]}</Mark>, c.title[2]]}
          />
          <Reveal onLoad delay={0.3} as="p" className="m-0 mt-6 max-w-[44ch] text-[clamp(1.0625rem,1rem+0.35vw,1.25rem)] leading-relaxed text-muted">
            {c.lead}
          </Reveal>
          <Reveal onLoad delay={0.38} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/contacto" className={btn.primary}>
              {c.cta} <span aria-hidden="true">→</span>
            </Link>
            <Link href="/avaliador" className="font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink">
              {c.audit} →
            </Link>
          </Reveal>
          {/* Prova junto ao botão: quem atende. */}
          <Reveal onLoad delay={0.46} className="mt-10 flex items-center gap-3.5 border-t border-line pt-6">
            <Image
              src="/sobre/mateus-avatar.webp"
              width={480}
              height={480}
              sizes="48px"
              alt={c.portrait}
              className="size-12 shrink-0 rounded-full border border-line object-cover"
            />
            <span>
              <Link href="/contacto" className="block font-semibold text-ink underline decoration-line decoration-2 underline-offset-4 hover:decoration-ink">
                {c.me} →
              </Link>
              <span className="mt-0.5 block text-sm text-muted">
                {c.meNote} ·{" "}
                <Link href="/projetos" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
                  {c.seeProjects}
                </Link>
              </span>
            </span>
          </Reveal>
        </div>

        {/* Visual: sites reais e números medidos */}
        <div className="relative mx-auto w-full max-w-[640px] lg:max-w-none">
          {back && (
            <Drift distance={30} className="absolute top-0 right-0 w-[64%]">
              <div className="rd-rise rotate-[4deg] overflow-hidden rounded-[16px] border border-line bg-surface shadow-[0_30px_60px_-30px_rgb(11_11_12/0.35)]" style={d(350)}>
                <Image src={back.cover.src} width={back.cover.width} height={back.cover.height} sizes="(min-width: 1024px) 26vw, 60vw" alt="" className="block h-auto w-full" />
              </div>
            </Drift>
          )}
          {main && (
            <div className="rd-rise relative mt-[18%] w-[88%] overflow-hidden rounded-[18px] border border-line bg-surface shadow-[0_40px_80px_-40px_rgb(11_11_12/0.45)]" style={d(250)}>
              <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-3" aria-hidden="true">
                <i className="size-[10px] rounded-full bg-line" />
                <i className="size-[10px] rounded-full bg-line" />
                <i className="size-[10px] rounded-full bg-line" />
                <b className="ml-3 truncate font-mono text-xs font-medium text-muted">{main.liveUrl.replace(/^https?:\/\//, "")}</b>
              </div>
              <Image src={main.cover.src} width={main.cover.width} height={main.cover.height} priority sizes="(min-width: 1024px) 44vw, 88vw" alt={c.mainAlt} className="block h-auto w-full" />
            </div>
          )}

          {/* Cartões a flutuar */}
          {m?.performance != null && main && (
            <div className="rd-rise absolute bottom-[-6%] left-[-2%] sm:left-[-6%]" style={d(600)}>
              <div className="rd-float rounded-[20px] border border-line bg-surface p-4 shadow-[0_24px_50px_-24px_rgb(11_11_12/0.4)] sm:p-5">
                <p className="m-0 text-xs text-muted">{c.perf}</p>
                <p className="m-0 mt-1 font-heading text-[2.25rem] leading-none font-bold tracking-[-0.05em] text-ink">
                  {m.performance}
                  <small className="ml-0.5 text-sm font-semibold tracking-normal text-muted">/100</small>
                </p>
                <p className="m-0 mt-1.5 text-[0.6875rem] text-muted">{c.measured(main.name, m.measuredAt)}</p>
              </div>
            </div>
          )}
          <div className="rd-rise absolute top-[8%] left-[2%] hidden sm:block" style={d(700)}>
            <p className="rd-float m-0 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-sm font-semibold text-ink shadow-[0_16px_30px_-18px_rgb(11_11_12/0.4)] [animation-delay:-2s]">
              <span className="size-2 rounded-full bg-highlight ring-1 ring-ink/30" aria-hidden="true" />
              {c.payments}
            </p>
          </div>
          <div className="rd-rise absolute right-[2%] bottom-[10%] hidden sm:block" style={d(800)}>
            <p className="rd-float m-0 inline-flex items-center gap-2 rounded-full bg-ink px-3.5 py-2 text-sm font-semibold text-bg shadow-[0_16px_30px_-18px_rgb(11_11_12/0.5)] [animation-delay:-4s]">
              <span className="text-highlight" aria-hidden="true">✓</span>
              {c.owner}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Cartões de serviços ---------- */

const SERVICES = {
  pt: [
    ["Websites e landing pages", "Para clínicas, escritórios e serviços que precisam de ser encontrados e contactados.", "/servicos/websites", "dentilusa", ["Design feito à medida da sua marca", "SEO técnico desde o primeiro dia", "WhatsApp, mapa e formulário ligados"]],
    ["Lojas online", "Para marcas que querem vender em Portugal com os pagamentos que os clientes já usam.", "/servicos/lojas-online", "torra-lusa", ["MB WAY, Multibanco e cartão", "Checkout numa só página", "Produtos, stock e encomendas num sítio"]],
    ["Apps web e portais", "Para negócios com marcações, clientes ou processos que ainda vivem em papel e Excel.", "/servicos/web-apps", "lumina", ["Marcações, áreas de cliente e painéis", "Automatiza tarefas repetidas", "Base de dados e acessos seguros"]],
  ],
  en: [
    ["Websites and landing pages", "For clinics, offices and services that need to be found and contacted.", "/servicos/websites", "dentilusa", ["Design made for your brand", "Technical SEO from day one", "WhatsApp, map and form connected"]],
    ["Online stores", "For brands that want to sell in Portugal with the payments customers already use.", "/servicos/lojas-online", "torra-lusa", ["MB WAY, Multibanco and card", "One-page checkout", "Products, stock and orders in one place"]],
    ["Web apps and portals", "For businesses with bookings, clients or processes still living on paper and in Excel.", "/servicos/web-apps", "lumina", ["Bookings, client areas and dashboards", "Automates repetitive tasks", "Secure database and logins"]],
  ],
} as const;

export function ServiceCards() {
  const { isEnglish } = useLanguage();
  const items = isEnglish ? SERVICES.en : SERVICES.pt;
  const more = isEnglish ? "Learn more" : "Saber mais";
  return (
    <ul className="m-0 mt-14 grid list-none gap-5 p-0 md:grid-cols-3">
      {items.map(([title, text, href, slug, bullets], i) => {
        const project = PROJECTS.find((p) => p.slug === slug);
        return (
          <Reveal as="li" key={href} index={i} className="flex">
            <Link
              href={href}
              className="group flex w-full flex-col overflow-hidden rounded-[24px] border border-line bg-surface no-underline transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-36px_rgb(11_11_12/0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2">
                {project && (
                  <Image
                    src={project.cover.src}
                    width={project.cover.width}
                    height={project.cover.height}
                    sizes="(min-width: 768px) 31vw, 100vw"
                    alt=""
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                )}
                <span className="absolute top-3.5 left-3.5 rounded-full bg-bg/90 px-3 py-1 font-mono text-xs text-ink backdrop-blur-sm">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="m-0 font-heading text-2xl leading-tight font-semibold tracking-[-0.03em] text-ink">{title}</h3>
                <p className="m-0 mt-2 text-[0.9375rem] text-muted">{text}</p>
                <ul className="m-0 mt-5 grid list-none gap-2.5 p-0 text-[0.9375rem] text-ink">
                  {bullets.map((b) => (
                    <li key={b} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-highlight text-[0.6875rem] font-bold text-accent-ink">
                        ✓
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                <span className={cn("mt-auto pt-6 font-semibold text-ink")}>
                  {more}{" "}
                  <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}
