"use client";

/* ============================================================
   Primitivas de movimento do redesign (ver design/redesign/plano.md).
   Regras: só transform e opacity; reveals de 0,8 s com
   cubic-bezier(0.25, 0.1, 0.25, 1); prefers-reduced-motion = sem
   deslocamentos (o MotionConfig reducedMotion="user" trata dos
   reveals; os efeitos ligados ao scroll verificam useReducedMotionSafe).
   A classe `anim-reveal` deixa o conteúdo visível sem JavaScript.
   ============================================================ */

import {
  animate,
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const EASE = [0.25, 0.1, 0.25, 1] as const;

/**
 * prefers-reduced-motion sem divergência de hidratação: começa a false
 * (como o servidor) e só depois lê a preferência. O useReducedMotion do
 * framer devolve logo true no cliente e deixava estilos do servidor presos.
 */
export function useReducedMotionSafe() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduce;
}

type RevealTag = "div" | "li" | "p" | "span" | "section" | "article";

/** Entrada única ao aparecer: sobe 32 px (ou vem de lado / cresce) e faz fade. */
export function Reveal({
  children,
  className,
  as = "div",
  index = 0,
  delay = 0,
  x = 0,
  y = 32,
  scale = 1,
  onLoad = false,
}: {
  children: ReactNode;
  className?: string;
  as?: RevealTag;
  /** Posição numa cascata (100 ms entre itens). */
  index?: number;
  delay?: number;
  x?: number;
  y?: number;
  scale?: number;
  /** Anima ao carregar (topo da página) em vez de ao entrar no ecrã. */
  onLoad?: boolean;
}) {
  if (onLoad) {
    const Plain = as;
    return (
      <Plain className={cn("rd-rise", className)} style={{ "--d": `${Math.round((delay + index * 0.1) * 1000)}ms` } as CSSProperties}>
        {children}
      </Plain>
    );
  }
  const Tag = motion[as] as typeof motion.div;
  const target = { opacity: 1, x: 0, y: 0, scale: 1 };
  return (
    <Tag
      className={cn("anim-reveal", className)}
      initial={{ opacity: 0, x, y, scale }}
      whileInView={target}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay: delay + index * 0.1 }}
    >
      {children}
    </Tag>
  );
}

type LinesTag = "h1" | "h2" | "h3" | "p";

/** Título com reveal por linha: cada linha sobe dentro de uma máscara, 90 ms entre linhas. */
export function Lines({
  lines,
  as = "h2",
  className,
  id,
  delay = 0,
  onLoad = false,
}: {
  lines: ReactNode[];
  as?: LinesTag;
  className?: string;
  id?: string;
  delay?: number;
  onLoad?: boolean;
}) {
  const Tag = as;
  // Observa-se o título (visível), não cada linha: a linha começa escondida
  // pela máscara e o IntersectionObserver nunca a veria "entrar".
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
          {/* Espaço para leitores de ecrã não juntarem a última palavra de uma linha à primeira da seguinte. */}
          {i > 0 && <span className="sr-only"> </span>}
          {onLoad ? (
            <span className="rd-line" style={{ "--d": `${Math.round((delay + i * 0.09) * 1000)}ms` } as CSSProperties}>
              {line}
            </span>
          ) : (
            <motion.span
              className="anim-reveal block"
              initial={{ y: "105%" }}
              animate={{ y: inView ? "0%" : "105%" }}
              transition={{ duration: 0.8, ease: EASE, delay: delay + i * 0.09 }}
            >
              {line}
            </motion.span>
          )}
        </span>
      ))}
    </Tag>
  );
}

/** Frase em que cada palavra acende (opacity 0,16 → 1) entre 85% e 35% da altura do ecrã. */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.35"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} still={!!reduce}>
            {word}
          </Word>
        ))}
      </span>
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  still,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  still: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span className="anim-reveal" style={{ opacity: still ? 1 : opacity }}>{children}</motion.span>{" "}
    </>
  );
}

/**
 * Imagem que se move −7% → +7% dentro da moldura enquanto atravessa o ecrã.
 * CSS scroll-driven animation (.rd-parallax em globals.css): corre no
 * compositor, sem JavaScript a cada frame. Sem suporte (Firefox) fica parada.
 */
export function ParallaxImage({
  src,
  alt,
  width,
  height,
  sizes,
  className,
  imgClassName,
  priority,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("rd-parallax-frame relative overflow-hidden", className)}>
      <div className="rd-parallax absolute inset-x-0 -top-[8%] -bottom-[8%]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className={cn("h-full w-full object-cover object-top", imgClassName)}
        />
      </div>
    </div>
  );
}

/**
 * Desloca o conteúdo a uma velocidade diferente do scroll (de +distance a −distance px).
 * CSS scroll-driven (.rd-drift), só ≥ 768 px: em coluna única os itens sobrepor-se-iam.
 */
export function Drift({ children, distance, className }: { children: ReactNode; distance: number; className?: string }) {
  return (
    <div className={cn("rd-drift-frame", className)}>
      <div className="rd-drift" style={{ "--drift": `${distance}px` } as CSSProperties}>
        {children}
      </div>
    </div>
  );
}

/** Linha que entra de um dos lados (±18vw → 0) enquanto aparece. */
export function SlideIn({
  children,
  from,
  className,
}: {
  children: ReactNode;
  from: "left" | "right";
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  const x = useTransform(scrollYProgress, [0, 1], [from === "left" ? "-18vw" : "18vw", "0vw"]);
  return (
    <motion.span ref={ref} className={cn("anim-reveal block", className)} style={{ x: reduce ? 0 : x }}>
      {children}
    </motion.span>
  );
}

/**
 * Número que conta de 0 ao valor quando entra no ecrã (1,2 s).
 * A animação escreve num span decorativo próprio (o React não lhe mexe);
 * o valor real fica em texto para leitores de ecrã e sem JavaScript.
 */
export function Counter({ value, decimals = 0, className }: { value: number; decimals?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotionSafe();
  const format = (n: number) => n.toFixed(decimals).replace(".", ",");
  useEffect(() => {
    const el = shown.current;
    if (!el || !inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (n) => {
        el.textContent = n.toFixed(decimals).replace(".", ",");
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, decimals]);
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      <span className="sr-only">{format(value)}</span>
      {/* Conteúdo gerido só pelo efeito acima (suppressHydrationWarning por segurança). */}
      <span ref={shown} aria-hidden="true" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: format(value) }} />
    </span>
  );
}

/**
 * Secção que "apaga as luzes": um fundo escuro que aparece com o scroll
 * (opacity) e a classe `dark`, que troca os tokens de cor do conteúdo.
 */
export function DarkSection({
  children,
  className,
  id,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, [0.08, 0.14, 0.86, 0.92], [0, 1, 1, 0]);
  const [lit, setLit] = useState(false);
  useMotionValueEvent(opacity, "change", (v) => setLit(v > 0.5));
  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative isolate text-ink transition-colors duration-500", lit && "dark", className)}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[max(0px,calc(var(--gutter)-1.5rem))] inset-y-0 -z-10 rounded-[40px] bg-[var(--code-bg)]"
        style={{ opacity: reduce ? (lit ? 1 : 0) : opacity }}
      />
      {children}
    </section>
  );
}
