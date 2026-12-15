"use client";

/* ============================================================
   Sobre do redesign "super clean" (design/redesign-clean/sobre.html):
   retrato, números a contar, frase que acende, "Como penso" e o
   assistente (questionário real) que abre no próprio sítio.
   ============================================================ */

import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import { PROJECTS } from "@/content/projects";
import { useLanguage } from "@/context/LanguageContext";
import { ContactEnd, Head } from "@/components/clean/Blocks";
import { Lines, Roll, Words } from "@/components/clean/Text";
import { Count } from "@/components/clean/Widgets";

const ProjectQuiz = dynamic(() => import("@/components/interactive/ProjectQuiz").then((m) => m.ProjectQuiz));

const COPY = {
  pt: {
    kicker: "Sobre",
    title: ["Olá, sou", "o Mateus."],
    lead: "Programador web freelance em Lisboa. Faço sites para pequenos negócios, porque é aí que um bom site faz mais diferença.",
    stats: ["sites publicados", "horas para responder, no máximo", "% do código e domínio seus"],
    statement: "Cada contacto conta. O dono de um pequeno negócio sabe o nome de cada cliente, e o site tem de estar à altura disso.",
    think: "Como penso.",
    rows: [
      ["Resultados primeiro", "Cada secção existe para levar a um contacto."],
      ["Sem peso a mais", "Código limpo, sem templates lentos."],
      ["Sem intermediários", "Fala sempre com quem programa."],
      ["Independência", "Fica com tudo e aprende a gerir."],
    ],
    quizTitle: ["Não sabe que tipo", "de site precisa?"],
    quizSub: "Responda a 4 perguntas e o assistente recomenda a solução certa.",
    quizCta: "Iniciar assistente",
    contact: ["Vamos", "conversar?"] as [string, string],
  },
  en: {
    kicker: "About",
    title: ["Hi, I'm", "Mateus."],
    lead: "Freelance web developer in Lisbon. I build sites for small businesses, because that's where a good site makes the biggest difference.",
    stats: ["published sites", "hours to reply, at most", "% of the code and domain are yours"],
    statement: "Every enquiry counts. A small business owner knows every customer by name, and the site has to live up to that.",
    think: "How I think.",
    rows: [
      ["Results first", "Every section exists to lead to an enquiry."],
      ["No extra weight", "Clean code, no slow templates."],
      ["No middlemen", "You always talk to the developer."],
      ["Independence", "You keep everything and learn to run it."],
    ],
    quizTitle: ["Not sure what kind", "of site you need?"],
    quizSub: "Answer 4 questions and the assistant recommends the right solution.",
    quizCta: "Start the assistant",
    contact: ["Shall we", "talk?"] as [string, string],
  },
};

export function SobreView() {
  const { isEnglish } = useLanguage();
  const c = isEnglish ? COPY.en : COPY.pt;
  const [quiz, setQuiz] = useState(false);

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
          </div>
          <div className="portrait wipe">
            <Image src="/sobre/mateus-retrato.webp" alt="Mateus Mendes" width={800} height={1000} sizes="(max-width: 800px) 360px, 520px" priority />
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <div className="stats">
          {[PROJECTS.length, 24, 100].map((v, i) => (
            <div key={i} className="stat rv" style={{ ["--i" as string]: i }}>
              <b>
                <Count value={v} />
              </b>
              <span>{c.stats[i]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="statement wrap">
        <Words text={c.statement} />
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <Head title={[c.think]} />
        <div className="list">
          {c.rows.map(([h, p], i) => (
            <div key={h} className="row rv" style={{ ["--i" as string]: i }}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{h}</h3>
              <p>{p}</p>
              <span />
            </div>
          ))}
        </div>
      </section>

      <section id="assistente" className="wrap center" style={{ paddingTop: 0 }}>
        <Lines className="big" lines={c.quizTitle} />
        <p className="muted rv" style={{ margin: "1.25rem auto 0", maxWidth: "40ch" }}>
          {c.quizSub}
        </p>
        {quiz ? (
          <div style={{ marginTop: "2.5rem", textAlign: "left" }}>
            <ProjectQuiz />
          </div>
        ) : (
          <div className="rv" style={{ marginTop: "2rem" }}>
            <button type="button" className="btn" onClick={() => setQuiz(true)}>
              <Roll>{c.quizCta}</Roll>
              <span className="arrow">→</span>
            </button>
          </div>
        )}
      </section>

      <ContactEnd lines={c.contact} />
    </div>
  );
}
