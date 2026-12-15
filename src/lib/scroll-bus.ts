/**
 * Um só ponto de escuta do scroll para todos os efeitos.
 *
 * Em cada frame lê-se o scrollY uma vez, correm todas as leituras
 * (getBoundingClientRect...) e só depois todas as escritas (transform,
 * classes, setState). Assim o browser calcula o layout uma vez por frame, em
 * vez de uma vez por componente (ler o scrollY ou um retângulo depois de outro
 * componente escrever um transform obriga a recalcular tudo).
 *
 * Com o Lenis, corre no próprio frame dele ("cl:scroll", ver SmoothScroll),
 * por isso os efeitos não ficam um frame atrás do scroll.
 */
type Sub = {
  /** Só leituras do DOM. Recebe o scrollY já lido. */
  read?: (y: number) => void;
  /** Só escritas no DOM (ou setState). */
  write?: (y: number) => void;
};

const subs = new Set<Sub>();
let bound = false;
let lastY = -1;

function run(force: boolean) {
  const y = window.scrollY;
  if (!force && y === lastY) return;
  lastY = y;
  subs.forEach((s) => s.read?.(y));
  subs.forEach((s) => s.write?.(y));
}

const onScroll = () => run(false);

/** Regista leituras/escritas ligadas ao scroll; devolve a função para sair. */
export function onScrollFrame(sub: Sub): () => void {
  if (!bound && typeof window !== "undefined") {
    bound = true;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("cl:scroll", onScroll);
  }
  subs.add(sub);
  // Primeira passagem só para este subscritor (estado inicial).
  const y = window.scrollY;
  sub.read?.(y);
  sub.write?.(y);
  return () => {
    subs.delete(sub);
  };
}
