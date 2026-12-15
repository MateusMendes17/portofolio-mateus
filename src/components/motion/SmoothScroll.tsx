"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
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
 * - Mudar de página começa sempre no topo. O Lenis guarda a sua própria
 *   posição e o `scroll-behavior: smooth` do html animava o salto, por isso
 *   a página nova abria a meio. Voltar/avançar no browser mantém a posição.
 */
let active: Lenis | null = null;

/** Scroll animado para uma posição: com o Lenis quando existe, nativo no resto. */
export function scrollToY(y: number) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (active && !reduce) active.scrollTo(y, { duration: 1.2 });
  else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
}

export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const fromHistory = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const onPop = () => (fromHistory.current = true);
    window.addEventListener("popstate", onPop);

    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return () => window.removeEventListener("popstate", onPop);

    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 64;
    const lenis = new Lenis({
      // lerp em vez de duration: interpola continuamente entre notches da roda (sem "degraus").
      lerp: 0.085,
      wheelMultiplier: 0.9,
      autoRaf: true,
      allowNestedScroll: true,
      anchors: { offset: -(headerH + 16) },
    });
    lenisRef.current = lenis;
    active = lenis;
    // Os efeitos ligados ao scroll (CleanFx, anel, barra) ouvem isto: corre no
    // mesmo frame em que o Lenis mexe no scroll, por isso não ficam um frame atrás.
    lenis.on("scroll", () => window.dispatchEvent(new Event("cl:scroll")));

    const sync = () => {
      const locked =
        document.body.style.overflow === "hidden" || document.documentElement.classList.contains("menu-open");
      if (locked) lenis.stop();
      else lenis.start();
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      window.removeEventListener("popstate", onPop);
      observer.disconnect();
      lenis.destroy();
      lenisRef.current = null;
      active = null;
    };
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (fromHistory.current) {
      fromHistory.current = false;
      return;
    }
    if (window.location.hash) return;
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
