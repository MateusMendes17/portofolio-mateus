"use client";

/* ============================================================
   Secções por baixo da ferramenta do Avaliador (redesign "super clean",
   design/redesign-clean/avaliador.html): como funciona, a nota deste
   site num anel que enche com o scroll, as 7 áreas com o peso de cada
   uma, frase que acende, perguntas e contacto.
   A ferramenta em si está em AvaliadorView.
   ============================================================ */

import { SITE_METRICS } from "@/content/site-metrics";
import { useLanguage } from "@/context/LanguageContext";
import { ContactEnd, Head } from "@/components/clean/Blocks";
import { Lines, Words } from "@/components/clean/Text";
import { Faq, Ring } from "@/components/clean/Widgets";

/** Categorias e pesos reais do Avaliador (ver docs/avaliador-metodologia.md). */
const AUDIT_CATEGORIES = [
  { pt: "Segurança e base", en: "Security & basics", weight: 18 },
  { pt: "SEO técnico", en: "Technical SEO", weight: 18 },
  { pt: "Mobile e usabilidade", en: "Mobile & usability", weight: 14 },
  { pt: "Desempenho (Google PageSpeed)", en: "Performance (Google PageSpeed)", weight: 14 },
  { pt: "Acessibilidade básica", en: "Basic accessibility", weight: 12 },
  { pt: "Conteúdo e conversão", en: "Content & conversion", weight: 12 },
  { pt: "Peso da página", en: "Page weight", weight: 12 },
] as const;

const COPY = {
  pt: {
    steps: [
      ["Escreva o endereço", "O do seu site, ou o de um concorrente."],
      ["O Avaliador analisa", "Lê a página como o Google e mede a velocidade no PageSpeed."],
      ["Receba a nota", "Com os problemas ordenados por prioridade e o PDF para guardar."],
    ],
    stepsLabel: "Como funciona",
    pinEyebrow: "Exemplo real",
    pinTitle: (n: number) => [`Este site teve ${n}.`, "Eu também tenho", "trabalho a fazer."],
    pinSub: "O relatório mostra primeiro o que conta mais. Estes são os tipos de problema que aparecem:",
    issues: [
      ["Alta", "A página demora a mostrar o conteúdo principal no telemóvel"],
      ["Alta", "Falta a descrição que aparece nos resultados do Google"],
      ["Média", "Imagens sem texto alternativo"],
      ["Baixa", "Falta a política de privacidade no rodapé"],
    ],
    pinNote: (date: string) =>
      `Nota deste site no Avaliador, medida a ${date}. Os problemas acima são exemplos de tipos, não o relatório desse dia.`,
    of: "de 100",
    weightsTitle: ["O que o", "Avaliador mede."],
    weightsSub: "Sete áreas, com o peso que cada uma tem na nota final.",
    weight: "peso",
    statement: "Uma nota baixa não é uma sentença. É uma lista de tarefas. A maioria dos problemas resolve-se em dias, não em meses.",
    statementLabel: "Sobre a nota",
    faqTitle: ["Sobre o", "Avaliador"],
    faq: [
      ["É mesmo grátis?", "Sim. Não pede email para ver o resultado. O PDF pode ser descarregado logo; o email só é usado se pedir que lho envie."],
      ["Guardam o meu relatório?", "Não fica em nenhuma base de dados. O resultado fica em memória no servidor durante uma hora, para gerar o PDF sem voltar a analisar, e depois é apagado."],
      ["Porque é que a nota muda entre medições?", "A velocidade vem do Google PageSpeed, que varia um pouco de medição para medição. Por isso cada número tem a data."],
      ["Posso avaliar o site de um concorrente?", "Pode, e pode comparar os dois lado a lado com a opção de comparar."],
    ],
    contact: ["Quer que eu", "corrija isto?"],
  },
  en: {
    steps: [
      ["Enter the address", "Your site's, or a competitor's."],
      ["The Evaluator checks it", "It reads the page like Google and measures speed with PageSpeed."],
      ["Get the score", "With problems ordered by priority and a PDF to keep."],
    ],
    stepsLabel: "How it works",
    pinEyebrow: "A real example",
    pinTitle: (n: number) => [`This site scored ${n}.`, "I have work", "to do too."],
    pinSub: "The report shows what matters most first. These are the kinds of problem it finds:",
    issues: [
      ["High", "The page takes long to show its main content on mobile"],
      ["High", "Missing the description shown in Google results"],
      ["Medium", "Images without alternative text"],
      ["Low", "No privacy policy in the footer"],
    ],
    pinNote: (date: string) =>
      `This site's score in the Evaluator, measured on ${date}. The problems above are example types, not that day's report.`,
    of: "out of 100",
    weightsTitle: ["What the", "Evaluator measures."],
    weightsSub: "Seven areas, with the weight each one has in the final score.",
    weight: "weight",
    statement: "A low score is not a verdict. It is a to-do list. Most problems are fixed in days, not months.",
    statementLabel: "About the score",
    faqTitle: ["About the", "Evaluator"],
    faq: [
      ["Is it really free?", "Yes. No email is needed to see the result. The PDF can be downloaded right away; your email is only used if you ask me to send it."],
      ["Do you keep my report?", "It is not stored in any database. The result stays in the server memory for one hour, so the PDF can be made without re-running the check, and is then deleted."],
      ["Why does the score change between runs?", "Speed comes from Google PageSpeed, which varies a little from run to run. That is why every number has a date."],
      ["Can I check a competitor's site?", "Yes, and you can compare both side by side with the compare option."],
    ],
    contact: ["Want me to", "fix this?"],
  },
};

export function AvaliadorExplainer() {
  const { isEnglish } = useLanguage();
  const c = isEnglish ? COPY.en : COPY.pt;
  const site = SITE_METRICS.site;
  return (
    <div className="cl" data-hide-print>
      <section className="wrap" aria-label={c.stepsLabel}>
        <ol className="grid3 m-0 list-none p-0">
          {c.steps.map(([title, text], i) => (
            <li key={title} className="rv" style={{ ["--i" as string]: i }}>
              <span className="muted" style={{ fontSize: ".875rem" }}>{String(i + 1).padStart(2, "0")}</span>
              <h2 style={{ marginTop: ".75rem", fontSize: "1.25rem", letterSpacing: "-0.02em" }}>{title}</h2>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {site ? (
        <section className="wrap" style={{ paddingTop: 0 }}>
          <div className="two">
            <Ring value={site.overall} caption={<span className="muted" style={{ fontSize: ".875rem" }}>{c.of}</span>} />
            <div>
              <p className="kicker muted rv" style={{ fontSize: ".875rem", marginBottom: "1rem" }}>{c.pinEyebrow}</p>
              <Lines className="big" lines={c.pinTitle(site.overall)} />
              <p className="muted rv" style={{ marginTop: "1.25rem" }}>{isEnglish ? `This site's score in the Website Checker, measured on ${site.measuredAt}.` : `Nota deste site no Avaliador, medida a ${site.measuredAt}.`}</p>
            </div>
          </div>
        </section>
      ) : null}

      <section className="wrap" style={{ paddingTop: 0 }}>
        <Head title={[`${c.weightsTitle[0]} ${c.weightsTitle[1]}`]} />
        <p className="muted rv" style={{ marginTop: "-2rem", marginBottom: "2.5rem" }}>{c.weightsSub}</p>
        <ul className="bars" data-bars>
          {AUDIT_CATEGORIES.map((cat, i) => (
            <li key={cat.pt} style={{ ["--i" as string]: i, ["--w" as string]: (cat.weight / 18).toFixed(3) }}>
              <div className="lab">
                <span>{isEnglish ? cat.en : cat.pt}</span>
                <span>{cat.weight}%</span>
              </div>
              <div className="t" aria-hidden="true"><i /></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="statement wrap" aria-label={c.statementLabel}>
        <Words text={c.statement} />
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <Head title={[`${c.faqTitle[0]} ${c.faqTitle[1]}.`]} center />
        <Faq items={c.faq.map(([q, a]) => ({ q, a }))} />
      </section>

      <ContactEnd lines={[c.contact[0], c.contact[1]]} />
    </div>
  );
}
