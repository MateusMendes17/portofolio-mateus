"use client";

/* ============================================================
   /como-trabalho (redesign): quem atende é quem programa.
   Retrato, frase, agência vs. comigo, linha temporal de 4 passos
   (enche com o scroll), garantias em fundo escuro e perguntas.
   Sem pin nesta página.
   ============================================================ */

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { DarkSection, Lines, ParallaxImage, Reveal, ScrollWords, useReducedMotionSafe } from "@/components/motion/Scroll";
import { ContactFinale, FaqSection, Guarantees, Mark, btn, type } from "@/components/redesign/Sections";
import { cn } from "@/lib/utils";

const COPY = {
  pt: {
    eyebrow: "Como trabalho",
    title: ["Do primeiro", "contacto ao", "site no ar."],
    lead: "Sou o Mateus, programador web freelance em Lisboa. Quem atende o telefone é quem escreve o código. Sem gestores de conta, sem intermediários, sem surpresas na fatura.",
    cta: "Marcar a conversa de 15 min",
    portraitAlt: "Mateus Mendes",
    statement:
      "Uma agência põe várias pessoas entre si e quem faz o site. Comigo, a pessoa com quem fala é a mesma que desenha, programa, publica e responde quando algo precisa de mudar.",
    them: ["Numa agência típica", ["Fala com um gestor de conta", "Orçamento por fases, que cresce", "Template adaptado", "O site fica preso ao fornecedor", "Alterações por ticket"]],
    me: ["Comigo", ["Fala com quem programa", "Preço fechado na proposta", "Desenhado de raiz para si", "Código, domínio e dados seus", "Resposta em 24 h, por WhatsApp ou email"]],
    stepsTitle: ["Quatro passos,", "sem surpresas."],
    gets: "O que recebe",
    steps: [
      ["15 minutos, grátis", "Conversa", "Por chamada ou mensagem. Percebo o seu negócio, quem são os seus clientes e o que o site tem de conseguir: chamadas, marcações, vendas.", ["Uma opinião honesta, mesmo que seja \"ainda não precisa\"", "Uma análise do site atual com o Avaliador"]],
      ["Antes de programar", "Proposta e estrutura", "Envio o preço fechado, o prazo e a estrutura das páginas. Só avanço depois de aprovar.", ["Proposta com preço e data de entrega", "Mapa do site e esboço das páginas", "Lista do que preciso de si (textos, fotos)"]],
      ["Com link de teste", "Construção", "Construo o site e testo-o no telemóvel e no computador: velocidade, segurança, acessibilidade. Vai vendo tudo num link privado.", ["Link de teste atualizado durante o projeto", "Atualizações regulares pelo canal que preferir", "Medições com data antes da entrega"]],
      ["E depois", "Lançamento e formação", "Ponho o site no ar com o seu domínio, HTTPS e Google configurados, e ensino-o a mudar textos e fotos sozinho.", ["Site no ar, em seu nome", "Formação para gerir o conteúdo", "Manutenção opcional, sem fidelização"]],
    ],
    guaranteesTitle: ["Incluído em", "todos os projetos."],
    faqTitle: ["Dúvidas", "sobre o processo"],
    faq: [
      ["Quanto custa?", "Depende do que o site tem de fazer. Na proposta fica um preço fechado; se algo mudar a meio, falamos antes de mudar o valor."],
      ["Quanto tempo demora?", "A data de entrega fica escrita na proposta. Um site institucional costuma levar poucas semanas."],
      ["Preciso de ter textos, fotos e logótipo?", "Não é obrigatório. Ajudo com a estrutura dos textos e a escolher fotografias adequadas à sua área."],
      ["Como acompanho o projeto?", "Pelo canal que preferir (WhatsApp, email ou chamada), com um link de teste para ver o site antes de ir para o ar."],
      ["E se precisar de mudanças depois?", "Pode fazê-las sozinho no painel, pedir-mas pontualmente, ou ter um plano de manutenção sem fidelização."],
    ],
    contact: ["Começamos com", "15 minutos?"],
  },
  en: {
    eyebrow: "How I work",
    title: ["From first", "contact to", "site live."],
    lead: "I'm Mateus, a freelance web developer in Lisbon. The person who answers the phone is the person who writes the code. No account managers, no middlemen, no surprises on the invoice.",
    cta: "Book the 15-minute chat",
    portraitAlt: "Mateus Mendes",
    statement:
      "An agency puts several people between you and whoever builds the site. With me, the person you talk to is the one who designs, codes, launches and answers when something needs to change.",
    them: ["At a typical agency", ["You talk to an account manager", "A phased quote that keeps growing", "An adapted template", "The site is tied to the supplier", "Changes by ticket"]],
    me: ["With me", ["You talk to the developer", "A fixed price in the proposal", "Designed from scratch for you", "Code, domain and data are yours", "Reply within 24 h, by WhatsApp or email"]],
    stepsTitle: ["Four steps,", "no surprises."],
    gets: "What you get",
    steps: [
      ["15 minutes, free", "A chat", "By call or message. I learn about your business, who your customers are and what the site must achieve: calls, bookings, sales.", ["An honest opinion, even if it is \"you don't need it yet\"", "A check of your current site with the Evaluator"]],
      ["Before any code", "Proposal and structure", "I send a fixed price, a deadline and the page structure. I only move on once you approve.", ["Proposal with price and delivery date", "Site map and page outline", "A list of what I need from you (copy, photos)"]],
      ["With a test link", "Build", "I build the site and test it on phone and desktop: speed, security, accessibility. You follow everything on a private link.", ["A test link updated during the project", "Regular updates on your preferred channel", "Dated measurements before handover"]],
      ["And then", "Launch and training", "I put the site live with your domain, HTTPS and Google set up, and show you how to change text and photos yourself.", ["Site live, in your name", "Training to manage the content", "Optional maintenance, no lock-in"]],
    ],
    guaranteesTitle: ["Included in", "every project."],
    faqTitle: ["Questions", "about the process"],
    faq: [
      ["How much does it cost?", "It depends on what the site has to do. The proposal has a fixed price; if something changes midway, we talk before the price changes."],
      ["How long does it take?", "The delivery date is written in the proposal. A business website usually takes a few weeks."],
      ["Do I need copy, photos and a logo?", "Not necessarily. I help with the structure of the text and choosing photos that fit your field."],
      ["How do I follow the project?", "On the channel you prefer (WhatsApp, email or call), with a test link to see the site before it goes live."],
      ["What if I need changes later?", "You can make them yourself in the panel, ask me for one-off changes, or have a maintenance plan with no lock-in."],
    ],
    contact: ["Shall we start with", "15 minutes?"],
  },
} as const;

export function ComoTrabalhoView() {
  const { isEnglish } = useLanguage();
  const c = isEnglish ? COPY.en : COPY.pt;

  return (
    <div className="overflow-x-clip">
      {/* Topo */}
      <section className="px-[var(--gutter)] pt-[clamp(3rem,2rem+6vw,7rem)] pb-[clamp(4rem,3rem+5vw,8rem)]">
        <div className="grid items-center gap-[clamp(2rem,5vw,6rem)] md:grid-cols-[4fr_7fr]">
          <Reveal onLoad delay={0.2} className="order-2 max-w-[340px] md:order-none md:max-w-none">
            <ParallaxImage
              src="/sobre/mateus-retrato.webp"
              width={960}
              height={1200}
              alt={c.portraitAlt}
              sizes="(min-width: 768px) 34vw, 340px"
              className="aspect-[4/5] rounded-[28px] bg-surface"
              priority
            />
          </Reveal>
          <div>
            <Reveal onLoad as="p" className={type.eyebrow}>
              <span className="home-dot" aria-hidden="true" />
              {c.eyebrow}
            </Reveal>
            <Lines onLoad as="h1" className={cn(type.h1, "mt-6 max-w-[12ch]")} lines={[c.title[0], c.title[1], <Mark key="m">{c.title[2]}</Mark>]} />
            <Reveal onLoad delay={0.3} as="p" className={cn(type.lead, "mt-7")}>
              {c.lead}
            </Reveal>
            <Reveal onLoad delay={0.38} className="mt-8">
              <Link href="/contacto?aba=chamada" className={btn.primary}>
                {c.cta} <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Frase */}
      <section aria-label={c.eyebrow} className="px-[var(--gutter)] pb-[clamp(4rem,3rem+5vw,8rem)]">
        <ScrollWords text={c.statement} className={type.statement} />
      </section>

      {/* Agência vs. comigo */}
      <section aria-label={`${c.them[0]} / ${c.me[0]}`} className="grid gap-5 px-[var(--gutter)] pb-[clamp(5rem,3rem+7vw,10rem)] md:grid-cols-2">
        <Reveal x={-40} y={0} className="rounded-[28px] border-[1.5px] border-dashed border-line p-8 text-muted">
          <h2 className="m-0 mb-5 font-heading text-2xl font-semibold tracking-[-0.03em] text-muted">{c.them[0]}</h2>
          <ul className="m-0 grid list-none gap-3 p-0">
            {c.them[1].map((item) => (
              <li key={item}>
                <span aria-hidden="true">— </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal x={40} y={0} className="dark rounded-[28px] bg-[var(--code-bg)] p-8 text-ink">
          <h2 className="m-0 mb-5 font-heading text-2xl font-semibold tracking-[-0.03em] text-ink">{c.me[0]}</h2>
          <ul className="m-0 grid list-none gap-3 p-0">
            {c.me[1].map((item) => (
              <li key={item}>
                <span aria-hidden="true" className="font-bold text-highlight">
                  ✓{" "}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Linha temporal */}
      <section aria-labelledby="passos-titulo" className="px-[var(--gutter)] pb-[clamp(3rem,2rem+4vw,6rem)]">
        <Lines id="passos-titulo" className={type.h2} lines={[c.stepsTitle[0], <Mark key="m">{c.stepsTitle[1]}</Mark>]} />
        <Timeline steps={c.steps} gets={c.gets} />
      </section>

      {/* Garantias em fundo escuro */}
      <DarkSection labelledBy="garantias-titulo" className="px-[var(--gutter)] py-[clamp(5rem,3rem+7vw,10rem)]">
        <div className="px-[clamp(0rem,2vw,2rem)]">
          <Lines id="garantias-titulo" className={cn(type.h2, "max-w-[15ch]")} lines={[c.guaranteesTitle[0], <Mark key="m">{c.guaranteesTitle[1]}</Mark>]} />
          <Guarantees className="mt-14" />
        </div>
      </DarkSection>

      <FaqSection id="duvidas" title={[...c.faqTitle]} items={c.faq} />

      <ContactFinale lineA={c.contact[0]} lineB={c.contact[1]} />
    </div>
  );
}

function Timeline({
  steps,
  gets,
}: {
  steps: readonly (readonly [string, string, string, readonly string[]])[];
  gets: string;
}) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <ol ref={ref} className="relative m-0 mt-[clamp(3rem,2rem+3vw,5rem)] list-none p-0 pl-[clamp(2.5rem,2rem+3vw,5rem)]">
      <span aria-hidden="true" className="absolute top-0 bottom-0 left-[14px] w-0.5 bg-line" />
      <motion.span
        aria-hidden="true"
        className="anim-reveal absolute top-0 bottom-0 left-[14px] w-0.5 origin-top bg-ink"
        style={{ scaleY: reduce ? 1 : scaleY }}
      />
      {steps.map(([kicker, title, text, items], i) => (
        <Step key={title} index={i} kicker={kicker} title={title} text={text} items={items} gets={gets} />
      ))}
    </ol>
  );
}

function Step({
  index,
  kicker,
  title,
  text,
  items,
  gets,
}: {
  index: number;
  kicker: string;
  title: string;
  text: string;
  items: readonly string[];
  gets: string;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotionSafe();
  // Cada passo acende quando chega a 60% da altura do ecrã.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "start 0.6"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const dot = useTransform(scrollYProgress, [0.9, 1], [1, 1.2]);
  return (
    <motion.li
      ref={ref}
      style={{ opacity: reduce ? 1 : opacity }}
      className="anim-reveal relative grid gap-x-16 gap-y-8 pb-[clamp(4rem,3rem+4vw,8rem)] last:pb-0 lg:grid-cols-[6fr_5fr]"
    >
      <motion.span
        aria-hidden="true"
        style={{ scale: reduce ? 1 : dot }}
        className="absolute top-2 left-[calc(-1*clamp(2.5rem,2rem+3vw,5rem)+7px)] size-4 rounded-full border-2 border-ink bg-highlight"
      />
      <div>
        <p className="m-0 font-mono text-sm text-muted">
          {String(index + 1).padStart(2, "0")} · {kicker}
        </p>
        <h3 className="m-0 mt-2.5 font-heading text-[clamp(1.75rem,1.2rem+2vw,3rem)] leading-none font-semibold tracking-[-0.04em] text-ink">{title}</h3>
        <p className="m-0 mt-4 max-w-[42ch] text-muted">{text}</p>
      </div>
      <div className="self-start rounded-[20px] border border-line bg-surface p-6">
        <p className="m-0 mb-3 font-mono text-[0.8125rem] text-muted">{gets}</p>
        <ul className="m-0 grid list-none gap-2 p-0 text-ink">
          {items.map((item) => (
            <li key={item}>
              <span aria-hidden="true" className="font-bold">
                ✓{" "}
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </motion.li>
  );
}
