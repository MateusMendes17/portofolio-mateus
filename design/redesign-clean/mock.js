// Mock do redesign "super clean": interações partilhadas. Só transform e opacity.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Texto que rola no hover: duas cópias empilhadas (a segunda escondida dos leitores de ecrã).
  $$("[data-roll]").forEach((el) => {
    const t = el.textContent.trim();
    el.innerHTML = `<span class="roll"><span><span>${t}</span><span aria-hidden="true">${t}</span></span></span>`;
  });
  // Letras que saltam no hover.
  $$("[data-wave]").forEach((el) => {
    const t = el.textContent;
    el.setAttribute("aria-label", t);
    el.innerHTML = [...t].map((ch) => `<span aria-hidden="true">${ch === " " ? "&nbsp;" : ch}</span>`).join("");
    el.classList.add("wave");
  });
  // Palavras que acendem.
  $$("[data-words]").forEach((el) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
  });

  // Reveals (uma vez).
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      if (e.target.dataset.count) count(e.target);
      io.unobserve(e.target);
    }),
    { threshold: 0.2, rootMargin: "0px 0px -6% 0px" }
  );
  $$(".rv, .lines, .reveal-img, [data-count], [data-bars]").forEach((el) => io.observe(el));
  // Elementos recortados (clip-path a 100%) não "entram" no ecrã: observa-se o pai.
  $$(".wipe").forEach((el) => io.observe(el.parentElement));
  requestAnimationFrame(() => $$("[data-load] .rv, [data-load] .lines, [data-load].lines").forEach((el) => el.classList.add("in")));

  function count(el) {
    const end = parseFloat(el.dataset.count);
    if (reduce) { el.textContent = end; return; }
    const t0 = performance.now();
    const step = (t) => {
      const p = clamp((t - t0) / 1400), e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(end * e);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // Tema com círculo a expandir a partir do botão.
  const themeBtn = document.getElementById("theme");
  if (localStorage.getItem("mock-theme") === "dark") document.documentElement.classList.add("dark");
  // #dark / #light no endereço força o tema (usado pela pré-visualização do telemóvel).
  const hashTheme = () => {
    if (location.hash === "#dark" || location.hash === "#light") document.documentElement.classList.toggle("dark", location.hash === "#dark");
    if (themeBtn) themeBtn.textContent = document.documentElement.classList.contains("dark") ? "Claro" : "Escuro";
  };
  addEventListener("hashchange", hashTheme);
  const label = () => (themeBtn.textContent = document.documentElement.classList.contains("dark") ? "Claro" : "Escuro");
  hashTheme();
  if (themeBtn) {
    label();
    themeBtn.addEventListener("click", (e) => {
      const flip = () => {
        const dark = document.documentElement.classList.toggle("dark");
        localStorage.setItem("mock-theme", dark ? "dark" : "light");
        label();
      };
      document.documentElement.style.setProperty("--vx", e.clientX + "px");
      document.documentElement.style.setProperty("--vy", e.clientY + "px");
      if (document.startViewTransition && !reduce) document.startViewTransition(flip);
      else flip();
    });
  }
  $$(".lang").forEach((g) => $$("button", g).forEach((b) => b.addEventListener("click", () => {
    const lang = b.textContent.trim();
    $$(".lang button").forEach((x) => x.setAttribute("aria-pressed", String(x.textContent.trim() === lang)));
  })));

  // Menu do telemóvel: abre num círculo a partir do botão, links em cascata.
  const menuBtn = document.querySelector(".menu-btn");
  const menu = document.getElementById("mmenu");
  if (menuBtn && menu) {
    const setMenu = (open) => {
      document.documentElement.classList.toggle("menu-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      menu.setAttribute("aria-hidden", String(!open));
      $$("a, button", menu).forEach((el) => (el.tabIndex = open ? 0 : -1));
    };
    setMenu(false);
    menuBtn.addEventListener("click", () => setMenu(!document.documentElement.classList.contains("menu-open")));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
    const mmTheme = menu.querySelector(".mm-theme");
    const sync = () => (mmTheme.textContent = document.documentElement.classList.contains("dark") ? "Tema claro" : "Tema escuro");
    sync();
    mmTheme.addEventListener("click", () => { themeBtn.click(); setTimeout(sync, 50); });
  }

  // Separadores com indicador que desliza + filtro.
  $$(".tabs").forEach((tabs) => {
    const pill = document.createElement("span");
    pill.className = "pill";
    tabs.prepend(pill);
    const place = () => {
      const on = tabs.querySelector('[aria-pressed="true"]');
      pill.style.width = on.offsetWidth + "px";
      pill.style.transform = `translateX(${on.offsetLeft}px)`;
    };
    $$("button", tabs).forEach((b) => b.addEventListener("click", () => {
      $$("button", tabs).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      place();
      const f = b.dataset.filter;
      if (f) $$("[data-cat]").forEach((el) => {
        const show = f === "all" || el.dataset.cat === f;
        el.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: reduce ? 0 : 500, easing: "cubic-bezier(.25,.1,.25,1)" });
        el.hidden = !show;
      });
      const live = document.querySelector("[data-showing]");
      if (live) { const n = $$("[data-cat]:not([hidden])").length; live.textContent = `A mostrar ${n} projeto${n === 1 ? "" : "s"}`; }
    }));
    addEventListener("resize", place);
    setTimeout(place, 50);
  });

  // Perguntas.
  $$(".faq .q button").forEach((b) => b.addEventListener("click", () => {
    const q = b.closest(".q");
    const open = q.classList.toggle("open");
    b.setAttribute("aria-expanded", String(open));
  }));

  // Copiar email.
  $$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch {}
    const old = b.innerHTML;
    b.textContent = "Copiado ✓";
    setTimeout(() => (b.innerHTML = old), 1600);
  }));

  // Formulário em passos (mock).
  $$("[data-steps]").forEach((form) => {
    const steps = $$("[data-step]", form);
    const bar = form.querySelector(".progress i");
    const counter = form.querySelector("[data-step-label]");
    let i = 0;
    const show = (n) => {
      steps.forEach((s, k) => {
        s.hidden = k !== n;
        if (k === n && !reduce) s.animate([{ opacity: 0, transform: "translateX(24px)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: "cubic-bezier(.25,.1,.25,1)" });
      });
      bar.style.transform = `scaleX(${(n + 1) / steps.length})`;
      counter.textContent = `Passo ${n + 1} de ${steps.length}`;
    };
    form.addEventListener("click", (e) => {
      const t = e.target.closest("[data-next], [data-prev], .choice");
      if (!t) return;
      if (t.classList.contains("choice")) { $$(".choice", t.parentElement).forEach((c) => c.setAttribute("aria-pressed", String(c === t))); return; }
      e.preventDefault();
      i = clamp(i + (t.hasAttribute("data-next") ? 1 : -1), 0, steps.length - 1);
      show(i);
    });
    show(0);
  });

  // Imagem que segue o rato nas listas.
  const follow = document.querySelector(".follow");
  if (follow && fine && !reduce) {
    const img = follow.querySelector("img");
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      follow.style.left = cx + "px"; follow.style.top = cy + "px";
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    $$("[data-img]").forEach((row) => {
      row.addEventListener("mouseenter", () => { img.src = row.dataset.img; follow.classList.add("on"); });
      row.addEventListener("mouseleave", () => follow.classList.remove("on"));
      row.addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(loop); });
    });
  }

  // Inclinação suave a seguir o rato.
  if (fine && !reduce) $$("[data-tilt]").forEach((el) => {
    el.style.transition = "transform .6s cubic-bezier(.25,.1,.25,1)";
    el.parentElement.style.perspective = "1400px";
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `rotateY(${(px * 5).toFixed(2)}deg) rotateX(${(-py * 5).toFixed(2)}deg)`;
    });
    el.addEventListener("mouseleave", () => (el.style.transform = ""));
  });

  // Processo: passos que abrem no hover (desktop) ou no toque.
  $$(".pstep").forEach((b) => {
    const set = (open) => { b.classList.toggle("open", open); b.setAttribute("aria-expanded", String(open)); };
    if (fine) { b.addEventListener("mouseenter", () => set(true)); b.addEventListener("mouseleave", () => set(false)); }
    b.addEventListener("click", () => set(!b.classList.contains("open")));
    b.addEventListener("focus", () => set(true));
    b.addEventListener("blur", () => set(false));
  });

  // Avaliador: exemplos escritos no campo vazio e análise animada ao enviar.
  $$("[data-audit]").forEach((box) => {
    const input = box.querySelector("input");
    const form = box.querySelector("form");
    const btn = form.querySelector("button");
    const items = $$(".scan li", box);
    const status = box.querySelector(".scan-status");
    const examples = ["www.restaurante-lisboa.pt", "www.clinica-do-porto.pt", "www.a-minha-loja.pt"];
    let ex = 0, ch = 0, del = false, timer = 0;
    const type = () => {
      if (document.activeElement === input || input.value) { input.placeholder = "www.o-seu-site.pt"; timer = setTimeout(type, 600); return; }
      const word = examples[ex];
      ch += del ? -1 : 1;
      input.placeholder = word.slice(0, ch) + (reduce ? "" : "|");
      let wait = del ? 35 : 75;
      if (!del && ch === word.length) { wait = 1600; del = true; }
      else if (del && ch === 0) { del = false; ex = (ex + 1) % examples.length; wait = 400; }
      timer = setTimeout(type, wait);
    };
    if (reduce) input.placeholder = examples[0]; else type();
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      clearTimeout(timer);
      btn.disabled = true;
      btn.querySelector(".label").textContent = "A analisar…";
      items.forEach((li) => li.classList.remove("done", "busy"));
      let k = 0;
      const next = () => {
        if (k > 0) { items[k - 1].classList.remove("busy"); items[k - 1].classList.add("done"); }
        status.textContent = `${Math.round((k / items.length) * 100)}%`;
        if (k === items.length) {
          status.textContent = "Pronto. A abrir o relatório…";
          setTimeout(() => (location.href = "avaliador.html"), 900);
          return;
        }
        items[k].classList.add("busy");
        k++;
        setTimeout(next, reduce ? 60 : 420);
      };
      next();
    });
  });

  // Início: o setor muda a frase do título, o projeto e os cartões.
  $$("[data-rotator]").forEach((hero) => {
    const words = $$(".rot-word", hero);
    const tabs = $$(".sectors button", hero);
    const imgs = $$(".hm-img", hero);
    const chips = $$(".hm-chip", hero);
    const sectorsEl = hero.querySelector(".sectors");
    const META = JSON.parse(hero.dataset.meta || "[]");
    const DUR = 3600;
    let cur = 0, timer = 0, paused = false;
    sectorsEl.style.setProperty("--dur", DUR + "ms");
    // Efeito "descodificar": as letras baralham-se até formar a palavra.
    const GLYPHS = "abcdefghijklmnopqrstuvwxyz#/<>_*";
    const scramble = (el) => {
      const text = el.dataset.text;
      if (reduce) { el.textContent = text; return; }
      const t0 = performance.now(), dur = 650;
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        const fixed = Math.floor(p * text.length);
        el.textContent = [...text].map((ch, i) => (i < fixed || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join("");
        if (p < 1) requestAnimationFrame(step); else el.textContent = text;
      };
      requestAnimationFrame(step);
    };
    const go = (n) => {
      if (n === cur) return;
      scramble(words[n]);
      words[cur].classList.remove("on"); words[cur].classList.add("out");
      const prev = words[cur]; setTimeout(() => prev.classList.remove("out"), 800);
      words[n].classList.add("on");
      imgs[cur].classList.remove("on"); imgs[n].classList.add("on");
      tabs.forEach((t, k) => t.setAttribute("aria-selected", String(k === n)));
      chips.forEach((c) => c.classList.add("swap"));
      setTimeout(() => {
        const m = META[n];
        if (m) {
          hero.querySelector("[data-h-name]").textContent = m[0];
          hero.querySelector("[data-h-sector]").textContent = m[1];
          hero.querySelector("[data-h-score]").textContent = m[2];
        }
        chips.forEach((c) => c.classList.remove("swap"));
      }, 350);
      cur = n;
      schedule();
    };
    const schedule = () => { clearTimeout(timer); if (!paused && !reduce) timer = setTimeout(() => go((cur + 1) % tabs.length), DUR); };
    tabs.forEach((t, k) => t.addEventListener("click", () => { paused = true; sectorsEl.classList.add("paused"); clearTimeout(timer); go(k); }));
    // Restart the first progress bar after load.
    requestAnimationFrame(() => { tabs[0].setAttribute("aria-selected", "false"); requestAnimationFrame(() => { tabs[0].setAttribute("aria-selected", "true"); schedule(); }); });
  });

  // Avaliador (topo): relatório de exemplo que se vai fazendo e espelha o que se escreve.
  $$("[data-report-demo]").forEach((sec) => {
    const input = sec.querySelector("input");
    const form = sec.querySelector("form");
    const label = form.querySelector(".label");
    const urlEl = sec.querySelector("[data-r-url]");
    const tag = sec.querySelector("[data-r-tag]");
    const scoreEl = sec.querySelector("[data-r-score]");
    const ring = sec.querySelector(".r-score .fg");
    const rows = $$(".r-rows li", sec);
    const fix = sec.querySelector("[data-r-fix]");
    const PROFILES = [
      { url: "restaurante-lisboa.pt", v: [92, 48, 74, 41, 66, 70, 58], fix: ["Descrição em falta no Google", "Imagens pesadas", "Página lenta no telemóvel"] },
      { url: "clinica-do-porto.pt", v: [100, 88, 95, 79, 84, 90, 92], fix: ["Imagens sem texto alternativo", "Botão de marcação pouco visível"] },
      { url: "a-minha-loja.pt", v: [70, 62, 55, 38, 72, 64, 45], fix: ["Sem HTTPS em todas as páginas", "Checkout lento", "Texto pequeno no telemóvel"] },
    ];
    let timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, reduce ? 0 : ms));
    const clear = () => { timers.forEach(clearTimeout); timers = []; };
    const score = (v) => Math.round(v.reduce((a, b) => a + b, 0) / v.length);
    function reset() {
      rows.forEach((li) => { li.classList.remove("lit", "low"); li.querySelector("i").style.transform = "scaleX(0)"; li.querySelector("b").textContent = "–"; });
      ring.style.strokeDashoffset = 327; scoreEl.textContent = "0"; fix.innerHTML = "&nbsp;";
    }
    function run(p, done) {
      reset();
      urlEl.textContent = p.url;
      rows.forEach((li, i) => later(() => {
        li.classList.add("lit");
        li.classList.toggle("low", p.v[i] < 60);
        li.querySelector("i").style.transform = `scaleX(${p.v[i] / 100})`;
        li.querySelector("b").textContent = p.v[i];
      }, 300 + i * 200));
      const s = score(p.v);
      later(() => {
        ring.style.strokeDashoffset = 327 * (1 - s / 100);
        const t0 = performance.now();
        const tick = (t) => { const k = clamp((t - t0) / 1100); scoreEl.textContent = Math.round(s * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      }, 300 + rows.length * 200);
      later(() => {
        fix.innerHTML = `<span class="muted">Corrigir primeiro:</span><br>` + p.fix.map((f, i) => `<span class="pill" style="--i:${i}">${f}</span>`).join("");
      }, 1700 + rows.length * 200);
      later(done, 5200 + rows.length * 200);
    }
    let k = 0, user = false;
    const loop = () => { if (user) return; tag.textContent = "Exemplo"; run(PROFILES[k], () => { k = (k + 1) % PROFILES.length; loop(); }); };
    input.placeholder = "https://o-seu-site.pt";
    input.addEventListener("input", () => {
      user = true; clear(); reset();
      tag.textContent = "A sua análise";
      urlEl.textContent = input.value.replace(/^https?:\/\//, "") || "o-seu-site.pt";
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!input.value.trim()) { input.focus(); return; }
      user = true; clear();
      label.textContent = "A analisar…";
      tag.textContent = "Simulação do mock";
      const seed = [...input.value].reduce((a, c) => a + c.charCodeAt(0), 0);
      const v = rows.map((_, i) => 45 + ((seed * (i + 3)) % 55));
      run({ url: input.value.replace(/^https?:\/\//, ""), v, fix: ["Exemplo: velocidade no telemóvel", "Exemplo: descrição no Google"] }, () => (label.textContent = "Analisar"));
    });
    later(loop, 900);
  });

  // Checklist: marcar pontos e email com confirmação.
  $$("[data-checklist]").forEach((card) => {
    const doc = card.querySelector(".doc");
    const items = $$(".item", card);
    const done = card.querySelector("[data-done]");
    const bar = card.querySelector(".doc-bar i");
    const update = () => {
      const n = items.filter((i) => i.getAttribute("aria-pressed") === "true").length;
      done.textContent = `${n} de 12`;
      bar.style.transform = `scaleX(${n / 12})`;
      doc.classList.toggle("all", n === items.length);
    };
    items.forEach((i) => i.addEventListener("click", () => { i.setAttribute("aria-pressed", String(i.getAttribute("aria-pressed") !== "true")); update(); }));
    const form = card.querySelector(".nl");
    const email = form.querySelector("input");
    email.addEventListener("input", () => form.classList.toggle("ready", /\S+@\S+\.\S+/.test(email.value)));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.classList.contains("ready")) { email.focus(); if (!reduce) form.animate([{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }], { duration: 300 }); return; }
      form.hidden = true;
      card.querySelector(".nl-done").hidden = false;
    });
  });

  // Ligado ao scroll.
  const procs = $$("[data-proc]");
  const words = $$("[data-words]");
  const cards = $$(".card");
  const hs = $$(".hscroll");
  const rings = $$("[data-ring]");
  const header = document.querySelector("header");
  let lastY = scrollY;

  function frame() {
    const vh = innerHeight;
    // Cabeçalho esconde ao descer e volta ao subir.
    const y = scrollY;
    header.classList.toggle("hide", y > 200 && y > lastY && !document.documentElement.classList.contains("menu-open"));
    // Barra de contacto no telemóvel: aparece depois do primeiro ecrã e some junto ao contacto final.
    const mbar = document.querySelector(".mbar");
    if (mbar) {
      const end = document.querySelector(".contact");
      const nearEnd = end && end.getBoundingClientRect().top < vh * 0.9;
      const show = y > vh * 0.7 && !nearEnd;
      mbar.classList.toggle("show", show);
      mbar.setAttribute("aria-hidden", String(!show));
    }
    lastY = y;

    words.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = clamp((vh * 0.8 - r.top) / (vh * 0.45 + r.height * 0.5));
      const n = Math.round(p * el.children.length);
      [...el.children].forEach((w, i) => w.classList.toggle("on", reduce || i < n));
    });
    if (reduce) return;

    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const top = parseFloat(getComputedStyle(card).top);
      const p = clamp((vh - next.getBoundingClientRect().top) / (vh - top));
      card.style.transform = `scale(${(1 - p * 0.06).toFixed(4)})`;
      card.style.setProperty("--dim", (p * 0.35).toFixed(3));
    });

    if (innerWidth > 760) hs.forEach((sec) => {
      const track = sec.querySelector(".track");
      const r = sec.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - vh));
      const max = track.scrollWidth - innerWidth;
      track.style.transform = `translate3d(${(-max * p).toFixed(1)}px,0,0)`;
      const bar = sec.querySelector(".hbar i");
      if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
      const steps = $$(".hstep", sec);
      steps.forEach((s, k) => s.classList.toggle("on", p >= k / steps.length - 0.02));
    });

    // Processo: a linha enche, o ponto corre e cada passo acende.
    procs.forEach((proc) => {
      const r = proc.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (vh * 0.55));
      proc.querySelector(".proc-fill").style.transform = `scaleX(${p.toFixed(4)})`;
      const rail = proc.querySelector(".proc-rail");
      proc.querySelector(".proc-dot").style.transform = `translateX(${(rail.offsetWidth * p).toFixed(1)}px)`;
      const steps = $$(".pstep", proc);
      steps.forEach((s, k) => s.classList.toggle("on", p >= k / steps.length + 0.02));
    });

    // Página de caso: o site inteiro desliza dentro da janela enquanto se desce.
    $$("[data-scrollshot]").forEach((sec) => {
      if (innerWidth <= 760) return;
      const r = sec.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - vh));
      const img = sec.querySelector(".view img"), view = img.parentElement;
      img.style.transform = `translate3d(0, ${(-(img.offsetHeight - view.offsetHeight) * p).toFixed(1)}px, 0)`;
      const hint = sec.querySelector(".hint");
      if (hint) hint.style.opacity = p > 0.05 ? "0" : "1";
    });

    rings.forEach((svg) => {
      const r = svg.getBoundingClientRect();
      const p = clamp((vh - r.top) / (vh * 0.8));
      const c = svg.querySelector(".fg"), len = c.getTotalLength(), target = parseFloat(svg.dataset.ring) / 100;
      c.style.strokeDasharray = len;
      c.style.strokeDashoffset = len * (1 - target * p);
      const out = svg.parentElement.querySelector("[data-ring-value]");
      if (out) out.textContent = Math.round(target * 100 * p);
    });
  }
  let ticking = false;
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { frame(); ticking = false; }); } }, { passive: true });
  addEventListener("resize", frame);
  frame();
})();
