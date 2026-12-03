"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Scroll suave com Lenis, só em dispositivos com rato e sem
 * prefers-reduced-motion. No telemóvel fica o scroll nativo, que já é
 * suave e responde melhor ao toque. Estilos em globals.css (".lenis").
 *
 * - allowNestedScroll: listas com scroll próprio (paleta de comandos,
 *   escolha de hora no contacto) recebem a roda do rato.
 * - A paleta e o menu móvel bloqueiam o scroll com body.style.overflow;
 *   o Lenis não o vê sozinho, por isso pára enquanto esse bloqueio existir.
 * - Âncoras: o mesmo desvio que o scroll-padding-top do CSS (cabeçalho + 1rem).
 */
export function SmoothScroll() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 64;
    const lenis = new Lenis({
      duration: 1.1,
      autoRaf: true,
      allowNestedScroll: true,
      anchors: { offset: -(headerH + 16) },
    });

    const sync = () => {
      if (document.body.style.overflow === "hidden") lenis.stop();
      else lenis.start();
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });

    return () => {
      observer.disconnect();
      lenis.destroy();
    };
  }, []);

  return null;
}
