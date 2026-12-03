"use client";

/* ============================================================
   Home do redesign (design/redesign/plano.md, secção 8).
   Ordem: oferta → prova → ação. Uma ação principal ("Pedir
   orçamento") e uma secundária (Avaliador). Um só pin (SitePin).
   ============================================================ */

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { PROJECTS } from "@/content/projects";
import { useLanguage } from "@/context/LanguageContext";
import { projectCategoryLabel } from "@/lib/projectCategory";
import {
  DarkSection,
  Lines,
  ParallaxImage,
  Reveal,
  ScrollWords,
} from "@/components/motion/Scroll";
import { ContactFinale, FaqSection, Guarantees, Mark, btn, type } from "@/components/redesign/Sections";
import { SitePin } from "@/components/redesign/SitePin";
import { HomeHero, ServiceCards } from "@/components/redesign/HomeHero";
import { cn } from "@/lib/utils";

const FEATURED = ["torra-lusa", "mendes-valadares", "lumina"] as const;

const COPY = {
  pt: {
    cta: "Pedir orçamento",
    whyEyebrow: "Porque é que isto importa",
    why: "Um site não serve para ser bonito. Serve para o telefone tocar. Faço sites que abrem depressa, aparecem quando o procuram e levam o visitante a pedir orçamento, marcar ou comprar.",
    servicesTitle: ["O que posso", "fazer por si."],
    servicesSub: "Desenhado e programado de raiz para o seu negócio. Sem templates pesados.",
    projectsTitle: ["Projetos", "com código real."],
    projectsAll: `Ver os ${PROJECTS.length} projetos`,
    projectsNote: "Projetos-conceito: marcas fictícias, sites e código reais, abertos no GitHub.",
    guaranteesTitle: ["Incluído em", "todos os projetos."],
    howEyebrow: "Sem agência. Sem intermediários.",
    howTitle: ["Fala comigo", "do início ao fim."],
    portraitAlt: "Mateus Mendes",
    steps: [
      ["Conversa de 15 minutos", "Grátis. Percebo o negócio e o que o site tem de fazer."],
      ["Proposta e estrutura", "Preço fechado, prazo e o esboço do site para aprovar."],
      ["Construção com testes", "Vê o site num link de teste enquanto avança."],
      ["Lançamento e formação", "No ar com domínio e HTTPS, e aprende a geri-lo."],
    ],
    howMore: "Ver o processo completo",
    auditEyebrow: "Ferramenta gratuita",
    auditTitle: ["O seu site está", "a perder clientes?"],
    auditSub: "O Avaliador dá uma nota de 0 a 100 ao seu site em 7 áreas e diz-lhe o que corrigir primeiro.",
    auditLabel: "Endereço do site",
    auditPlaceholder: "www.o-seu-site.pt",
    auditButton: "Avaliar agora",
    auditNote: "Só a página inicial · não guardo relatórios · relatório em PDF",
    auditMore: "Como funciona",
    faqTitle: ["Perguntas"],
    faq: [
      ["Quanto custa um site?", "Depende do que o site tem de fazer. Depois de uma conversa de 15 minutos envio uma proposta com preço fechado, sem surpresas."],
      ["Quanto tempo demora?", "A proposta diz a data de entrega. Um site institucional costuma levar poucas semanas."],
      ["Preciso de ter textos, fotos e logótipo?", "Não é obrigatório. Se não tiver, ajudo com a estrutura dos textos e a escolher fotografias."],
      ["Consigo alterar o site sozinho?", "Sim. Os sites e as lojas têm uma área simples para mudar textos, imagens e produtos."],
      ["O site fica meu?", "Sim. Domínio, código e dados ficam em seu nome desde o primeiro dia."],
    ],
    contact: ["Vamos pôr o seu", "negócio online?"],
  },
  en: {
    cta: "Get a quote",
    whyEyebrow: "Why this matters",
    why: "A website isn't there to look pretty. It's there to make the phone ring. I build sites that load fast, show up when people search and lead visitors to ask for a quote, book or buy.",
    servicesTitle: ["What I can", "do for you."],
    servicesSub: "Designed and coded from scratch for your business. No heavy templates.",
    projectsTitle: ["Projects", "with real code."],
    projectsAll: `See all ${PROJECTS.length} projects`,
    projectsNote: "Concept projects: fictional brands, real sites and code, open on GitHub.",
    guaranteesTitle: ["Included in", "every project."],
    howEyebrow: "No agency. No middlemen.",
    howTitle: ["You talk to me", "from start to finish."],
    portraitAlt: "Mateus Mendes",
    steps: [
      ["A 15-minute chat", "Free. I learn about the business and what the site has to do."],
      ["Proposal and structure", "Fixed price, deadline and a site outline to approve."],
      ["Build and testing", "Follow progress on a private test link."],
      ["Launch and training", "Live with your domain and HTTPS, and you learn to run it."],
    ],
    howMore: "See the full process",
    auditEyebrow: "Free tool",
    auditTitle: ["Is your website", "losing customers?"],
    auditSub: "The Evaluator scores your site from 0 to 100 across 7 areas and tells you what to fix first.",
    auditLabel: "Website address",
    auditPlaceholder: "www.your-site.com",
    auditButton: "Check now",
    auditNote: "Home page only · reports are not stored · PDF report",
    auditMore: "How it works",
    faqTitle: ["Questions"],
    faq: [
      ["How much does a website cost?", "It depends on what the site has to do. After a 15-minute chat I send a proposal with a fixed price, no surprises."],
      ["How long does it take?", "The proposal states the delivery date. A business website usually takes a few weeks."],
      ["Do I need copy, photos and a logo?", "Not necessarily. If you don't have them, I help with the structure of the text and choosing photos."],
      ["Can I edit the site myself?", "Yes. Websites and stores come with a simple area to change text, images and products."],
      ["Is the site mine?", "Yes. Domain, code and data are in your name from day one."],
    ],
    contact: ["Let's get your", "business online?"],
  },
} as const;


export function HomeView() {
  const { isEnglish, t } = useLanguage();
  const c = isEnglish ? COPY.en : COPY.pt;
  const router = useRouter();
  const [auditUrl, setAuditUrl] = useState("");

  const featured = FEATURED.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(
    (p): p is (typeof PROJECTS)[number] => Boolean(p)
  );

  function handleAudit(event: FormEvent) {
    event.preventDefault();
    const value = auditUrl.trim();
    router.push(value ? `/avaliador?url=${encodeURIComponent(value)}` : "/avaliador");
  }

  return (
    <div className="overflow-x-clip">
      {/* ============ 1 · TOPO ============ */}
      <HomeHero />

      {/* ============ 3 · FRASE ============ */}
      <section aria-label={c.whyEyebrow} className="px-[var(--gutter)] py-[clamp(5rem,3rem+7vw,10rem)]">
        <Reveal as="p" className={cn(type.eyebrow, "flex justify-center")}>
          {c.whyEyebrow}
        </Reveal>
        <ScrollWords text={c.why} className={cn(type.statement, "mt-6")} />
      </section>

      {/* ============ 4 · SERVIÇOS ============ */}
      <section id="servicos" aria-labelledby="servicos-titulo" className="px-[var(--gutter)] pb-[clamp(5rem,3rem+7vw,10rem)]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <Lines id="servicos-titulo" className={cn(type.h2, "max-w-[15ch]")} lines={[c.servicesTitle[0], <Mark key="m">{c.servicesTitle[1]}</Mark>]} />
          <Reveal as="p" className={type.sub}>
            {c.servicesSub}
          </Reveal>
        </div>
        <ServiceCards />
      </section>

      {/* ============ 5 · MOMENTO FORTE (pin) ============ */}
      <SitePin />

      {/* ============ 6 · PROJETOS ============ */}
      <section id="projetos" aria-labelledby="projetos-titulo" className="px-[var(--gutter)] py-[clamp(5rem,3rem+7vw,10rem)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Lines id="projetos-titulo" className={type.h2} lines={[...c.projectsTitle]} />
          <Reveal>
            <Link href="/projetos" className="font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink">
              {c.projectsAll} →
            </Link>
          </Reveal>
        </div>
        <ul className="m-0 mt-14 grid list-none gap-5 p-0 md:grid-cols-3">
          {featured.map((project, i) => {
            const study = t.projectDetail.studies[project.slug as keyof typeof t.projectDetail.studies];
            return (
              <Reveal as="li" key={project.slug} index={i}>
                <Link
                  href={`/projetos/${project.slug}`}
                  className="group block overflow-hidden rounded-[24px] border border-line bg-surface no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus)]"
                >
                  <ParallaxImage
                    src={project.cover.src}
                    width={project.cover.width}
                    height={project.cover.height}
                    alt=""
                    sizes="(min-width: 768px) 31vw, 100vw"
                    className="aspect-[16/10]"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="flex items-baseline justify-between gap-4 px-5 pt-5 pb-6">
                    <span className="font-heading text-2xl font-semibold tracking-[-0.03em] text-ink">{project.name}</span>
                    <span className="text-right text-sm text-muted">
                      {study ? `${study.sector} · ${study.location}` : projectCategoryLabel(project.category, t)}
                    </span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
        <p className="m-0 mt-6 text-[0.8125rem] text-muted">{c.projectsNote}</p>
      </section>

      {/* ============ 7 · GARANTIAS ============ */}
      <section aria-labelledby="garantias-titulo" className="px-[var(--gutter)] pb-[clamp(5rem,3rem+7vw,10rem)]">
        <Lines id="garantias-titulo" className={cn(type.h2, "max-w-[15ch]")} lines={[c.guaranteesTitle[0], <Mark key="m">{c.guaranteesTitle[1]}</Mark>]} />
        <Guarantees className="mt-14" />
      </section>

      {/* ============ 8 · COMO TRABALHO (resumo) ============ */}
      <section aria-labelledby="como-titulo" className="px-[var(--gutter)] pb-[clamp(5rem,3rem+7vw,10rem)]">
        <div className="grid items-center gap-[clamp(2rem,5vw,6rem)] md:grid-cols-[4fr_7fr]">
          <Reveal scale={0.94} y={0} className="max-w-[340px] md:max-w-none">
            <ParallaxImage
              src="/sobre/mateus-retrato.webp"
              width={960}
              height={1200}
              alt={c.portraitAlt}
              sizes="(min-width: 768px) 34vw, 340px"
              className="aspect-[4/5] rounded-[28px] bg-surface"
            />
          </Reveal>
          <div>
            <Reveal as="p" className={type.eyebrow}>
              {c.howEyebrow}
            </Reveal>
            <Lines id="como-titulo" className={cn(type.h2, "mt-4")} lines={[...c.howTitle]} />
            <ol className="m-0 mt-10 list-none border-t-[1.5px] border-ink p-0">
              {c.steps.map(([title, text], i) => (
                <Reveal as="li" key={title} index={i} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-5">
                  <span className="h-fit w-fit bg-highlight px-1.5 py-0.5 font-mono text-[0.8125rem] text-accent-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-heading text-[1.375rem] font-semibold tracking-[-0.02em] text-ink">{title}</span>
                    <span className="mt-1 block text-muted">{text}</span>
                  </span>
                </Reveal>
              ))}
            </ol>
            <Reveal className="mt-9 flex flex-wrap gap-3">
              <Link href="/contacto" className={btn.primary}>
                {c.cta} <span aria-hidden="true">→</span>
              </Link>
              <Link href="/como-trabalho" className={cn(btn.line, "text-ink")}>
                {c.howMore}
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ 9 · AVALIADOR (fundo escurece) ============ */}
      <DarkSection labelledBy="avaliador-titulo" className="px-[var(--gutter)] py-[clamp(5rem,3rem+7vw,10rem)]">
        <div className="px-[clamp(0rem,2vw,2rem)]">
          <Reveal as="p" className={type.eyebrow}>
            {c.auditEyebrow}
          </Reveal>
          <Lines id="avaliador-titulo" className={cn(type.h2, "mt-4")} lines={[...c.auditTitle]} />
          <Reveal as="p" className={cn(type.sub, "mt-5")}>
            {c.auditSub}
          </Reveal>
          <Reveal>
            <form onSubmit={handleAudit} className="mt-9 flex max-w-[680px] flex-wrap gap-2.5">
              <label htmlFor="home-audit-url" className="sr-only">
                {c.auditLabel}
              </label>
              <input
                id="home-audit-url"
                type="text"
                inputMode="url"
                autoComplete="url"
                value={auditUrl}
                onChange={(event) => setAuditUrl(event.target.value)}
                placeholder={c.auditPlaceholder}
                className="min-h-[60px] min-w-0 flex-[1_1_260px] rounded-full border-[1.5px] border-line bg-surface px-6 text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]"
              />
              <button type="submit" className={cn(btn.highlight, "min-h-[60px] cursor-pointer border-0")}>
                {c.auditButton}
              </button>
            </form>
          </Reveal>
          <Reveal as="p" className="m-0 mt-4 text-sm text-muted">
            {c.auditNote} ·{" "}
            <Link href="/avaliador" className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
              {c.auditMore} →
            </Link>
          </Reveal>
        </div>
      </DarkSection>

      {/* ============ 10 · PERGUNTAS ============ */}
      <FaqSection id="perguntas" title={[...c.faqTitle]} items={c.faq} />

      {/* ============ 11 · CONTACTO ============ */}
      <ContactFinale lineA={c.contact[0]} lineB={c.contact[1]} />
    </div>
  );
}
