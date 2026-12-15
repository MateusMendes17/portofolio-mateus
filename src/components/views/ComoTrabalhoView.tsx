"use client";

/* ============================================================
   Como trabalho do redesign "super clean"
   (design/redesign-clean/como-trabalho.html): retrato a revelar-se,
   quatro passos numa linha horizontal presa ao scroll (lista no
   telemóvel), agência vs. comigo e dúvidas.
   ============================================================ */

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { ContactEnd, Head } from "@/components/clean/Blocks";
import { Lines, Roll } from "@/components/clean/Text";
import { Faq } from "@/components/clean/Widgets";

const COPY = {
  pt: {
    kicker: "Como trabalho",
    title: ["Fala com quem", "escreve o código."],
    lead: "Sem gestores de conta nem intermediários. Do primeiro contacto ao site no ar, é sempre comigo.",
    cta: "Marcar 15 minutos",
    stepsTitle: "Quatro passos.",
    steps: [
      ["Conversa", "15 minutos, grátis. Percebo o negócio e o que o site tem de conseguir."],
      ["Proposta", "Preço fechado, prazo e a estrutura das páginas, antes de qualquer código."],
      ["Construção", "Testado no telemóvel e no computador. Vai vendo tudo num link privado."],
      ["Lançamento", "No ar com o seu domínio, e aprende a mudar textos e fotos sozinho."],
    ],
    them: "Numa agência típica",
    themList: ["Fala com um gestor de conta", "Orçamento que cresce", "Template adaptado", "Site preso ao fornecedor"],
    me: "Comigo",
    meList: ["Fala com quem programa", "Preço fechado na proposta", "Desenhado de raiz", "Código e domínio seus"],
    faqTitle: "Dúvidas.",
    faq: [
      ["Quanto custa?", "Depende do que o site tem de fazer. Na proposta fica um preço fechado; se algo mudar a meio, falamos antes de mudar o valor."],
      ["Quanto tempo demora?", "A data de entrega fica escrita na proposta. Um site institucional costuma levar poucas semanas."],
      ["Preciso de ter textos, fotos e logótipo?", "Não é obrigatório. Ajudo com a estrutura dos textos e a escolher fotografias adequadas à sua área."],
      ["Como acompanho o projeto?", "Pelo canal que preferir (WhatsApp, email ou chamada), com um link de teste para ver o site antes de ir para o ar."],
      ["E se precisar de mudanças depois?", "Pode fazê-las sozinho no painel, pedir-mas pontualmente, ou ter um plano de manutenção sem fidelização."],
    ],
    contact: ["Começamos com", "15 minutos?"] as [string, string],
  },
  en: {
    kicker: "How I work",
    title: ["Talk to the person", "who writes the code."],
    lead: "No account managers or middlemen. From the first message to the site going live, it's always me.",
    cta: "Book 15 minutes",
    stepsTitle: "Four steps.",
    steps: [
      ["Chat", "15 minutes, free. I learn about the business and what the site has to achieve."],
      ["Proposal", "Fixed price, date and page structure, before any code."],
      ["Build", "Tested on phone and desktop. You follow everything on a private link."],
      ["Launch", "Live on your domain, and you learn to change text and photos yourself."],
    ],
    them: "At a typical agency",
    themList: ["You talk to an account manager", "A quote that keeps growing", "An adapted template", "A site locked to the supplier"],
    me: "With me",
    meList: ["You talk to the developer", "Fixed price in the proposal", "Designed from scratch", "Code and domain are yours"],
    faqTitle: "Questions.",
    faq: [
      ["How much does it cost?", "It depends on what the site has to do. The proposal has a fixed price; if something changes midway, we talk before the price changes."],
      ["How long does it take?", "The delivery date is written in the proposal. A business website usually takes a few weeks."],
      ["Do I need copy, photos and a logo?", "Not necessarily. I help with the structure of the text and choosing photos that fit your field."],
      ["How do I follow the project?", "On the channel you prefer (WhatsApp, email or call), with a test link to see the site before it goes live."],
      ["What if I need changes later?", "You can make them yourself in the panel, ask me for one-off changes, or have a maintenance plan with no lock-in."],
    ],
    contact: ["Shall we start with", "15 minutes?"] as [string, string],
  },
};

export function ComoTrabalhoView() {
  const { isEnglish } = useLanguage();
  const c = isEnglish ? COPY.en : COPY.pt;

  return (
    <div className="cl">
      <section className="page-hero wrap" data-load>
        <div className="intro">
          <div>
            <p className="kicker rv">{c.kicker}</p>
            <Lines as="h1" lines={c.title} />
            <p className="lead rv" style={{ ["--i" as string]: 3 }}>
              {c.lead}
            </p>
            <div className="rv" style={{ ["--i" as string]: 4, marginTop: "2rem" }}>
              <Link className="btn" href="/contacto">
                <Roll>{c.cta}</Roll>
                <span className="arrow">→</span>
              </Link>
            </div>
          </div>
          <div className="portrait wipe">
            <Image src="/sobre/mateus-retrato.webp" alt="Mateus Mendes" width={800} height={1000} sizes="(max-width: 800px) 360px, 520px" priority />
          </div>
        </div>
      </section>

      <section className="hscroll" aria-label={c.stepsTitle}>
        <div className="stk">
          <div className="wrap" style={{ width: "100%" }}>
            <Lines className="big" lines={[c.stepsTitle]} />
          </div>
          <ol className="track m-0 list-none" style={{ marginTop: "3rem" }}>
            {c.steps.map(([h, p], i) => (
              <li key={h} className="hstep">
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{h}</h3>
                <p>{p}</p>
              </li>
            ))}
          </ol>
          <div className="hbar" aria-hidden="true">
            <i />
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="vs">
          <div className="them rv">
            <h3 className="muted">{c.them}</h3>
            <ul>
              {c.themList.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="rv" style={{ ["--i" as string]: 1 }}>
            <h3>{c.me}</h3>
            <ul>
              {c.meList.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <Head title={[c.faqTitle]} center />
        <Faq items={c.faq.map(([q, a]) => ({ q, a }))} />
      </section>

      <ContactEnd lines={c.contact} />
    </div>
  );
}
