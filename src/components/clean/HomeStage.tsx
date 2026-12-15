"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "@/content/projects";
import { SITE_METRICS } from "@/content/site-metrics";
import { useLanguage } from "@/context/LanguageContext";
import { Lines, Roll } from "./Text";

const DUR = 3600;
const GLYPHS = "abcdefghijklmnopqrstuvwxyz#/<>_*";

/** Um projeto por setor, pela ordem das palavras do título. */
const SLIDES = ["lumina", "dentilusa", "torra-lusa", "mendes-valadares", "forja", "barbearia-sete-colinas"];

const COPY = {
  pt: {
    id: ["Mateus Mendes", "Web developer", "Lisboa"],
    before: "O site que",
    after: "merece.",
    words: ["o seu restaurante", "a sua clínica", "a sua loja", "o seu escritório", "o seu ginásio", "a sua barbearia"],
    sectors: ["Restaurante", "Clínica", "Loja", "Advocacia", "Ginásio", "Barbearia"],
    sectorsLabel: "Setores",
    lead: "Websites e lojas online para pequenos negócios em Portugal. Rápidos, fáceis de encontrar e feitos para o telefone tocar.",
    projects: "Ver projetos",
    concept: "projeto-conceito",
  },
  en: {
    id: ["Mateus Mendes", "Web developer", "Lisbon"],
    before: "The website",
    after: "deserves.",
    words: ["your restaurant", "your clinic", "your shop", "your law firm", "your gym", "your barbershop"],
    sectors: ["Restaurant", "Clinic", "Shop", "Law firm", "Gym", "Barbershop"],
    sectorsLabel: "Sectors",
    lead: "Websites and online shops for small businesses in Portugal. Fast, easy to find and built to make the phone ring.",
    projects: "See projects",
    concept: "concept project",
  },
};

/**
 * Topo da home ("palco"): aurora e grão por trás, título com a palavra do
 * setor a descodificar-se, separadores com barra de progresso e o projeto
 * num plano 3D que se endireita com o scroll (CSS scroll-driven).
 */
export function HomeStage() {
  const { isEnglish, t } = useLanguage();
  const c = isEnglish ? COPY.en : COPY.pt;
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [started, setStarted] = useState(false);
  // A palavra a baralhar escreve-se direto no DOM (sem re-render a cada frame).
  const wordRef = useRef<HTMLSpanElement>(null);
  // Fora do ecrã, o palco não avança sozinho (nada a correr enquanto se lê a página).
  const stageRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [swap, setSwap] = useState(false);
  const [chip, setChip] = useState(0);
  const reduce = useRef(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Arranca a primeira barra depois de pintar (para a transição correr).
    const id = requestAnimationFrame(() => setStarted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // As outras capturas estão escondidas atrás da atual, por isso o browser
  // nunca as carregava (lazy) e a troca aparecia de repente. Carregam-se
  // depois de a página acabar de carregar, sem atrasar o primeiro ecrã.
  const [warm, setWarm] = useState(false);
  useEffect(() => {
    const go = () => setWarm(true);
    if (document.readyState === "complete") {
      const id = window.setTimeout(go, 300);
      return () => window.clearTimeout(id);
    }
    window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, []);

  // Palavra a descodificar sempre que o setor (ou o idioma) muda. Na primeira
  // montagem não: a palavra já vem certa do servidor e baralhá-la ao hidratar
  // parecia uma falha.
  const decoded = useRef(`${cur}|${c.words[cur]}`);
  useEffect(() => {
    const word = c.words[cur];
    const key = `${cur}|${word}`;
    // O nó de texto é o do React: só se lhe muda o valor, e no fim volta à palavra certa.
    const node = wordRef.current?.firstChild;
    const write = (v: string) => {
      if (node && node.nodeValue !== v) node.nodeValue = v;
    };
    if (decoded.current === key) {
      write(word);
      return;
    }
    decoded.current = key;
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = reduce.current ? 1 : Math.min(1, (now - t0) / 650);
      const fixed = Math.floor(p * word.length);
      write([...word].map((ch, i) => (i < fixed || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(""));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      write(word);
    };
  }, [cur, c.words]);

  // Muda de setor: a palavra sai, a nova entra e os cartões trocam a meio.
  const swapTimer = useRef(0);
  const go = (n: number) => {
    if (n === cur) return;
    const from = cur;
    setPrev(from);
    setCur(n);
    setSwap(true);
    window.clearTimeout(swapTimer.current);
    swapTimer.current = window.setTimeout(() => {
      setChip(n);
      setSwap(false);
    }, 350);
    window.setTimeout(() => setPrev((p) => (p === from ? null : p)), 800);
  };

  // Avança sozinho até alguém escolher um setor.
  useEffect(() => {
    if (paused || !started || !inView || reduce.current) return;
    const id = window.setTimeout(() => go((cur + 1) % SLIDES.length), DUR);
    return () => clearTimeout(id);
  });

  const studies = t.projectDetail.studies as Record<string, { sector: string; location: string }>;
  const slides = SLIDES.map((slug) => {
    const p = PROJECTS.find((x) => x.slug === slug)!;
    const s = studies[slug];
    return { p, meta: s ? `${s.sector} · ${s.location}` : "", score: SITE_METRICS[slug]?.overall ?? null };
  });
  const active = slides[chip];

  return (
    <section ref={stageRef} className="stage" data-load>
      <div className="aurora" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="grain" aria-hidden="true" />
      <div className="hero wrap">
        <div className="hero-text">
          <p className="idline rv">
            <span>{c.id[0]}</span>
            <span className="sep" />
            <span>{c.id[1]}</span>
            <span className="sep" />
            <span>{c.id[2]}</span>
          </p>
          <h1 className="h-rot">
            <span className="sr-only">
              {c.before} {c.words[cur]} {c.after}
            </span>
            <span aria-hidden="true">
              <Lines as="span" className="thin" lines={[c.before]} />
              <span className="rot">
                <span className="rot-track">
                  {c.words.map((w, i) => (
                    <span key={i} ref={i === cur ? wordRef : undefined} className={`rot-word${i === cur ? " on" : i === prev ? " out" : ""}`}>
                      {w}
                    </span>
                  ))}
                </span>
              </span>
              <Lines as="span" className="thin" start={2} lines={[c.after]} />
            </span>
          </h1>
          <p className="lead rv" style={{ ["--i" as string]: 3 }}>
            {c.lead}
          </p>
          <div className="ctas rv" style={{ ["--i" as string]: 4 }}>
            <Link className="btn" href="/contacto">
              <Roll>{t.nav.cta}</Roll>
              <span className="arrow">→</span>
            </Link>
            <Link className="link" href="/projetos">
              {c.projects}
            </Link>
          </div>
        </div>
        <div
          className={`sectors rv${paused ? " paused" : ""}`}
          style={{ ["--i" as string]: 5, ["--dur" as string]: `${DUR}ms` }}
          role="tablist"
          aria-label={c.sectorsLabel}
        >
          {c.sectors.map((s, i) => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={started && i === cur}
              onClick={() => {
                setPaused(true);
                go(i);
              }}
            >
              <span>
                <em>{String(i + 1).padStart(2, "0")}</em>
                {s}
              </span>
              <i>
                <b />
              </i>
            </button>
          ))}
        </div>
        <div className="hero-media">
          <div className="hm-frame">
            {slides.map(({ p }, i) => (
              <Image
                key={p.slug}
                className={`hm-img${i === cur ? " on" : ""}`}
                src={p.cover.src}
                alt={`${p.name} (${c.concept})`}
                width={p.cover.width}
                height={p.cover.height}
                sizes="(max-width: 1200px) 100vw, 1100px"
                priority={i === 0}
                loading={i === 0 ? undefined : warm ? "eager" : "lazy"}
              />
            ))}
            <Link
              href={`/projetos/${active.p.slug}`}
              className={`hm-chip hm-name${swap ? " swap" : ""}`}
              style={{ textDecoration: "none" }}
            >
              <b>{active.p.name}</b>
              <span>{active.meta}</span>
            </Link>
            {active.score !== null ? (
              <div className={`hm-chip hm-score${swap ? " swap" : ""}`}>
                <span>Avaliador</span>
                <b>
                  {active.score}
                  <small>/100</small>
                </b>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
