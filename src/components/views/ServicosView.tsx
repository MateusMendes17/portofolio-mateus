"use client";

/* ============================================================
   Serviços do redesign "super clean" (design/redesign-clean/servicos.html):
   acordeão com os cinco serviços (cada um leva à sua página), frase que
   acende, "Incluído sempre" e as perguntas frequentes.
   ============================================================ */

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ContactEnd, Head } from "@/components/clean/Blocks";
import { Lines, Words } from "@/components/clean/Text";
import { Faq } from "@/components/clean/Widgets";

const IMG = [
  "/projetos/mendes-valadares/cover.webp",
  "/projetos/barbearia-sete-colinas/cover.webp",
  "/projetos/torra-lusa/cover.webp",
  "/projetos/lumina/cover.webp",
  "/projetos/dentilusa/cover.webp",
];
const SLUGS = ["websites", "landing-pages", "lojas-online", "web-apps", "manutencao"];

const COPY = {
  pt: {
    kicker: "Serviços",
    title: ["Do site simples", "à loja completa."],
    lead: "Desenhado e programado de raiz para o seu negócio, com o código, o domínio e os dados em seu nome.",
    more: "Saber mais",
    items: [
      ["Websites institucionais", "Para empresas e profissionais que precisam de transmitir confiança e receber contactos.", ["Design feito à medida da marca", "SEO técnico desde o primeiro dia", "WhatsApp, mapa e formulário ligados", "Área para editar textos e fotos"]],
      ["Landing pages", "Páginas focadas numa só ação, para campanhas no Google, Facebook ou Instagram.", ["Estrutura pensada para converter", "Carregamento rápido", "Pixels e Analytics configurados"]],
      ["Lojas online", "Venda com os pagamentos que os clientes portugueses já usam.", ["MB WAY, Multibanco e cartão", "Checkout numa só página", "Produtos, stock e encomendas"]],
      ["Apps web e portais", "Marcações, áreas de cliente e painéis que poupam horas à equipa.", ["Contas e acessos seguros", "Base de dados à medida", "Automatiza tarefas repetidas"]],
      ["Manutenção e redesign", "Para sites antigos ou lentos que precisam de ficar rápidos e atuais.", ["Auditoria com o Avaliador", "Correções de velocidade e SEO", "Plano mensal sem fidelização"]],
    ] as [string, string, string[]][],
    statement: "Não vendo páginas. Vendo um caminho curto entre alguém que procura o seu serviço e o momento em que lhe liga.",
    included: "Incluído sempre.",
    grid: [
      ["O site é seu", "Código, domínio e acessos em seu nome."],
      ["Rápido no telemóvel", "Medido antes da entrega, com data."],
      ["Pronto para o Google", "Estrutura, sitemap e partilhas."],
      ["Muda sozinho", "Um painel simples para textos e fotos."],
      ["RGPD tratado", "HTTPS, consentimento e privacidade."],
      ["Fatura com NIF", "Tudo faturado, sem surpresas."],
    ],
    faq: "Dúvidas.",
    contact: ["Qual é o", "seu projeto?"] as [string, string],
  },
  en: {
    kicker: "Services",
    title: ["From a simple site", "to a full shop."],
    lead: "Designed and coded from scratch for your business, with the code, the domain and the data in your name.",
    more: "Learn more",
    items: [
      ["Business websites", "For companies and professionals who need to build trust and get enquiries.", ["Design made for the brand", "Technical SEO from day one", "WhatsApp, map and form connected", "An area to edit text and photos"]],
      ["Landing pages", "Pages focused on a single action, for Google, Facebook or Instagram campaigns.", ["Structure built to convert", "Fast loading", "Pixels and Analytics set up"]],
      ["Online shops", "Sell with the payments Portuguese customers already use.", ["MB WAY, Multibanco and card", "One-page checkout", "Products, stock and orders"]],
      ["Web apps and portals", "Bookings, client areas and dashboards that save the team hours.", ["Secure accounts and access", "A database made to measure", "Automates repetitive tasks"]],
      ["Maintenance and redesign", "For old or slow sites that need to be fast and current.", ["Audit with the Website Checker", "Speed and SEO fixes", "Monthly plan, no lock-in"]],
    ] as [string, string, string[]][],
    statement: "I don't sell pages. I sell a short path between someone looking for your service and the moment they call you.",
    included: "Always included.",
    grid: [
      ["The site is yours", "Code, domain and access in your name."],
      ["Fast on mobile", "Measured before delivery, with a date."],
      ["Ready for Google", "Structure, sitemap and sharing."],
      ["Edit it yourself", "A simple panel for text and photos."],
      ["GDPR handled", "HTTPS, consent and privacy."],
      ["Proper invoices", "Everything invoiced, no surprises."],
    ],
    faq: "Questions.",
    contact: ["What's your", "project?"] as [string, string],
  },
};

export function ServicosView() {
  const { isEnglish, t } = useLanguage();
  const c = isEnglish ? COPY.en : COPY.pt;
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="cl">
      <section className="page-hero wrap" data-load>
        <p className="kicker rv">{c.kicker}</p>
        <Lines as="h1" lines={c.title} />
        <p className="lead rv" style={{ ["--i" as string]: 3 }}>
          {c.lead}
        </p>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <div className="faq acc" style={{ maxWidth: "none" }}>
          {c.items.map(([title, desc, list], i) => {
            const isOpen = open === i;
            return (
              <div key={SLUGS[i]} className={`q rv${isOpen ? " open" : ""}`} style={{ ["--i" as string]: i }}>
                <button type="button" aria-expanded={isOpen} aria-controls={`svc-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="m-0 text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] tracking-[-0.03em]">{title}</h2>
                  <span className="plus" aria-hidden="true" />
                </button>
                <div className="a" id={`svc-${i}`}>
                  <div>
                    <div className="inner">
                      <span />
                      <div>
                        <p className="muted">{desc}</p>
                        <ul style={{ marginTop: "1.25rem" }}>
                          {list.map((li) => (
                            <li key={li}>{li}</li>
                          ))}
                        </ul>
                        <Link className="link" href={`/servicos/${SLUGS[i]}`} style={{ display: "inline-block", marginTop: "1.5rem" }} tabIndex={isOpen ? 0 : -1}>
                          {c.more}
                        </Link>
                      </div>
                      <Image src={IMG[i]} alt="" width={960} height={600} sizes="(max-width: 760px) 100vw, 480px" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="statement wrap">
        <Words text={c.statement} />
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <Head title={[c.included]} />
        <div className="grid3">
          {c.grid.map(([h, p], i) => (
            <div key={h} className="rv" style={{ ["--i" as string]: i % 3 }}>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <Head title={[c.faq]} center />
        <Faq items={t.services.faq.items.map((f) => ({ q: f.q, a: f.a }))} />
      </section>

      <ContactEnd lines={c.contact} />
    </div>
  );
}
