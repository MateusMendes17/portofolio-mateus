"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import { Lines, Roll, Wave } from "./Text";

/** Fecho de todas as páginas: "Vamos falar?" com letras que saltam. */
export function ContactEnd({ lines, sub }: { lines?: [string, string]; sub?: string } = {}) {
  const { isEnglish, t } = useLanguage();
  const [a, b] = lines ?? (isEnglish ? ["Let's", "talk?"] : ["Vamos", "falar?"]);
  return (
    <section className="contact wrap" data-hide-whatsapp>
      <Lines lines={[<Wave key="a" text={a} />, <Wave key="b" text={b} />]} />
      {sub ? (
        <p className="muted rv" style={{ marginTop: "1.5rem" }}>
          {sub}
        </p>
      ) : null}
      <div className="ctas rv">
        <Link className="btn" href="/contacto">
          <Roll>{t.nav.cta}</Roll>
          <span className="arrow">→</span>
        </Link>
        <a className="link" href={`mailto:${SITE_CONFIG.email}`}>
          {SITE_CONFIG.email}
        </a>
      </div>
    </section>
  );
}

/** Cabeçalho de secção: título em linhas e link à direita. */
export function Head({
  title,
  href,
  more,
  center,
}: {
  title: string[];
  href?: string;
  more?: string;
  center?: boolean;
}) {
  return (
    <div className="head" style={center ? { justifyContent: "center" } : undefined}>
      <Lines lines={title} className={center ? "text-center" : undefined} />
      {href && more ? (
        <Link className="link rv" href={href}>
          {more}
        </Link>
      ) : null}
    </div>
  );
}

const AREAS = {
  pt: ["Segurança", "SEO", "Telemóvel", "Velocidade", "Acessibilidade", "Conteúdo", "Peso"],
  en: ["Security", "SEO", "Mobile", "Speed", "Accessibility", "Content", "Weight"],
};
const EXAMPLES = ["www.restaurante-lisboa.pt", "www.clinica-do-porto.pt", "www.a-minha-loja.pt"];

/**
 * Avaliador na home: exemplos que se escrevem no campo vazio e, ao enviar,
 * as 7 áreas a ficarem feitas antes de abrir o relatório verdadeiro
 * (/avaliador?url=…), onde a análise real corre.
 */
export function AuditScan() {
  const { isEnglish } = useLanguage();
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(-1); // -1 parado; 0..7 a analisar
  const areas = isEnglish ? AREAS.en : AREAS.pt;
  const busy = step >= 0;

  // Exemplos escritos letra a letra enquanto o campo está vazio e sem foco.
  // Escreve-se direto no placeholder (sem re-render) e pára fora do ecrã.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const field = input.current;
    if (!field) return;
    let ex = 0, ch = 0, del = false, timer = 0, visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      clearTimeout(timer);
      if (visible) type();
    });
    const type = () => {
      const el = input.current;
      if (!el || !visible) return;
      if (document.activeElement === el || el.value) {
        el.placeholder = "www.o-seu-site.pt";
        timer = window.setTimeout(type, 600);
        return;
      }
      const word = EXAMPLES[ex];
      ch += del ? -1 : 1;
      el.placeholder = word.slice(0, ch) + "|";
      let wait = del ? 35 : 75;
      if (!del && ch === word.length) { wait = 1600; del = true; }
      else if (del && ch === 0) { del = false; ex = (ex + 1) % EXAMPLES.length; wait = 400; }
      timer = window.setTimeout(type, wait);
    };
    io.observe(field);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (step < 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (step > areas.length) {
      const v = input.current?.value.trim() ?? "";
      router.push(v ? `/avaliador?url=${encodeURIComponent(v)}&analisar=1` : "/avaliador");
      return;
    }
    const id = window.setTimeout(() => setStep((s) => s + 1), step === areas.length ? 900 : reduce ? 60 : 420);
    return () => clearTimeout(id);
  }, [step, areas.length, router]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.current?.value.trim()) {
      input.current?.focus();
      return;
    }
    setStep(0);
  };

  const status = !busy
    ? ""
    : step >= areas.length
      ? isEnglish ? "Done. Opening the report…" : "Pronto. A abrir o relatório…"
      : `${Math.round((step / areas.length) * 100)}%`;

  return (
    <div className="audit-box rv">
      <form className="field" onSubmit={onSubmit} action="/avaliador">
        <label className="sr-only" htmlFor="home-audit">
          {isEnglish ? "Website address" : "Endereço do site"}
        </label>
        <input
          ref={input}
          id="home-audit"
          name="url"
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder={EXAMPLES[0]}
        />
        <button className="btn sm" type="submit" disabled={busy}>
          {busy ? (isEnglish ? "Analysing…" : "A analisar…") : <Roll>{isEnglish ? "Check" : "Avaliar"}</Roll>}
        </button>
      </form>
      <ul className="scan">
        {areas.map((a, i) => (
          <li key={a} className={busy && i < step ? "done" : busy && i === step ? "busy" : undefined}>
            <span className="tick" aria-hidden="true" />
            {a}
          </li>
        ))}
      </ul>
      <p className="scan-status muted" aria-live="polite">
        {status}
      </p>
    </div>
  );
}
