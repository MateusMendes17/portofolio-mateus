import type { CSSProperties, ReactNode } from "react";

interface PageIntroProps {
  eyebrow: ReactNode;
  title: ReactNode;
  description: ReactNode;
  aside?: ReactNode;
  /** Visual opcional à direita do título (fotografia, colagem de projetos...). */
  media?: ReactNode;
}

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * Cabeçalho partilhado pelas páginas interiores, no tema do redesign
 * (o mesmo do topo da home): grelha fina e brilho chartreuse de fundo,
 * etiqueta em pílula, título a tamanho moderado e visual à direita.
 * As entradas são em CSS (rd-rise) para não atrasar o LCP.
 */
export function PageIntro({ eyebrow, title, description, aside, media }: PageIntroProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="rd-hero-bg">
        <div className="rd-hero-grid absolute inset-0" />
        <div className="pointer-events-none absolute top-[5%] right-[-12%] size-[min(70vw,680px)] rd-glow opacity-20" />
      </div>

      <div
        className={
          "mx-auto grid max-w-[1320px] items-center gap-x-12 gap-y-12 px-[var(--gutter)] pt-[clamp(2.5rem,1.5rem+4vw,5.5rem)] pb-[clamp(3.5rem,2.5rem+4vw,6.5rem)]" +
          (media ? " lg:grid-cols-[1fr_1fr]" : "")
        }
      >
        <div>
          <p
            className="rd-rise m-0 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-sm text-muted"
            style={d(0)}
          >
            <span className="home-dot" aria-hidden="true" />
            {eyebrow}
          </p>

          <h1
            style={d(90)}
            className="rd-rise m-0 mt-6 max-w-[16ch] font-heading text-[clamp(2.375rem,1.5rem+3.2vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-ink"
          >
            {title}
          </h1>

          <div style={d(200)} className="rd-rise mt-6 max-w-[52ch]">
            <p className="m-0 text-[clamp(1.0625rem,1rem+0.35vw,1.25rem)] leading-relaxed text-muted">{description}</p>
            {aside}
          </div>
        </div>

        {media && (
          <div style={d(300)} className="rd-rise">
            {media}
          </div>
        )}
      </div>
    </section>
  );
}
