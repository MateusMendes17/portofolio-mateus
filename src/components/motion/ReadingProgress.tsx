"use client";

import { useEffect, useRef } from "react";
import { onScrollFrame } from "@/lib/scroll-bus";

/**
 * Linha de progresso de leitura no fundo do cabeçalho (scaleX 0 → 1).
 * A altura da página fica em cache (ResizeObserver) e só se escreve o
 * transform; o scroll chega pelo lib/scroll-bus. Escondida por CSS
 * com reduced motion.
 */
export function ReadingProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let max = 1;
    let last = "";
    const measure = () => {
      max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };
    let y = 0;
    const update = () => {
      const v = `scaleX(${Math.min(1, Math.max(0, y / max)).toFixed(4)})`;
      if (v === last || !ref.current) return;
      last = v;
      ref.current.style.transform = v;
    };
    const onResize = () => {
      measure();
      update();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    measure();
    const off = onScrollFrame({
      read: (v) => (y = v),
      write: update,
    });
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      off();
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -bottom-[1.5px] h-[2px] origin-left bg-ink motion-reduce:hidden"
      style={{ transform: "scaleX(0)" }}
    />
  );
}
