"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

const LABELS = {
  pt: ["Segurança", "SEO", "Telemóvel", "Acessibilidade", "Conteúdo", "Velocidade", "Peso"],
  en: ["Security", "SEO", "Mobile", "Accessibility", "Content", "Speed", "Weight"],
};

/** Exemplos fictícios (rotulados "Exemplo") que correm enquanto ninguém escreve. */
const PROFILES = {
  pt: [
    { url: "restaurante-lisboa.pt", v: [92, 48, 74, 41, 66, 70, 58], fix: ["Descrição em falta no Google", "Imagens pesadas", "Página lenta no telemóvel"] },
    { url: "clinica-do-porto.pt", v: [100, 88, 95, 79, 84, 90, 92], fix: ["Imagens sem texto alternativo", "Botão de marcação pouco visível"] },
    { url: "a-minha-loja.pt", v: [70, 62, 55, 38, 72, 64, 45], fix: ["Sem HTTPS em todas as páginas", "Checkout lento", "Texto pequeno no telemóvel"] },
  ],
  en: [
    { url: "lisbon-restaurant.pt", v: [92, 48, 74, 41, 66, 70, 58], fix: ["No Google description", "Heavy images", "Slow page on mobile"] },
    { url: "porto-clinic.pt", v: [100, 88, 95, 79, 84, 90, 92], fix: ["Images without alt text", "Booking button hard to see"] },
    { url: "my-shop.pt", v: [70, 62, 55, 38, 72, 64, 45], fix: ["No HTTPS on every page", "Slow checkout", "Small text on mobile"] },
  ],
};

export interface RealReport {
  url: string;
  score: number;
  /** Notas pela ordem de LABELS (null = sem dados). */
  values: (number | null)[];
  fixes: string[];
}

type Shown = { url: string; values: (number | null)[]; lit: number; score: number; fixes: string[] | null };

const EMPTY = (url: string): Shown => ({ url, values: Array(7).fill(null), lit: 0, score: 0, fixes: null });

/**
 * Relatório do topo do Avaliador. Sem nada escrito, mostra exemplos a fazerem-se
 * (com a etiqueta "Exemplo"); ao escrever, espelha o endereço; com o resultado
 * real, enche-se com as notas verdadeiras.
 */
export function ReportDemo({ typed, loading, real }: { typed: string; loading: boolean; real: RealReport | null }) {
  const { isEnglish } = useLanguage();
  const labels = isEnglish ? LABELS.en : LABELS.pt;
  const [shown, setShown] = useState<Shown>(EMPTY("o-seu-site.pt"));
  const [score, setScore] = useState(0);
  const timers = useRef<number[]>([]);

  const mode = real ? "real" : loading ? "loading" : typed.trim() ? "typed" : "demo";
  const host = (u: string) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, reduce ? 0 : ms));
    const clear = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
    clear();

    const run = (p: { url: string; v: (number | null)[]; fix: string[]; score?: number }, done?: () => void) => {
      setShown({ ...EMPTY(p.url), values: p.v });
      setScore(0);
      p.v.forEach((_, i) => later(() => setShown((s) => ({ ...s, lit: i + 1 })), 300 + i * 200));
      const valid = p.v.filter((x): x is number => x !== null);
      const total = p.score ?? Math.round(valid.reduce((a, b) => a + b, 0) / Math.max(1, valid.length));
      later(() => setShown((s) => ({ ...s, score: total })), 300 + p.v.length * 200);
      later(() => setShown((s) => ({ ...s, fixes: p.fix })), 1700 + p.v.length * 200);
      if (done) later(done, 5200 + p.v.length * 200);
    };

    if (mode === "real" && real) run({ url: host(real.url), v: real.values, fix: real.fixes, score: real.score });
    else if (mode === "demo") {
      const list = isEnglish ? PROFILES.en : PROFILES.pt;
      let k = 0;
      const loop = () => run(list[k], () => { k = (k + 1) % list.length; loop(); });
      later(loop, 900);
    }
    return clear;
  }, [mode, real, isEnglish]);

  // A nota conta até ao valor.
  useEffect(() => {
    if (!shown.score) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100);
      setScore(Math.round(shown.score * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown.score]);

  // Enquanto se escreve (ou analisa), o relatório fica vazio e espelha o endereço.
  const view = mode === "typed" || mode === "loading" ? EMPTY(host(typed) || "o-seu-site.pt") : shown;
  const shownScore = view.score ? score : 0;

  const tag =
    mode === "real"
      ? isEnglish ? "Your result" : "O seu resultado"
      : mode === "loading"
        ? isEnglish ? "Analysing…" : "A analisar…"
        : mode === "typed"
          ? isEnglish ? "Your analysis" : "A sua análise"
          : isEnglish ? "Example" : "Exemplo";

  const len = 2 * Math.PI * 52;

  return (
    <div className="report rv" style={{ ["--i" as string]: 3 }}>
      <div className="r-top">
        <span className="r-url">
          <span className="r-lock" aria-hidden="true" />
          <span>{view.url}</span>
        </span>
        <span className="r-tag">{tag}</span>
      </div>
      <div className="r-score">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle className="bg" cx="60" cy="60" r="52" />
          <circle className="fg" cx="60" cy="60" r="52" style={{ strokeDasharray: len, strokeDashoffset: len * (1 - view.score / 100) }} />
        </svg>
        <div>
          <b>{shownScore}</b>
          <span>{isEnglish ? "out of 100" : "de 100"}</span>
        </div>
      </div>
      <ul className="r-rows">
        {labels.map((l, i) => {
          const v = view.values[i];
          const lit = i < view.lit && v !== null;
          return (
            <li key={l} className={[lit ? "lit" : "", lit && v! < 60 ? "low" : ""].join(" ").trim() || undefined}>
              <span>{l}</span>
              <span className="r-t">
                <i style={{ transform: `scaleX(${lit ? v! / 100 : 0})` }} />
              </span>
              <b>{lit ? v : "–"}</b>
            </li>
          );
        })}
      </ul>
      <p className="r-fix">
        {view.fixes ? (
          <>
            <span className="muted">{isEnglish ? "Fix first:" : "Corrigir primeiro:"}</span>
            <br />
            {view.fixes.map((f, i) => (
              <span key={f} className="pill" style={{ ["--i" as string]: i }}>
                {f}
              </span>
            ))}
          </>
        ) : (
          " "
        )}
      </p>
    </div>
  );
}
