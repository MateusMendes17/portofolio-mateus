"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { onScrollFrame } from "@/lib/scroll-bus";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Número que conta até ao valor quando aparece. Sem JS mostra logo o valor.
 * Se já está no ecrã ao carregar, fica com o valor (contar a partir de 0 fazia
 * o número saltar de 24 para 0 e voltar); se está mais abaixo, passa a 0 antes
 * de ser visto e conta quando entra.
 */
export function Count({ value, decimals = 0 }: { value: number; decimals?: number }) {
  // A contagem escreve direto no texto (sem re-render a cada frame).
  const span = useRef<HTMLSpanElement>(null);
  const text = decimals ? value.toFixed(decimals) : String(Math.round(value));
  useLayoutEffect(() => {
    const el = span.current;
    if (!el || reduced()) return;
    const fmt = (v: number) => (decimals ? v.toFixed(decimals) : String(Math.round(v)));
    // Muda o valor do nó de texto que já existe, e só quando o número mostrado
    // muda (trocar o nó a cada frame obrigava a refazer o layout).
    let shown = "";
    const put = (v: string) => {
      if (v === shown) return;
      shown = v;
      const t = el.firstChild;
      if (t && t.nodeType === 3) t.nodeValue = v;
      else el.textContent = v;
    };
    // Já visível ao montar: fica com o valor. Mais abaixo: passa a 0 e conta ao entrar.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    put(fmt(0));
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / 1100);
          put(fmt(value * (1 - Math.pow(1 - p, 4))));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      put(fmt(value));
    };
  }, [value, decimals]);
  return (
    <span ref={span} suppressHydrationWarning>
      {text}
    </span>
  );
}

/** Separadores com o indicador que desliza (filtros e escolhas). */
export function Tabs<T extends string>({
  items,
  value,
  onChange,
  label,
}: {
  items: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  label: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ w: 0, x: 0 });
  useLayoutEffect(() => {
    const place = () => {
      const on = box.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (on) setPill({ w: on.offsetWidth, x: on.offsetLeft });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [value, items]);
  return (
    <div className="tabs" ref={box} role="group" aria-label={label}>
      <span className="pill" style={{ width: pill.w, transform: `translateX(${pill.x}px)` }} aria-hidden="true" />
      {items.map((it) => (
        <button key={it.id} type="button" aria-pressed={it.id === value} onClick={() => onChange(it.id)}>
          {it.label}
        </button>
      ))}
    </div>
  );
}

/** Perguntas frequentes (altura animada com grid). */
export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="faq">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={`q rv${isOpen ? " open" : ""}`} style={{ ["--i" as string]: i % 4 }}>
            <h3 className="m-0 text-[length:inherit] font-[inherit] tracking-normal">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {it.q}
                <span className="plus" aria-hidden="true" />
              </button>
            </h3>
            <div className="a" id={`faq-a-${i}`} inert={!isOpen}>
              <div>
                <p>{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Processo: passos que abrem no hover (rato) ou no toque; a linha enche com o scroll (CleanFx). */
export function Proc({ steps }: { steps: { t: string; s: string; d: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFine(m.matches);
    sync();
    m.addEventListener("change", sync);
    return () => m.removeEventListener("change", sync);
  }, []);
  return (
    <div className="proc" data-proc>
      <div className="proc-rail" aria-hidden="true">
        <div className="proc-fill" />
        <span className="proc-dot" />
      </div>
      <div className="proc-steps">
        {steps.map((st, i) => (
          <button
            key={i}
            type="button"
            className={`pstep${open === i ? " open" : ""}`}
            aria-expanded={open === i}
            onMouseEnter={fine ? () => setOpen(i) : undefined}
            onMouseLeave={fine ? () => setOpen(null) : undefined}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) setOpen(i);
            }}
            onBlur={() => setOpen(null)}
            onClick={() => setOpen(fine ? i : open === i ? null : i)}
          >
            <span className="n">{String(i + 1).padStart(2, "0")}</span>
            <span className="h">{st.t}</span>
            <span className="short">{st.s}</span>
            <span className="more">
              <span>
                <span className="d">{st.d}</span>
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Anel com a nota que enche conforme se desce (escreve no DOM, sem re-render a cada frame). */
export function Ring({ value, caption }: { value: number; caption: ReactNode }) {
  const svg = useRef<SVGSVGElement>(null);
  const fg = useRef<SVGCircleElement>(null);
  const num = useRef<HTMLElement>(null);
  const len = 2 * Math.PI * 54;
  useEffect(() => {
    if (reduced()) return;
    const el = svg.current;
    if (!el) return;
    let lastP = -1;
    let p = 1;
    return onScrollFrame({
      read: () => {
        const r = el.getBoundingClientRect();
        p = Math.round(Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.8))) * 1000) / 1000;
      },
      write: () => {
        if (p === lastP) return;
        lastP = p;
        if (fg.current) fg.current.style.strokeDashoffset = String(len * (1 - (value / 100) * p));
        const t = num.current?.firstChild;
        const v = String(Math.round(value * p));
        if (t && t.nodeValue !== v) t.nodeValue = v;
      },
    });
  }, [value, len]);
  return (
    <div className="ring-wrap">
      <svg ref={svg} viewBox="0 0 120 120" aria-hidden="true">
        <circle className="bg" cx="60" cy="60" r="54" />
        <circle ref={fg} className="fg" cx="60" cy="60" r="54" style={{ strokeDasharray: len, strokeDashoffset: len * (1 - value / 100) }} />
      </svg>
      <div className="val">
        <b ref={num} suppressHydrationWarning>
          {value}
        </b>
        {caption}
      </div>
    </div>
  );
}
