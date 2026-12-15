"use client";

/* ============================================================
   Home do redesign "super clean" (design/redesign-clean/mock.html).
   Palco com o setor a rodar → frase que acende → projetos
   empilhados → serviços → processo → Avaliador → perguntas → contacto.
   ============================================================ */

import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/content/projects";
import { useLanguage } from "@/context/LanguageContext";
import { HomeStage } from "@/components/clean/HomeStage";
import { AuditScan, ContactEnd, Head } from "@/components/clean/Blocks";
import { Lines, Words } from "@/components/clean/Text";
import { Faq, Proc } from "@/components/clean/Widgets";

const STACK = ["torra-lusa", "dentilusa", "lumina", "cota-zero"];
const SERVICES = [
  { slug: "websites", img: "/projetos/dentilusa/cover.webp" },
  { slug: "lojas-online", img: "/projetos/torra-lusa/cover.webp" },
  { slug: "web-apps", img: "/projetos/lumina/cover.webp" },
];

const COPY = {
  pt: {
    statement:
      "Um site não serve para ser bonito. Serve para o telefone tocar. Faço sites rápidos, fáceis de encontrar e pensados para quem os vai usar.",
    work: "Trabalho recente.",
    workAll: `Ver os ${PROJECTS.length} projetos`,
    view: "Ver projeto →",
    services: "O que faço.",
    servicesAll: "Todos os serviços",
    serviceRows: [
      ["Websites", "Para negócios que precisam de ser encontrados e contactados."],
      ["Lojas online", "Com MB WAY, Multibanco e cartão, e um checkout simples."],
      ["Apps web", "Marcações, áreas de cliente e tarefas que hoje vivem em papel."],
    ],
    how: "Como trabalho.",
    howAll: "O processo completo",
    steps: [
      { t: "Conversa", s: "15 minutos, grátis.", d: "Por chamada ou mensagem. Percebo o negócio e o que o site tem de conseguir, sem compromisso." },
      { t: "Proposta", s: "Preço fechado e prazo.", d: "Recebe o preço, a data de entrega e a estrutura das páginas antes de qualquer código." },
      { t: "Construção", s: "Com link de teste.", d: "Construo e testo no telemóvel e no computador. Vai vendo tudo num link privado." },
      { t: "Lançamento", s: "O site fica em seu nome.", d: "Ponho o site no ar com o seu domínio e ensino-o a mudar textos e fotos sozinho." },
    ],
    audit: ["O seu site está", "a perder clientes?"],
    auditSub: "O Avaliador dá-lhe uma nota de 0 a 100 e diz o que corrigir primeiro. Grátis.",
    faqTitle: "Perguntas.",
    faq: [
      ["Quanto custa um site?", "Depende do que o site tem de fazer. Depois de uma conversa de 15 minutos envio uma proposta com preço fechado, sem surpresas."],
      ["Quanto tempo demora?", "A proposta diz a data de entrega. Um site institucional costuma levar poucas semanas."],
      ["Preciso de ter textos, fotos e logótipo?", "Não é obrigatório. Se não tiver, ajudo com a estrutura dos textos e a escolher fotografias."],
      ["Consigo alterar o site sozinho?", "Sim. Os sites e as lojas têm uma área simples para mudar textos, imagens e produtos."],
      ["O site fica meu?", "Sim. Domínio, código e dados ficam em seu nome desde o primeiro dia."],
    ],
  },
  en: {
    statement:
      "A website isn't there to look pretty. It's there to make the phone ring. I build fast sites that are easy to find and made for the people who use them.",
    work: "Recent work.",
    workAll: `See all ${PROJECTS.length} projects`,
    view: "View project →",
    services: "What I do.",
    servicesAll: "All services",
    serviceRows: [
      ["Websites", "For businesses that need to be found and contacted."],
      ["Online shops", "With MB WAY, Multibanco and card, and a simple checkout."],
      ["Web apps", "Bookings, client areas and tasks that still live on paper."],
    ],
    how: "How I work.",
    howAll: "The full process",
    steps: [
      { t: "Chat", s: "15 minutes, free.", d: "By call or message. I learn about the business and what the site has to achieve, no commitment." },
      { t: "Proposal", s: "Fixed price and date.", d: "You get the price, the delivery date and the page structure before any code." },
      { t: "Build", s: "With a test link.", d: "I build and test on phone and desktop. You follow everything on a private link." },
      { t: "Launch", s: "The site is in your name.", d: "I put the site live on your domain and show you how to change text and photos yourself." },
    ],
    audit: ["Is your website", "losing customers?"],
    auditSub: "The Website Checker gives it a score from 0 to 100 and tells you what to fix first. Free.",
    faqTitle: "Questions.",
    faq: [
      ["How much does a website cost?", "It depends on what the site has to do. After a 15-minute chat I send a proposal with a fixed price, no surprises."],
      ["How long does it take?", "The proposal states the delivery date. A business website usually takes a few weeks."],
      ["Do I need copy, photos and a logo?", "Not necessarily. If you don't have them, I help with the structure of the text and choosing photos."],
      ["Can I edit the site myself?", "Yes. Websites and stores come with a simple area to change text, images and products."],
      ["Is the site mine?", "Yes. Domain, code and data are in your name from day one."],
    ],
  },
};

export function HomeView() {
  const { isEnglish, t } = useLanguage();
  const c = isEnglish ? COPY.en : COPY.pt;
  const studies = t.projectDetail.studies as Record<string, { sector: string; location: string }>;

  return (
    <div className="cl">
      <HomeStage />

      <section className="statement wrap">
        <Words text={c.statement} />
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <Head title={[c.work]} href="/projetos" more={c.workAll} />
        <div className="stack">
          {STACK.map((slug, i) => {
            const p = PROJECTS.find((x) => x.slug === slug);
            if (!p) return null;
            const s = studies[slug];
            return (
              <Link key={slug} className="card" style={{ ["--i" as string]: i }} href={`/projetos/${slug}`}>
                <div className="card-in">
                  <span className="view">{c.view}</span>
                  <Image src={p.cover.src} alt="" width={p.cover.width} height={p.cover.height} sizes="(max-width: 1200px) 100vw, 1100px" />
                  <div className="meta">
                    <h3>{p.name}</h3>
                    <span>{s ? `${s.sector} · ${s.location}` : ""}</span>
                  </div>
                  <span className="card-dim" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="wrap">
        <Head title={[c.services]} href="/servicos" more={c.servicesAll} />
        <div className="list">
          {SERVICES.map((sv, i) => (
            <Link
              key={sv.slug}
              className="row rv"
              style={{ ["--i" as string]: i }}
              href={`/servicos/${sv.slug}`}
              data-img={sv.img}
            >
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{c.serviceRows[i][0]}</h3>
              <p>{c.serviceRows[i][1]}</p>
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <Head title={[c.how]} href="/como-trabalho" more={c.howAll} />
        <Proc steps={c.steps} />
      </section>

      <section className="wrap center" style={{ paddingTop: 0 }}>
        <Lines className="big" lines={c.audit} />
        <p className="muted rv" style={{ margin: "1.25rem auto 0", maxWidth: "42ch" }}>
          {c.auditSub}
        </p>
        <AuditScan />
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <Head title={[c.faqTitle]} center />
        <Faq items={c.faq.map(([q, a]) => ({ q, a }))} />
      </section>

      <ContactEnd />

      <div className="follow" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- a imagem troca no hover; next/image recarregaria */}
        <img alt="" src={SERVICES[0].img} />
      </div>
    </div>
  );
}
