import type { ReactNode } from "react";

/**
 * Peças de texto do redesign "super clean" (design/redesign-clean/).
 * Tudo é feito no React (e não a partir do DOM) para que a troca PT/EN
 * volte a desenhar o texto sem confundir a hidratação.
 */

/** Texto que rola no hover: duas cópias empilhadas, a segunda escondida dos leitores de ecrã. */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  );
}

/** Letras que saltam no hover (título "Vamos falar?"). */
export function Wave({ text }: { text: string }) {
  return (
    <span className="wave">
      <span className="sr-only">{text}</span>
      {[...text].map((ch, i) => (
        <span key={i} aria-hidden="true">
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

/** Frase cujas palavras acendem com o scroll (o efeito está em CleanFx). */
export function Words({ text, className }: { text: string; className?: string }) {
  const words = text.trim().split(/\s+/);
  return (
    <p data-words className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="w">{w}</span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </p>
  );
}

/** Título em linhas que sobem por dentro de uma máscara. */
export function Lines({
  lines,
  as: Tag = "h2",
  className,
  load,
  start = 0,
}: {
  lines: ReactNode[];
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /** Atraso inicial (em linhas) para encadear com outros títulos. */
  start?: number;
  className?: string;
  /** Anima logo ao carregar (topo da página) em vez de esperar pelo scroll. */
  load?: boolean;
}) {
  return (
    <Tag className={["lines", className].filter(Boolean).join(" ")} data-load={load ? "" : undefined}>
      {lines.map((l, i) => (
        <span key={i}>
          <span style={{ ["--l" as string]: i + start }}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}
