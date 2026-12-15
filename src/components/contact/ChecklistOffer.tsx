"use client";

/* ============================================================
   Oferta do checklist de conversão (página de contacto).
   Cartão escuro, na mesma linguagem do simulador do Avaliador:
   à esquerda o pedido do email; à direita uma "folha" do PDF onde
   os 4 primeiros pontos dá para marcar (anel "x de 12") e os outros
   8 aparecem desfocados, com o selo "no PDF".
   Envia para a API real (/api/newsletter) e, depois do visto animado,
   segue para a página de agradecimento.
   Pontos (títulos reais do PDF): scripts/generate-lead-magnet.ts.
   ============================================================ */

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { Roll } from "@/components/clean/Text";

const COPY = {
  pt: {
    free: "Grátis",
    format: "PDF · 12 pontos",
    title: "Receba o checklist de conversão.",
    desc: "Os 12 pontos que fazem um site trazer contactos. Experimente os primeiros aqui ao lado.",
    email: "O seu email",
    send: "Receber",
    sending: "A enviar…",
    done: "Enviado. Veja o seu email.",
    invalid: "Escreva um email válido.",
    error: "Ocorreu um erro. Tente novamente.",
    note: "Sem spam. Cancela a subscrição com um clique.",
    docTitle: "Checklist de conversão",
    of: (n: number) => `${n} de 12 pontos marcados`,
    items: [
      "O site abre em menos de 2,5 s no telemóvel",
      "Diz o que faz e para quem no primeiro ecrã",
      "Há um botão de contacto à vista",
      "Tem prova real (projetos, avaliações)",
    ],
    locked: ["Formulário de contacto simples", "Contacto direto com um toque", "SEO técnico básico"],
    more: "+ 8 pontos no PDF",
    allDone: "4 de 4. Os outros 8 estão no PDF.",
  },
  en: {
    free: "Free",
    format: "PDF · 12 points",
    title: "Get the conversion checklist.",
    desc: "The 12 points that make a website bring in enquiries. Try the first ones right here.",
    email: "Your email",
    send: "Get it",
    sending: "Sending…",
    done: "Sent. Check your inbox.",
    invalid: "Please enter a valid email.",
    error: "Something went wrong. Please try again.",
    note: "No spam. Unsubscribe in one click.",
    docTitle: "Conversion checklist",
    of: (n: number) => `${n} of 12 points checked`,
    items: [
      "The site loads in under 2.5 s on mobile",
      "It says what you do and for whom on the first screen",
      "There is a visible contact button",
      "It shows real proof (projects, reviews)",
    ],
    locked: ["A simple contact form", "One-tap direct contact", "Basic technical SEO"],
    more: "+ 8 points in the PDF",
    allDone: "4 of 4. The other 8 are in the PDF.",
  },
};

const VALID = /\S+@\S+\.\S+/;
const RING = 2 * Math.PI * 19;

export function ChecklistOffer() {
  const { isEnglish } = useLanguage();
  const router = useRouter();
  const c = isEnglish ? COPY.en : COPY.pt;
  const [checked, setChecked] = useState<boolean[]>([false, false, false, false]);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [shake, setShake] = useState(0);
  const n = checked.filter(Boolean).length;
  const all = n === c.items.length;
  const ready = VALID.test(email);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!ready) {
      setError(c.invalid);
      setShake((s) => s + 1);
      requestAnimationFrame(() => document.getElementById("nl-email")?.focus());
      return;
    }
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, locale: isEnglish ? "en" : "pt" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || c.error);
      setStatus("done");
      // emailed=false: o email não seguiu, a página de agradecimento manda descarregar ali.
      const next = `/newsletter/obrigado?email=${encodeURIComponent(email)}${data.emailed === false ? "&enviado=0" : ""}`;
      window.setTimeout(() => router.push(next), 1400);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : c.error);
    }
  }

  return (
    <section className="wrap" style={{ paddingTop: 0 }} aria-labelledby="checklist-titulo">
      <div className={`ck rv${status === "done" ? " sent" : ""}`}>
        <div className="ck-in">
          <p className="ck-kicker">
            <span className="ck-free">{c.free}</span>
            <span>{c.format}</span>
          </p>
          <h2 id="checklist-titulo" className="ck-title">
            {c.title}
          </h2>
          <p className="ck-lead">{c.desc}</p>

          {status === "done" ? (
            <p className="nl-done" role="status">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10.5" />
                <path d="M7 12.5l3.2 3.2L17 9" />
              </svg>
              <span>{c.done}</span>
            </p>
          ) : (
            <form
              key={shake}
              className={`ck-field nl${ready ? " ready" : ""}${shake ? " shake" : ""}`}
              onSubmit={onSubmit}
              noValidate
            >
              <label className="sr-only" htmlFor="nl-email">
                Email
              </label>
              <input
                id="nl-email"
                type="email"
                autoComplete="email"
                placeholder={c.email}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                aria-invalid={!!error || undefined}
                aria-describedby={error ? "nl-error" : "nl-note"}
                disabled={status === "loading"}
              />
              <button className="ck-btn" type="submit" disabled={status === "loading"}>
                {status === "loading" ? c.sending : <Roll>{c.send}</Roll>}
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </form>
          )}
          {error ? (
            <p id="nl-error" role="alert" className="ck-err">
              {error}
            </p>
          ) : null}
          <p id="nl-note" className="ck-note">
            {c.note}
          </p>
        </div>

        <div className="ck-stage">
          <div className="ck-sheet-back" aria-hidden="true" />
          <div className={`ck-sheet${all ? " all" : ""}`}>
            <div className="ck-head">
              <div>
                <span className="ck-tag" aria-hidden="true">
                  PDF
                </span>
                <b>{c.docTitle}</b>
              </div>
              <div className="ck-ring" role="img" aria-label={c.of(n)}>
                <svg viewBox="0 0 44 44" aria-hidden="true">
                  <circle cx="22" cy="22" r="19" />
                  <circle cx="22" cy="22" r="19" className="on" style={{ strokeDasharray: RING, strokeDashoffset: RING * (1 - n / 12) }} />
                </svg>
                <span aria-hidden="true">
                  {n}
                  <small>/12</small>
                </span>
              </div>
            </div>

            <ul className="ck-list">
              {c.items.map((item, i) => (
                <li key={item}>
                  <button
                    type="button"
                    className="ck-item"
                    aria-pressed={checked[i]}
                    onClick={() => setChecked((prev) => prev.map((v, k) => (k === i ? !v : v)))}
                  >
                    <span className="ck-num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="ck-txt">{item}</span>
                    <span className="ck-box" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>

            <div className="ck-locked">
              <ul aria-hidden="true">
                {c.locked.map((item, i) => (
                  <li key={item}>
                    <span className="ck-num">{String(i + 5).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="ck-more" aria-live="polite">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
                  <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
                </svg>
                {all ? c.allDone : c.more}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
