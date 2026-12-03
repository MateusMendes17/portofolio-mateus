"use client";

import { motion, useScroll } from "framer-motion";

/**
 * Linha de progresso de leitura no fundo do cabeçalho (scaleX 0 → 1).
 * Escondida por CSS com reduced motion: devolver null no cliente quebrava a hidratação.
 */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -bottom-[1.5px] h-[2px] origin-left bg-ink motion-reduce:hidden"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
