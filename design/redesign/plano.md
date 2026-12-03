# Redesign do portefólio: plano (para aprovação)

Data: 2026-12-02. Estado: **plano e mock, nada construído**. Construo só depois do "sim" do Mateus.

Objetivo: um site que impressione no primeiro ecrã **e** leve o visitante a pedir orçamento. Menos texto, uma ação clara e o movimento ao serviço da mensagem.

---

## 1. Auditoria do site atual (medida a 2026-12-02, desktop 1280×768, portofolio-mateus.vercel.app)

| Medida | Valor |
| --- | --- |
| Secções na home | 10 |
| Altura da home | 8460 px (cerca de 11 ecrãs) |
| Palavras na home | 872 |
| Links e botões dentro do `main` | 24 |

O que está a travar a conversão:

1. **O primeiro ecrã mostra o nome, não a oferta.** "MATEUS MENDES" ocupa metade da dobra. O que o cliente recebe está numa frase de 24 a 38 px. O CTA principal é um selo circular a rodar, que não parece um botão. "Marcar chamada" é um link sublinhado.
2. **Há demasiados caminhos.** Avaliador, quiz, GitHub, projetos, formulário, chamada, WhatsApp e email competem entre si. Seis secções tentam convencer (Porquê, Avaliador, Processo, Provas, Quiz, FAQ) e cada uma tem o seu CTA.
3. **A faixa de stack (Next.js, TypeScript…) fala para programadores.** O cliente de uma clínica ou de um restaurante não compra TypeScript.
4. **Os projetos, que são a melhor prova, estão escondidos.** São uma lista de nomes, e a imagem só aparece em hover, por isso nunca aparece no telemóvel.
5. **A prova é honesta mas enfraquece-se a si própria.** "Estou a começar, por isso ainda não tenho avaliações" é a primeira coisa que se lê nessa secção. A honestidade fica; o enquadramento muda para mostrar o que se pode verificar.
6. **O Avaliador, que é o melhor íman de leads, está colado ao "Sem agência".** Merece um momento próprio.

O que fica, porque funciona: a paleta (preto `#0b0b0c`, creme `#f4f2ea`, chartreuse `#d7ff3f`), Space Grotesk + Inter, o tom direto, o Avaliador, as medições reais com data, e o "fala com quem escreve o código".

---

## 2. A referência de movimento: o que medi

### developer.apple.com/design (a página pedida)

Abri a página, fiz scroll do topo ao fim e li os estilos e os scripts. **Não tem animação nenhuma no scroll.**

- Scripts: jQuery, navegação global e local, analytics. Nenhuma biblioteca de scroll (nem GSAP, nem ScrollTrigger, nem Lenis).
- Fixo: só a barra local "Design" (`position: sticky`, 52 px), durante a página toda (7502 px).
- Transições: só no menu e nos links, de 0,24 s a 0,32 s, com `cubic-bezier(0.4, 0, 0.6, 1)` em `opacity`/`transform`/`color`.
- Secções: hero (540 px), cartões em fundo preto (2558 px), lista (1559 px), histórias (2146 px). Os cartões aparecem já montados; a única "entrada" é a imagem do hero a carregar (lazy load).
- Fundo: passa de branco para preto de uma vez, por secção (sem transição).

Já estava registado nos princípios do skill (Maria Maluca, 2026-11-25) e confirmei de novo hoje.

### apple.com/macbook-air (página de produto, que tem o movimento que procuras)

Medi o scroll de 0 a 16 000 px em passos de 400 px, a ler o `transform` e a `opacity` que o JavaScript da página escreve em cada elemento.

- **Entrada dos títulos de secção:** `opacity` 0→1 com `translateY` de cerca de 9 px→0. O eyebrow (texto pequeno acima) entra de −3,5 px. A animação está ligada ao scroll: completa-se ao longo de uns 800 px de scroll, não por tempo.
- **Ritmo:** um "momento" a cada 1200 px, mais ou menos (≈1,5 ecrãs). Entre momentos, nada se mexe.
- **Transições de interface:** quase todas `opacity, transform` de 0,16 s a 0,32 s, `ease`.
- **Fundo:** alterna entre branco e `#f5f5f7` por secção, sem animar a cor.
- **Pin:** a única coisa fixa nesta página é a barra local. Os grandes momentos com pin das páginas de lançamento não estão aqui; nesta página o movimento é discreto.

**Conclusão para o nosso caso:** o "efeito Apple" não vem de animar muito. Vem de três coisas: (1) entradas curtas e pequenas (deslocamentos de 10 a 40 px), (2) muito espaço vazio entre momentos, para cada um ter o ecrã só para si, e (3) **um** momento forte. Aplico isto com a nossa marca, sem texto, imagens nem identidade da Apple.

---

## 3. Nova estrutura: 7 momentos, cerca de 6 ecrãs

Uma ação principal em todo o site: **Pedir orçamento**. Secundária: **Avaliar o meu site** (íman de leads). WhatsApp fica na barra fixa do telemóvel e no fim.

| # | Momento | Para que serve | CTA |
| --- | --- | --- | --- |
| 1 | Hero | Dizer em 5 segundos o que faço, para quem e o que o cliente ganha | Pedir orçamento · Avaliar o meu site |
| 2 | **Momento forte: um site real, medido** (pin + scrub) | Impressionar e provar ao mesmo tempo: um projeto a desfilar com números reais | — |
| 3 | Projetos | 3 projetos com imagem sempre visível | Ver projeto |
| 4 | Como trabalho | Juntar "Sem agência" e "Processo": a cara do Mateus + 3 passos | Pedir orçamento |
| 5 | Avaliador | O fundo passa a escuro: "O seu site está a perder clientes?" + campo | Avaliar |
| 6 | Perguntas | 4 objeções reais: preço, prazo, de quem é o site, manutenção | — |
| 7 | Contacto | Título grande e três caminhos | Pedir orçamento · WhatsApp · Marcar chamada |

Sai da home (fica noutras páginas ou desaparece): faixas de stack, quiz (vai para `/sobre`), secção "Provas" (o GitHub passa para os projetos e as medições passam para o momento 2), selo a rodar, relógio de Lisboa.

**Telemóvel:** depois do hero aparece uma barra fixa em baixo com "Pedir orçamento" e "WhatsApp" escritos (princípio do skill: botão fixo de contacto no telemóvel).

---

## 4. Movimento secção a secção

Regras gerais (o teu pedido):

- Só `transform` e `opacity`. Sem animar `width`, `height`, `top` nem `background-color`. A mudança de fundo é uma camada escura fixa cuja `opacity` muda.
- Reveal: 0,8 s, `cubic-bezier(0.25, 0.1, 0.25, 1)`, de 32 px abaixo, uma só vez.
- Títulos grandes: reveal por linha (cada linha sobe 100% da própria altura dentro de uma máscara), 90 ms entre linhas.
- Cartões: stagger de 100 ms.
- Ritmo: entre 1 e 1,5 ecrãs de scroll entre momentos, para nunca haver duas coisas a mexer ao mesmo tempo.
- `prefers-reduced-motion`: sem deslocamentos, sem pin, sem parallax; só fade de 0,4 s.
- Abaixo de 768 px: sem pin. O momento forte passa a três cartões empilhados com reveal.

| # | O que entra, de onde | Velocidade e easing | Fixo / pin | Parallax, scale, fade, blur, fundo |
| --- | --- | --- | --- | --- |
| 1 Hero | Eyebrow (fade, 0 ms) → título por linha, de baixo (90 ms entre linhas) → texto e CTAs (de 24 px, +300 ms) → janela do projeto (de 40 px, scale 0,96→1, +450 ms). Ao carregar, não ao scroll. | 0,8 s, `cubic-bezier(0.25,0.1,0.25,1)` | Nada | Ao sair, a janela sobe a 0,85× a velocidade do scroll (parallax leve) e o título faz fade para 0,4 |
| 2 Momento forte | A janela do browser chega a 0,84 de escala e cresce até 1. Dentro dela, a página da Cota Zero desliza (o screenshot longo). À esquerda, três frases trocam: "Abre em 2 segundos" → "Aparece no Google" → "Pensado para o telemóvel", cada uma com o número medido | Ligado ao scroll (scrub), sem easing próprio; cada frase faz fade + 24 px no seu terço | **Pin de 250 vh (≈1900 px a 768 px de altura)**, só ≥ 768 px | Scale 0,84→1 no primeiro quinto; o fundo fica creme. No fim do pin, a janela desfaz a fixação e sobe normalmente |
| 3 Projetos | Título por linha; 3 cartões de baixo (32 px) com stagger de 100 ms | 0,8 s, mesmo easing | Nada | Imagem dentro de cada cartão com parallax de −6% a +6% (move-se mais devagar que o cartão). Hover: imagem scale 1,03 em 0,4 s |
| 4 Como trabalho | Foto (fade + scale 0,96→1) → título por linha → 3 passos com stagger de 100 ms | 0,8 s | Nada | — |
| 5 Avaliador | Ao entrar, a camada escura sobe de opacity 0→1 durante 40 vh de scroll (o site "apaga as luzes"). Título por linha, campo de 24 px | Fundo: scrub. Texto: 0,8 s | Nada | Mudança de fundo creme → preto por opacity. Ao sair, volta ao creme |
| 6 Perguntas | Linhas de 20 px com stagger de 80 ms. Abrir resposta: só opacity + translateY (sem animar altura; usar `grid-template-rows` 0fr→1fr sem transição, ou `<details>`) | 0,6 s | Nada | — |
| 7 Contacto | Título gigante por linha (2 linhas), botões de 24 px com stagger de 100 ms | 0,9 s | Nada | — |
| Barra (telemóvel) | Sobe de 100% quando o hero sai do ecrã | 0,4 s | `position: fixed` em baixo | — |

---

## 5. Técnica

- **Next.js 16** (o projeto já está no 16.3.8; o pedido dizia 15, mantenho o 16) + React 19 + Tailwind v4.
- **Motion** (`framer-motion` v13, já instalado): `useScroll` + `useTransform` para o pin e o parallax, `whileInView` para os reveals. **Não adiciono GSAP**: o Motion já faz tudo o que este plano pede e evita uma biblioteca nova.
- **Lenis** para scroll suave: só em dispositivos com rato (`pointer: fine`), desligado com `prefers-reduced-motion` e no telemóvel (o scroll nativo do telemóvel já é suave e o Lenis aí piora a resposta ao toque).
- 60 fps: `will-change: transform` só durante o pin; nada de `filter: blur` em scroll (é caro); imagens com `next/image` e tamanhos fixos para CLS 0.
- O momento forte usa o `long.webp` da Cota Zero (960×4213), que já existe, e os números de `site-metrics.ts` (Cota Zero, medido a 2026-11-08: Avaliador 95, Lighthouse desempenho 98, LCP 2,0 s, CLS 0). **Antes de publicar, volto a medir** e atualizo a data.
- Medir antes e depois: Lighthouse mobile da home atual e da nova, com a data. Meta: 90+ em todas as categorias e LCP < 2,5 s, apesar da animação.

---

## 6. Textos propostos (rascunho; o skill `copy-web` afina)

- **Hero:** "Sites que trazem clientes. Não só visitas." / "Faço websites e lojas online para pequenos negócios em Portugal: rápidos, fáceis de encontrar no Google e feitos para o cliente ligar." / Linha de confiança: "Resposta em 24 h · Faturação legal · O site, o domínio e os dados são seus".
- **Momento forte:** "Não confie na minha palavra. Veja um site meu a ser medido."
- **Como trabalho:** "Fala comigo do primeiro contacto à entrega." Passos: Conversa (15 min, grátis) → Proposta com prazo fechado → Site no ar, e é seu.
- **Contacto:** "Vamos pôr o seu negócio online?"

---

## 7. O que falta decidir (Mateus)

1. Aprovar a estrutura de 7 momentos (e o que sai da home).
2. Aprovar o momento forte com a Cota Zero (ou outro projeto com `long.webp`).
3. Aprovar os textos do hero, ou passo pelo `copy-web` primeiro.
4. Lenis: sim só em desktop (recomendo) ou nada.


---

## 8. Versão 2 (2026-12-02, depois do feedback do Mateus)

Feedback: "mais ou menos isso, mas perdeste muita informação; mais animações de scroll; Projetos com todos os projetos; páginas próprias para Como trabalho e Avaliador; tirar Perguntas da navbar?"

**Navegação:** Serviços · Projetos · Como trabalho · Avaliador + botão "Pedir orçamento". As Perguntas saem da navbar: quem procura dúvidas desce até elas, e na navbar só ocupam o lugar de um caminho que vende. Ficam no fim da home e de cada página, com as perguntas que fazem sentido nessa página.

**Home (11 secções):** hero · faixas que andam com o scroll · frase com palavras que acendem · serviços (3 cartões com o que incluem) · momento forte com a Cota Zero · 3 projetos · 6 garantias · resumo de Como trabalho (4 passos) · Avaliador com fundo escuro · 5 perguntas · contacto.

**Projetos:** os 8 projetos, cada um com janela de browser, setor e cidade, resumo, 3 números medidos (Avaliador, desempenho móvel, SEO, de 2026-11-08) a contar quando entram, e filtros (Todos, Institucional, Loja online, Landing page). Os números aparecem mesmo quando não são perfeitos (Torra Lusa: desempenho 79).

**Como trabalho:** retrato + título · frase com palavras que acendem · "Numa agência típica" vs. "Comigo" · linha temporal de 4 passos que enche com o scroll, cada passo com "O que recebe" · garantias em fundo escuro · 5 perguntas sobre o processo · contacto ("Começamos com 15 minutos?").

**Avaliador:** formulário no topo · 3 passos · momento forte: a nota do próprio portefólio (91, medido a 2026-11-08) sobe num anel enquanto aparecem os tipos de problema por prioridade · as 7 áreas com barras do peso · frase · 4 perguntas · contacto ("Quer que eu corrija isto?").

**Animações novas** (todas em transform/opacity, exceto o anel do Avaliador, que usa `stroke-dashoffset` num só SVG):

| Efeito | Onde | Como |
| --- | --- | --- |
| Barra de progresso de leitura | Cabeçalho, todas as páginas | scaleX 0→1 com o scroll da página |
| Janela que cresce | Hero da home | scale 0,9→1 e opacity 0,3→1 ao longo de 70% do ecrã |
| Faixas horizontais | Home e Projetos | translateX ligado ao scroll, sentidos opostos |
| Palavras que acendem | Frase da home, Como trabalho, Avaliador | cada palavra opacity 0,16→1 entre 85% e 35% do ecrã |
| Velocidades diferentes | 3 cartões de serviços | translateY de 0, −6% e −12% da distância ao centro do ecrã |
| Imagem dentro da moldura | Projetos, retrato | translateY −7% a +7% |
| Entradas laterais | Projetos (alternado), agência vs. comigo | translateX ±40 px → 0 |
| Números que contam | Projetos | 0 → valor em 1,2 s ao entrar |
| Linha temporal | Como trabalho | scaleY da linha com o scroll; cada passo acende a 60% do ecrã |
| Barras de peso | Avaliador | scaleX com stagger de 90 ms |
| Título final dos lados | Contacto, todas as páginas | linha 1 vem da esquerda, linha 2 da direita (±18vw → 0) |

**Pin: um por página**, e só ≥ 768 px: home (Cota Zero a desfilar) e Avaliador (a nota sobe). Projetos e Como trabalho não têm pin. Abaixo de 768 px e com `prefers-reduced-motion` não há pin, e o anel aparece logo com o valor final.

**Ficheiros do mock:** `mock.html` (home), `projetos.html`, `como-trabalho.html`, `avaliador.html`, com `mock.css` e `mock.js` partilhados. Abrem com duplo clique (não precisam de servidor).
