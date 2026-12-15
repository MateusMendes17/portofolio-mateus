"use client";

import { useCallback } from "react";
import { useTheme } from "next-themes";
import { useMounted } from "@/lib/hooks";

/**
 * Tema claro/escuro com o círculo que se expande a partir do clique
 * (View Transitions). Sem suporte ou com movimento reduzido, troca logo.
 */
export function useThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = mounted && resolvedTheme === "dark";

  const toggle = useCallback(
    (e?: { clientX: number; clientY: number }) => {
      const next = resolvedTheme === "dark" ? "light" : "dark";
      const root = document.documentElement;
      if (e) {
        root.style.setProperty("--vx", `${e.clientX}px`);
        root.style.setProperty("--vy", `${e.clientY}px`);
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
      const flip = () => {
        // Aplica a classe já, para o "depois" da transição ficar certo.
        root.classList.remove(next === "dark" ? "light" : "dark");
        root.classList.add(next);
        setTheme(next);
      };
      if (doc.startViewTransition && !reduce) doc.startViewTransition(flip);
      else flip();
    },
    [resolvedTheme, setTheme]
  );

  return { isDark, mounted, toggle };
}
