// Mock do redesign: motor de animação partilhado. Só transform e opacity.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wide = () => innerWidth >= 768;
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Partir os textos [data-words] em palavras (acendem com o scroll).
  $$("[data-words]").forEach((el) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
  });

  // Reveals: uma vez, quando 15% do elemento entra.
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      if (e.target.dataset.count) countUp(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
  $$(".rv, .lines, .bars, [data-count]").forEach((el) => io.observe(el));
  // O topo entra ao carregar, não ao scroll.
  requestAnimationFrame(() => $$("[data-load] .rv, [data-load] .lines").forEach((el) => el.classList.add("in")));

  function countUp(el) {
    const end = parseFloat(el.dataset.count);
    const dec = (el.dataset.count.split(".")[1] || "").length;
    if (reduce) { el.textContent = end.toFixed(dec).replace(".", ","); return; }
    const t0 = performance.now(), dur = 1200;
    const step = (t) => {
      const p = clamp01((t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (end * e).toFixed(dec).replace(".", ",");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // Filtros da página de projetos.
  $$("[data-filter]").forEach((btn) => btn.addEventListener("click", () => {
    $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    const f = btn.dataset.filter;
    $$("[data-cat]").forEach((row) => { row.hidden = f !== "all" && row.dataset.cat !== f; });
    const live = document.querySelector("[data-showing]");
    if (live) { const n = $$("[data-cat]:not([hidden])").length; live.textContent = `A mostrar ${n} projeto${n === 1 ? "" : "s"}`; }
    onScroll();
  }));

  const readbar = document.querySelector(".readbar");
  const darkness = document.querySelector(".darkness");
  const darks = $$("[data-dark]");
  const mbar = document.querySelector(".mbar");
  const top = document.querySelector("[data-load]");
  const words = $$("[data-words]");
  const parallax = $$("[data-py]");
  const speed = $$("[data-speed]");
  const scaleIn = $$("[data-scale-in]");
  const bands = $$("[data-band]");
  const slides = $$("[data-slide]");
  const timelines = $$(".timeline");
  const pins = $$("[data-pin]");

  function frame() {
    const vh = innerHeight, doc = document.documentElement;
    if (readbar) readbar.style.transform = `scaleX(${clamp01(scrollY / (doc.scrollHeight - vh)).toFixed(4)})`;
    if (mbar && top) mbar.classList.toggle("show", top.getBoundingClientRect().bottom < vh * 0.4);

    // Fundo escuro: opacity 0→1 em 40vh à entrada, 1→0 à saída.
    let dark = 0;
    darks.forEach((el) => {
      const r = el.getBoundingClientRect();
      const d = Math.min(clamp01((vh - r.top) / (vh * 0.4) - 0.6), clamp01((r.bottom - vh * 0.2) / (vh * 0.4)));
      el.classList.toggle("lit", d > 0.5);
      dark = Math.max(dark, d);
    });
    if (darkness) darkness.style.opacity = dark.toFixed(3);

    // Palavras que acendem entre 85% e 35% da altura do ecrã.
    words.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = clamp01((vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.5));
      const ws = el.children, lit = Math.round(p * ws.length);
      for (let i = 0; i < ws.length; i++) ws[i].classList.toggle("on", reduce || i < lit);
    });

    if (reduce) return;

    // Imagem que se move dentro da moldura (−7% a +7%).
    parallax.forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = clamp01((vh - r.top) / (vh + r.height));
      img.style.setProperty("--py", `${((p - 0.5) * -14 - 7).toFixed(2)}%`);
    });

    // Elementos a velocidades diferentes do scroll.
    speed.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      const off = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.speed);
      el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
    });

    // Cresce de 0,9 a 1 (com fade) enquanto entra no ecrã.
    scaleIn.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = clamp01((vh - r.top) / (vh * 0.7));
      el.style.transform = `scale(${(0.9 + 0.1 * p).toFixed(4)})`;
      el.style.opacity = (0.3 + 0.7 * p).toFixed(3);
    });

    // Faixas: andam na horizontal com o scroll.
    bands.forEach((el) => {
      const dir = el.dataset.band === "rev" ? 1 : -1;
      const r = el.getBoundingClientRect();
      el.style.transform = `translate3d(${(dir * (vh - r.top) * 0.35 - (dir > 0 ? 400 : 0)).toFixed(1)}px, 0, 0)`;
    });

    // Linhas do título final: entram dos lados e encontram-se ao centro.
    slides.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = clamp01((vh - r.top) / (vh * 0.8));
      const dir = el.dataset.slide === "right" ? 1 : -1;
      el.style.transform = `translate3d(${(dir * (1 - p) * 18).toFixed(2)}vw, 0, 0)`;
    });

    // Linha temporal: enche com o scroll e acende cada passo.
    timelines.forEach((tl) => {
      const r = tl.getBoundingClientRect();
      const p = clamp01((vh * 0.55 - r.top) / r.height);
      tl.querySelector(".rail-fill").style.transform = `scaleY(${p.toFixed(4)})`;
      $$(".tstep", tl).forEach((s) => s.classList.toggle("on", s.getBoundingClientRect().top < vh * 0.6));
    });

    // Momentos com pin (um por página), só ≥ 768 px.
    if (!wide()) return;
    pins.forEach((pin) => {
      const r = pin.getBoundingClientRect();
      const p = clamp01(-r.top / (r.height - (vh - 60)));
      (PIN[pin.dataset.pin] || (() => {}))(pin, p);
    });
  }

  const PIN = {
    // Home: um site real a desfilar enquanto trocam três números medidos.
    site(pin, p) {
      pin.querySelector(".pin-shot").style.transform = `scale(${(0.84 + 0.16 * clamp01(p / 0.2)).toFixed(4)})`;
      const img = pin.querySelector(".view img"), view = img.parentElement;
      img.style.transform = `translate3d(0, ${(-(img.offsetHeight - view.offsetHeight) * clamp01((p - 0.1) / 0.85)).toFixed(1)}px, 0)`;
      const bars = $$(".progress b", pin);
      $$(".claim", pin).forEach((el, i, all) => {
        const start = 0.1 + i * 0.3, end = start + 0.3;
        const fin = clamp01((p - start) / 0.06);
        const fout = i === all.length - 1 ? 1 : clamp01((end - p) / 0.06);
        el.style.opacity = Math.min(fin, fout).toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - fin) * 24 - (1 - fout) * 24).toFixed(1)}px, 0)`;
        bars[i].style.transform = `scaleX(${clamp01((p - start) / 0.3).toFixed(3)})`;
      });
    },
    // Avaliador: a nota sobe e os problemas aparecem por ordem de prioridade.
    score(pin, p) {
      const target = parseFloat(pin.dataset.target), q = clamp01(p / 0.6);
      const ring = pin.querySelector(".fg"), len = ring.getTotalLength();
      ring.style.strokeDasharray = len;
      ring.style.strokeDashoffset = (len * (1 - (q * target) / 100)).toFixed(1);
      pin.querySelector(".val b").textContent = Math.round(q * target);
      $$(".issue", pin).forEach((el, i) => {
        const o = clamp01((p - 0.25 - i * 0.12) / 0.08);
        el.style.opacity = o.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - o) * 16).toFixed(1)}px, 0)`;
      });
    },
  };

  let ticking = false;
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); } }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  // Sem pin (telemóvel ou reduced motion): mostrar o estado final.
  const settle = () => { if (reduce || !wide()) pins.filter((pin) => pin.dataset.pin === "score").forEach((pin) => PIN.score(pin, 1)); };
  addEventListener("resize", settle);
  settle();
  frame();
})();
