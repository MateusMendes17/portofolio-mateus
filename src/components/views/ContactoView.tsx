"use client";

/* ============================================================
   Contacto do redesign "super clean" (design/redesign-clean/contacto.html):
   canais em linhas (email com copiar, WhatsApp, chamada), o formulário
   real em passos (ou o calendário Cal.com no separador "Marcar chamada"),
   o checklist interativo, perguntas e a frase que acende.
   ============================================================ */

import { useState } from "react";
import { scrollToY } from "@/components/motion/SmoothScroll";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { ContactForm } from "@/components/forms/ContactForm";
import { ChecklistOffer } from "@/components/contact/ChecklistOffer";
import { CAL_EVENTS, SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { Head } from "@/components/clean/Blocks";
import { Lines, Words } from "@/components/clean/Text";
import { Faq, Tabs } from "@/components/clean/Widgets";

// O calendário (Cal.com) só é descarregado quando se abre o separador "Marcar chamada".
const CallBooking = dynamic(() => import("@/components/contact/CallBooking").then((m) => m.CallBooking), { ssr: false });

type Tab = "mensagem" | "chamada";

export function ContactoView({ initialTab = "mensagem" }: { initialTab?: Tab }) {
  const { t, isEnglish } = useLanguage();
  const pathname = usePathname();
  const hasCal = CAL_EVENTS.length > 0;
  const durations = CAL_EVENTS.map((e) => e.minutes).join(isEnglish ? " or " : " ou ");
  // Separador ativo: ?aba=chamada abre o calendário (só existe com NEXT_PUBLIC_CAL_URL).
  const [tab, setTab] = useState<Tab>(hasCal && initialTab === "chamada" ? "chamada" : "mensagem");
  const [copied, setCopied] = useState(false);
  const whatsapp = getWhatsAppUrl(pathname, isEnglish ? "en" : "pt", "contacto");

  function selectTab(next: Tab, scroll = false) {
    setTab(next);
    const url = new URL(window.location.href);
    if (next === "chamada") url.searchParams.set("aba", "chamada");
    else url.searchParams.delete("aba");
    window.history.replaceState(null, "", url);
    const panel = scroll ? document.getElementById("contacto-painel") : null;
    if (panel) scrollToY(panel.getBoundingClientRect().top + window.scrollY - 96);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  }

  const c = isEnglish
    ? {
        kicker: "Contact",
        title: ["Tell me about", "your project."],
        lead: "I reply within 24 hours, with an honest answer.",
        copy: "Copy",
        copied: "Copied ✓",
        call: "Call",
        callValue: `Book ${durations} minutes`,
        networks: "Elsewhere",
        message: "Send a message",
        book: "Book a call",
        tabsLabel: "How would you like to get in touch?",
        pick: "Pick a day and time",
        pickSub: "No commitment. We talk about your site or project and what the next step could be. You get the confirmation by email.",
        faq: "Questions.",
        statement: "A message arrives. I reply within 24 hours and, if it makes sense, you get a proposal with a fixed price.",
      }
    : {
        kicker: "Contacto",
        title: ["Conte-me sobre", "o seu projeto."],
        lead: "Respondo em menos de 24 horas, com uma resposta honesta.",
        copy: "Copiar",
        copied: "Copiado ✓",
        call: "Chamada",
        callValue: `Marcar ${durations} minutos`,
        networks: "Noutros sítios",
        message: "Enviar mensagem",
        book: "Marcar chamada",
        tabsLabel: "Como prefere falar comigo?",
        pick: "Escolha o dia e a hora",
        pickSub: "Sem compromisso. Falamos do seu site ou projeto e do que pode ser o próximo passo. Recebe a confirmação por email.",
        faq: "Perguntas.",
        statement: "Uma mensagem chega. Respondo em menos de 24 horas e, se fizer sentido, recebe uma proposta com preço fechado.",
      };

  return (
    <div className="cl">
      <section className="page-hero wrap" data-load>
        <p className="kicker rv">{c.kicker}</p>
        <Lines as="h1" lines={c.title} />
        <p className="lead rv" style={{ ["--i" as string]: 3 }}>
          {c.lead}
        </p>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }} data-load>
        <div className="cgrid">
          <div className="rv" style={{ ["--i" as string]: 4 }}>
            <div className="channels">
              <div className="channel">
                <div>
                  <small>Email</small>
                  <b>
                    <a href={`mailto:${SITE_CONFIG.email}`} style={{ textDecoration: "none" }}>
                      {SITE_CONFIG.email}
                    </a>
                  </b>
                </div>
                <button type="button" onClick={copyEmail} aria-live="polite">
                  {copied ? c.copied : c.copy}
                </button>
              </div>
              <a className="channel" href={whatsapp} target="_blank" rel="noopener noreferrer">
                <div>
                  <small>WhatsApp</small>
                  <b>{SITE_CONFIG.phone}</b>
                </div>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </a>
              {hasCal ? (
                <button
                  type="button"
                  className="channel"
                  style={{ width: "100%", background: "none", border: 0, borderBottom: "1px solid var(--line)", cursor: "pointer", textAlign: "left" }}
                  onClick={() => selectTab("chamada", true)}
                >
                  <div>
                    <small>{c.call}</small>
                    <b>{c.callValue}</b>
                  </div>
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              ) : null}
              <div className="channel">
                <div>
                  <small>{t.contact.locationLabel}</small>
                  <b>{t.contact.location}</b>
                </div>
              </div>
            </div>
            <p className="muted" style={{ marginTop: "1.5rem", fontSize: ".875rem", display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
              <span>{c.networks}:</span>
              <a className="link" href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a className="link" href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </p>
          </div>

          <div id="contacto-painel" className="rv scroll-mt-24" style={{ ["--i" as string]: 1, minWidth: 0 }}>
            {hasCal ? (
              <div style={{ marginBottom: "1rem" }}>
                <Tabs
                  items={[
                    { id: "mensagem" as Tab, label: c.message },
                    { id: "chamada" as Tab, label: c.book },
                  ]}
                  value={tab}
                  onChange={(v) => selectTab(v)}
                  label={c.tabsLabel}
                />
              </div>
            ) : null}
            {tab === "chamada" && hasCal ? (
                <div className="form">
                  <h2 style={{ fontSize: "1.375rem" }}>{c.pick}</h2>
                  <p className="muted" style={{ marginTop: ".5rem", marginBottom: "1.25rem", fontSize: ".9375rem" }}>
                    {c.pickSub}
                  </p>
                  <CallBooking events={CAL_EVENTS} />
                </div>
              ) : (
                <ContactForm />
              )}
          </div>
        </div>
      </section>

      <ChecklistOffer />

      <section className="wrap" style={{ paddingTop: 0 }}>
        <Head title={[c.faq]} center />
        <Faq items={t.contact.faq.map((f) => ({ q: f.q, a: f.a }))} />
      </section>

      <section className="statement wrap">
        <Words text={c.statement} />
      </section>
    </div>
  );
}
