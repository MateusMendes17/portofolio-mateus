"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { onScrollFrame } from "@/lib/scroll-bus";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)] as T[];

/**
 * Efeitos partilhados do redesign "super clean" (porta do mock.js aprovado):
 * reveals ao entrar no ecrã, palavras que acendem, cartões empilhados,
 * linha temporal horizontal, processo, captura que desliza na página de caso
 * e imagem que segue o rato. Só mexe em classes e em transform/opacity de
 * elementos que o React não reescreve. Volta a correr em cada página e
 * quando aparecem elementos novos (filtros, passos).
 *
 * Fluidez: em cada frame lê-se tudo primeiro (getBoundingClientRect) e só
 * depois se escreve, para o browser não recalcular estilos a meio. As medidas
 * que não mudam com o scroll (larguras, topo dos cartões fixos, altura das
 * capturas) ficam em cache e só se refazem quando o tamanho muda. Só se
 * escreve quando o valor muda. O scroll chega pelo lib/scroll-bus (uma leitura
 * por frame para todos os componentes, no mesmo frame do Lenis).
 */
export function CleanFx() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const seen = new WeakSet<Element>();

    // Escreve só quando muda (evita invalidar estilos sem necessidade).
    const last = new WeakMap<HTMLElement, string>();
    const setT = (el: HTMLElement, v: string) => {
      if (last.get(el) === v) return;
      last.set(el, v);
      el.style.transform = v;
    };
    const lastO = new WeakMap<HTMLElement, string>();
    const setO = (el: HTMLElement, v: string) => {
      if (lastO.get(el) === v) return;
      lastO.set(el, v);
      el.style.opacity = v;
    };
    const lastOn = new WeakMap<Element, boolean>();
    const setOn = (el: Element, on: boolean) => {
      if (lastOn.get(el) === on) return;
      lastOn.set(el, on);
      el.classList.toggle("on", on);
    };

    // Reveals (uma vez): revela-se assim que o topo passa 92% da altura do ecrã;
    // o que já ficou para trás (scroll rápido, âncoras, voltar atrás) aparece logo.
    const pending = new Set<Element>();
    // Quando o React reescreve o className (ex.: abrir uma pergunta junta "open"),
    // o "in" desaparece; guarda-se o que já foi revelado e repõe-se.
    const revealed = new WeakSet<Element>();
    const show = (el: Element) => {
      revealed.add(el);
      el.classList.add("in");
    };
    const keep = new MutationObserver((records) => {
      for (const r of records) {
        const el = r.target as Element;
        if (revealed.has(el) && !el.classList.contains("in")) el.classList.add("in");
        if (lastOn.get(el) === true && !el.classList.contains("on")) el.classList.add("on");
      }
    });

    /* ---------- Elementos e medidas em cache ---------- */
    type Words = { el: HTMLElement; ws: HTMLElement[]; n: number };
    type Card = { card: HTMLElement; next: HTMLElement; top: number; dim: HTMLElement | null };
    type HScroll = { sec: HTMLElement; track: HTMLElement; bar: HTMLElement | null; steps: HTMLElement[]; max: number; h: number };
    type Proc = { proc: HTMLElement; fill: HTMLElement | null; dot: HTMLElement | null; railW: number; steps: HTMLElement[] };
    type Shot = { sec: HTMLElement; img: HTMLElement; hint: HTMLElement | null; dist: number; h: number };
    let words: Words[] = [];
    let cards: Card[] = [];
    let hs: HScroll[] = [];
    let procs: Proc[] = [];
    let shots: Shot[] = [];
    let vh = innerHeight;
    let wide = innerWidth > 760;

    const collect = () => {
      words = $$("[data-words]").map((el) => ({ el, ws: $$(".w", el), n: -1 }));
      const cs = $$(".cl .card");
      cards = cs.slice(0, -1).map((card, i) => ({ card, next: cs[i + 1], top: 0, dim: card.querySelector<HTMLElement>(".card-dim") }));
      hs = $$(".hscroll").flatMap((sec) => {
        const track = sec.querySelector<HTMLElement>(".track");
        return track ? [{ sec, track, bar: sec.querySelector<HTMLElement>(".hbar i"), steps: $$(".hstep", sec), max: 0, h: 0 }] : [];
      });
      procs = $$("[data-proc]").map((proc) => ({
        proc,
        fill: proc.querySelector<HTMLElement>(".proc-fill"),
        dot: proc.querySelector<HTMLElement>(".proc-dot"),
        railW: 0,
        steps: $$(".pstep", proc),
      }));
      shots = $$("[data-scrollshot]").flatMap((sec) => {
        const img = sec.querySelector<HTMLElement>(".view img");
        return img ? [{ sec, img, hint: sec.querySelector<HTMLElement>(".hint"), dist: 0, h: 0 }] : [];
      });
      measure();
    };

    // Só leituras; corre ao montar, ao redimensionar e quando o conteúdo muda de tamanho.
    function measure() {
      vh = innerHeight;
      wide = innerWidth > 760;
      for (const c of cards) c.top = parseFloat(getComputedStyle(c.card).top) || 0;
      for (const h of hs) {
        h.max = h.track.scrollWidth - innerWidth;
        h.h = h.sec.offsetHeight;
      }
      for (const p of procs) p.railW = p.proc.querySelector<HTMLElement>(".proc-rail")?.offsetWidth ?? 0;
      for (const s of shots) {
        const view = s.img.parentElement;
        s.dist = view ? s.img.offsetHeight - view.offsetHeight : 0;
        s.h = s.sec.offsetHeight;
      }
    }

    const scan = () => {
      $$(".cl .rv, .cl .lines, [data-bars], .cl .reveal-img").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.closest("[data-load]")) requestAnimationFrame(() => show(el));
        else pending.add(el);
      });
      // Elementos recortados (clip-path a 100%): revela-se o pai.
      $$(".cl .wipe").forEach((el) => {
        const p = el.parentElement;
        if (!p || seen.has(p)) return;
        seen.add(p);
        pending.add(p);
      });
    };

    /* ---------- Frame: ler tudo (read), depois escrever (write) ---------- */
    let toShow: Element[] = [];
    let wordTops: DOMRect[] = [];
    let cardNext: number[] = [];
    let hsTops: number[] = [];
    let procTops: number[] = [];
    let shotTops: number[] = [];
    function read() {
      const edge = vh * 0.92;
      toShow = [];
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top < edge) toShow.push(el);
      });
      wordTops = words.map((w) => w.el.getBoundingClientRect());
      cardNext = reduce ? [] : cards.map((c) => c.next.getBoundingClientRect().top);
      hsTops = reduce || !wide ? [] : hs.map((h) => h.sec.getBoundingClientRect().top);
      procTops = reduce ? [] : procs.map((p) => p.proc.getBoundingClientRect().top);
      shotTops = reduce || !wide ? [] : shots.map((s) => s.sec.getBoundingClientRect().top);
    }
    function frame() {
      read();
      write();
    }
    function write() {
      for (const el of toShow) {
        show(el);
        pending.delete(el);
      }
      words.forEach((w, k) => {
        const r = wordTops[k];
        const p = clamp((vh * 0.8 - r.top) / (vh * 0.45 + r.height * 0.5));
        const n = reduce ? w.ws.length : Math.round(p * w.ws.length);
        if (n === w.n) return;
        w.n = n;
        w.ws.forEach((el, i) => setOn(el, i < n));
      });
      if (reduce) return;

      cards.forEach((c, i) => {
        const p = clamp((vh - cardNext[i]) / (vh - c.top));
        setT(c.card, `scale(${(1 - p * 0.06).toFixed(4)})`);
        if (c.dim) setO(c.dim, (p * 0.35).toFixed(3));
      });

      if (wide)
        hs.forEach((h, k) => {
          const p = clamp(-hsTops[k] / (h.h - vh));
          setT(h.track, `translate3d(${(-h.max * p).toFixed(1)}px,0,0)`);
          if (h.bar) setT(h.bar, `scaleX(${p.toFixed(4)})`);
          h.steps.forEach((s, i) => setOn(s, p >= i / h.steps.length - 0.02));
        });

      // Processo: a linha enche, o ponto corre e cada passo acende.
      procs.forEach((pr, k) => {
        const p = clamp((vh * 0.85 - procTops[k]) / (vh * 0.55));
        if (pr.fill) setT(pr.fill, `scaleX(${p.toFixed(4)})`);
        if (pr.dot) setT(pr.dot, `translate3d(${(pr.railW * p).toFixed(1)}px,0,0)`);
        pr.steps.forEach((s, i) => setOn(s, p >= i / pr.steps.length + 0.02));
      });

      // Página de caso: o site inteiro desliza dentro da janela enquanto se desce.
      if (wide)
        shots.forEach((s, k) => {
          const p = clamp(-shotTops[k] / (s.h - vh));
          setT(s.img, `translate3d(0,${(-s.dist * p).toFixed(1)}px,0)`);
          if (s.hint) setO(s.hint, p > 0.05 ? "0" : "1");
        });
    }

    scan();
    collect();

    // Conteúdo novo (filtros, passos, imagens que carregam): volta a recolher.
    let pendingRaf = 0;
    const refresh = () => {
      cancelAnimationFrame(pendingRaf);
      pendingRaf = requestAnimationFrame(() => {
        scan();
        collect();
        frame();
      });
    };
    const mo = new MutationObserver(refresh);
    const main = document.getElementById("main-content") ?? document.body;
    mo.observe(main, { childList: true, subtree: true });
    keep.observe(main, { attributes: true, attributeFilter: ["class"], subtree: true });
    // A altura da página muda (imagens, fontes): refaz as medidas.
    const ro = new ResizeObserver(() => {
      measure();
      frame();
    });
    ro.observe(main);

    /* ---------- Rato ---------- */
    const offs: Array<() => void> = [];
    // Imagem que segue o rato nas listas (só transform, sem left/top).
    const follow = document.querySelector<HTMLElement>(".follow");
    if (follow && fine && !reduce) {
      const img = follow.querySelector("img");
      let x = 0, y = 0, cx = 0, cy = 0, raf = 0, placed = false;
      const loop = () => {
        cx += (x - cx) * 0.18;
        cy += (y - cy) * 0.18;
        follow.style.translate = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`;
        raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
      };
      const onOver = (e: MouseEvent) => {
        const row = (e.target as Element).closest<HTMLElement>("[data-img]");
        if (!row) return follow.classList.remove("on");
        if (img && img.getAttribute("src") !== row.dataset.img) img.setAttribute("src", row.dataset.img!);
        follow.classList.add("on");
        x = e.clientX;
        y = e.clientY;
        if (!placed) {
          cx = x;
          cy = y;
          placed = true;
        }
        if (!raf) raf = requestAnimationFrame(loop);
      };
      document.addEventListener("mousemove", onOver, { passive: true });
      offs.push(() => {
        document.removeEventListener("mousemove", onOver);
        cancelAnimationFrame(raf);
      });
    }

    // Inclinação suave a seguir o rato (medida uma vez ao entrar, escrita num rAF).
    if (fine && !reduce)
      $$("[data-tilt]").forEach((el) => {
        el.style.transition = "transform .6s cubic-bezier(.25,.1,.25,1)";
        if (el.parentElement) el.parentElement.style.perspective = "1400px";
        let r: DOMRect | null = null;
        let raf = 0;
        let px = 0, py = 0;
        const enter = () => (r = el.getBoundingClientRect());
        const move = (e: MouseEvent) => {
          if (!r) r = el.getBoundingClientRect();
          px = (e.clientX - r.left) / r.width - 0.5;
          py = (e.clientY - r.top) / r.height - 0.5;
          if (!raf)
            raf = requestAnimationFrame(() => {
              raf = 0;
              el.style.transform = `rotateY(${(px * 5).toFixed(2)}deg) rotateX(${(-py * 5).toFixed(2)}deg)`;
            });
        };
        const leave = () => {
          r = null;
          cancelAnimationFrame(raf);
          raf = 0;
          el.style.transform = "";
        };
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mousemove", move, { passive: true });
        el.addEventListener("mouseleave", leave);
        offs.push(() => {
          el.removeEventListener("mouseenter", enter);
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", leave);
          cancelAnimationFrame(raf);
        });
      });

    /* ---------- Ligações ---------- */
    const onResize = () => {
      measure();
      frame();
    };
    addEventListener("resize", onResize);
    addEventListener("load", onResize);
    const offScroll = onScrollFrame({ read, write });

    return () => {
      mo.disconnect();
      keep.disconnect();
      ro.disconnect();
      cancelAnimationFrame(pendingRaf);
      offScroll();
      removeEventListener("resize", onResize);
      removeEventListener("load", onResize);
      offs.forEach((f) => f());
    };
  }, [pathname]);

  return null;
}
