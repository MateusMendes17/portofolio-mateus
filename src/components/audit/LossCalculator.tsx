"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

function toNumber(value: string): number {
  const n = Number(value.replace(",", "."));
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

/** Número que desliza até ao novo valor quando os campos mudam. */
function useTween(target: number) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const dur = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 600;
    const start = from.current;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = dur ? Math.min(1, (t - t0) / dur) : 1;
      const v = start + (target - start) * (1 - Math.pow(1 - p, 3));
      from.current = v;
      setShown(v);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return shown;
}

type Field = {
  key: string;
  label: string;
  hint: string;
  value: string;
  set: (v: string) => void;
  min: number;
  max: number;
  step: number;
  suffix?: string;
};

/**
 * Simulação simples: quanto vale melhorar a conversão do site.
 * Os valores são do próprio visitante; a conta é só visitas × taxa × valor.
 * Não usa estatísticas externas nem promete resultados.
 * Cada campo tem um controlo deslizante e continua a aceitar texto.
 */
export function LossCalculator() {
  const { isEnglish } = useLanguage();
  const id = useId();
  const [visits, setVisits] = useState("1000");
  const [current, setCurrent] = useState("1");
  const [target, setTarget] = useState("2");
  const [value, setValue] = useState("150");

  const v = toNumber(visits);
  const cur = Math.min(toNumber(current), 100);
  const tar = Math.min(toNumber(target), 100);
  const val = toNumber(value);

  const clientsNow = (v * cur) / 100;
  const clientsAfter = (v * tar) / 100;
  const extraClients = Math.max(0, clientsAfter - clientsNow);
  const extraMonth = extraClients * val;

  const yearShown = useTween(extraMonth * 12);
  const monthShown = useTween(extraMonth);

  const locale = isEnglish ? "en-GB" : "pt-PT";
  const fmtEur = (n: number) =>
    new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  const fmtNum = (n: number) => new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(n);

  const fields: Field[] = [
    { key: "v", label: isEnglish ? "Visits per month" : "Visitas por mês", hint: isEnglish ? "From Google Analytics or similar" : "Do Google Analytics ou semelhante", value: visits, set: setVisits, min: 100, max: 20000, step: 100 },
    { key: "c", label: isEnglish ? "Current conversion" : "Conversão atual", hint: isEnglish ? "Visitors who contact/buy" : "Visitantes que contactam/compram", value: current, set: setCurrent, min: 0.1, max: 10, step: 0.1, suffix: "%" },
    { key: "t", label: isEnglish ? "Conversion you aim for" : "Conversão pretendida", hint: isEnglish ? "Your own goal" : "Um objetivo seu", value: target, set: setTarget, min: 0.1, max: 10, step: 0.1, suffix: "%" },
    { key: "e", label: isEnglish ? "Value per client" : "Valor por cliente", hint: isEnglish ? "Average revenue" : "Receita média", value: value, set: setValue, min: 10, max: 2000, step: 10, suffix: "€" },
  ];

  const most = Math.max(clientsNow, clientsAfter, 1);

  return (
    <div className="sim">
      <div className="sim-in">
        <p className="sim-kicker">{isEnglish ? "Simulator" : "Simulador"}</p>
        <h2 className="sim-title">
          {isEnglish ? "What is a better-converting website worth to you?" : "Quanto vale ao seu negócio um site que converte melhor?"}
        </h2>
        <p className="sim-lead">
          {isEnglish
            ? "Drag or type your own numbers. The maths is only visitors × conversion rate × value per client."
            : "Arraste ou escreva os seus números. A conta é só visitas × taxa de conversão × valor por cliente."}
        </p>

        <div className="sim-fields">
          {fields.map((f) => {
            const n = toNumber(f.value);
            const pct = Math.min(100, Math.max(0, ((n - f.min) / (f.max - f.min)) * 100));
            return (
              <div key={f.key} className="sim-field">
                <div className="sim-row">
                  <label htmlFor={`${id}-${f.key}`}>{f.label}</label>
                  <span className="sim-num">
                    <input
                      id={`${id}-${f.key}`}
                      inputMode="decimal"
                      value={f.value}
                      onChange={(e) => f.set(e.target.value)}
                      aria-describedby={`${id}-${f.key}-h`}
                    />
                    {f.suffix && <span aria-hidden="true">{f.suffix}</span>}
                  </span>
                </div>
                <input
                  type="range"
                  className="sim-range"
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  value={Math.min(f.max, Math.max(f.min, n))}
                  onChange={(e) => f.set(e.target.value)}
                  style={{ ["--p" as string]: `${pct}%` }}
                  aria-label={f.label}
                />
                <p id={`${id}-${f.key}-h`} className="sim-hint">
                  {f.hint}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {isEnglish
          ? `${fmtEur(extraMonth * 12)} more per year, ${fmtEur(extraMonth)} per month`
          : `${fmtEur(extraMonth * 12)} a mais por ano, ${fmtEur(extraMonth)} por mês`}
      </p>
      <div className="sim-out" aria-hidden="true">
        <p className="sim-out-k">{isEnglish ? "More per year, at your goal" : "A mais por ano, no seu objetivo"}</p>
        <p className="sim-big">{fmtEur(yearShown)}</p>
        <p className="sim-month">
          {isEnglish ? `${fmtEur(monthShown)} per month` : `${fmtEur(monthShown)} por mês`} ·{" "}
          {isEnglish ? `+${fmtNum(extraClients)} clients a month` : `+${fmtNum(extraClients)} clientes por mês`}
        </p>

        <ul className="sim-bars">
          <li>
            <span>{isEnglish ? "Today" : "Hoje"}</span>
            <i>
              <b style={{ transform: `scaleX(${clientsNow / most})` }} />
            </i>
            <em>
              {fmtNum(clientsNow)} {isEnglish ? "clients/month" : "clientes/mês"}
            </em>
          </li>
          <li className="goal">
            <span>{isEnglish ? "At your goal" : "No objetivo"}</span>
            <i>
              <b style={{ transform: `scaleX(${clientsAfter / most})` }} />
            </i>
            <em>
              {fmtNum(clientsAfter)} {isEnglish ? "clients/month" : "clientes/mês"}
            </em>
          </li>
        </ul>

        <p className="sim-note">
          {isEnglish
            ? "A simulation, not a promise: the result depends on your business, traffic and offer."
            : "É uma simulação, não uma promessa: o resultado depende do seu negócio, tráfego e oferta."}
        </p>
      </div>
    </div>
  );
}
