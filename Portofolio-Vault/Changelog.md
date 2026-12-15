---
tags: [changelog]
---

# Changelog

## 2026-12-11 — Redesign "super clean" (só no localhost, por publicar)

**Porquê:** o Mateus pediu um site mais simples, moderno e com menos ruído visual, com animações de scroll fortes e muita interação, mas sem perder nenhuma funcionalidade. Os mocks foram aprovados em `design/redesign-clean/`. Ramo `redesign-clean`, sem commit.

**O que mudou:**
- **Sistema visual**: preto e branco quase puro (#fafaf9 / #0a0a0a) e um único toque de lima (#c6f432). Só a Inter (saiu a Space Grotesk). Os estilos estão em `src/app/clean.css`, com as bases na `@layer base` para que os utilitários do Tailwind dos componentes antigos continuem a ganhar.
- **Componentes novos** em `src/components/clean/`:
  - `CleanFx`: reveals, linhas, wipes, palavras que acendem, pilha de cartões, scroll horizontal, processo, imagem que segue o rato, tilt.
  - `HomeStage`: hero com palavra que roda por setor e o site correspondente.
  - `Text`, `Widgets`, `Blocks` e `ReportDemo`.
- **Header e rodapé** reescritos: navegação em texto, PT/EN, Claro/Escuro com círculo (View Transitions), menu de ecrã inteiro no telemóvel e rodapé mínimo.
- **Páginas reescritas**: Início, Projetos (filtros com pílula), Caso (scroll do site real, métricas, anterior/seguinte), Serviços (acordeão), Como trabalho (4 passos na horizontal), Avaliador (o formulário real com um relatório de exemplo que espelha o URL e depois mostra o resultado real), Contacto (canais, separadores mensagem/chamada, checklist interativa) e Sobre.
- **Mantido**: o Avaliador completo (progresso, resultados, PDF, comparação, formulário, calculadora de perdas), o formulário de contacto em 3 fases, as marcações Cal, a newsletter/checklist (`/api/newsletter`), o assistente (ProjectQuiz), a paleta Ctrl+K, a barra de leitura, a barra de WhatsApp no telemóvel e o PT/EN.
- **Saiu**: a newsletter do rodapé (fica a checklist do Contacto), o TechStackExplorer, o terminal e o InteractiveStats do Sobre, e a fonte Space Grotesk. Os componentes antigos continuam no código, sem uso.

**Verificado (2026-12-11, build de produção em localhost:3000):** typecheck, lint (0 erros), 74/74 testes e build passaram. Nas 10 páginas, a 1440 e 390 px, em claro e escuro, não há overflow, erros de consola nem conteúdo por revelar. Interações testadas no Chrome headless: setores do hero, tema, PT/EN, FAQ, scan do Avaliador (redireciona para `/avaliador?url=`), filtro de projetos, checklist, menu do telemóvel e barra de WhatsApp. **Por fazer antes de publicar:** medir o Lighthouse com um deploy de pré-visualização.

**Correções das animações (2026-12-12, depois de o Mateus dizer que estavam bugadas):**
- O topo de cada página ficava em branco até o JavaScript carregar (1–2 s); agora anima em CSS no primeiro paint (`[data-load]` em `clean.css`).
- Os reveals começavam com 20% do elemento visível e duravam ~1 s; agora começam quando o topo entra no ecrã (92%), duram 0,7–0,8 s, e o que fica para trás num scroll rápido ou âncora aparece logo (`CleanFx.tsx`).
- A palavra do topo da home baralhava-se ao hidratar; agora só descodifica quando o setor muda.
- Os contadores visíveis ao carregar saltavam do valor para 0 e voltavam; agora ficam com o valor, e os de baixo começam a 0 antes de serem vistos.
- A troca de projeto no topo era um cross-fade com as duas imagens sobrepostas e as outras capturas nunca carregavam (lazy escondidas); agora é uma cortina e as capturas carregam depois do `load`.
- Verificado: 74/74 testes, lint sem erros, build, crawl das 10 páginas, interações e testes de carregamento com CPU 4× mais lento.

**Ajustes de 2026-12-15:**
- Mudar de página pela navbar abre sempre no topo (o Lenis guardava a posição e o `scroll-behavior: smooth` animava o salto); voltar/avançar no browser mantém a posição (`SmoothScroll.tsx`).
- As perguntas (e o acordeão de Serviços) desapareciam ao abrir: o React reescrevia a classe e tirava o "in". O `CleanFx` passa a repor o "in" em tudo o que já foi revelado.
- Simulador do Avaliador redesenhado (`LossCalculator.tsx`): controlos deslizantes que continuam a aceitar texto, painel escuro com o valor por ano a deslizar até ao novo número e barras hoje/objetivo. Mesma conta e mesmos textos de aviso.

**Limpeza e otimização (2026-12-15):**
- Apagados 22 ficheiros de código sem uso (componentes das versões anteriores: redesign/, interactive/ exceto o quiz, MobileNav, ThemeToggle, LanguageToggle, CountUp, Testimonials, PageIntro, CommandPalette, projects.archive.ts...) e 7 imagens/SVG de `public/` que nada usava (incl. referencia.png, 244 KB).
- CSS sem uso removido: globals.css de 29,5 para ~18 KB, home.css de 11,5 para ~9 KB, regras antigas do cartão do checklist.
- Textos PT/EN sem uso removidos (secções antigas da home, sobre, terminal, stack explorer, cookies, paleta...): cerca de 45 KB a menos.
- framer-motion já não carrega em todas as páginas: a barra de progresso passou a um listener leve, o tema deixou de o usar; fica só no formulário de contacto, no quiz do Sobre e na página de agradecimento.
- O calendário Cal.com só é descarregado quando se abre o separador "Marcar chamada".
- A paleta Ctrl+K estava escondida desde o redesign (dentro de um `hidden`) mas carregava em todas as páginas: removida.
- Contacto: os canais de contacto aparecem sem esperar pelo JavaScript (LCP 3,9 s -> 1,1 s).
- Acessibilidade: palavras por acender da frase e números dos passos com contraste suficiente; títulos do formulário de contacto sem saltos de nível.
- Cartão "Receba o checklist" redesenhado: cartão escuro, folha do PDF com anel de progresso, os 4 pontos para marcar e os outros 8 desfocados com o selo "no PDF".
- Lighthouse mobile (build local, 2026-12-15), antes -> depois: Contacto desempenho 88 -> 99; acessibilidade 95-97 -> 100 em todas as 5 páginas medidas; desempenho 100 nas outras quatro.

**Animações mais suaves (2026-12-15):**
- Novo `lib/scroll-bus.ts`: um só ponto de escuta do scroll. Em cada frame lê-se o scroll uma vez, correm todas as leituras e só depois as escritas (CleanFx, barra de progresso, anel, cabeçalho, botões flutuantes). Antes, cada componente lia depois de outro escrever e o browser refazia o layout várias vezes por frame.
- Com o Lenis, os efeitos correm no próprio frame do scroll (deixaram de ficar um frame atrás) e o Lenis passou a `lerp` (sem "degraus" entre notches da roda). O botão de voltar ao topo usa o Lenis.
- CleanFx: medidas fixas em cache (só se refazem ao redimensionar) e só escreve quando o valor muda. O escurecer dos cartões empilhados passou a opacidade numa camada própria (antes era uma variável CSS herdada que recalculava o cartão inteiro).
- Fim dos re-renders do React a cada frame: a palavra do topo e os exemplos do Avaliador na home escrevem direto no DOM e param fora do ecrã; os contadores e o anel também. Commits do React durante um scroll da home: 176 -> 20.
- Linhas das listas: o deslize ao passar o rato passou de padding (layout) para transform.
- Medição (scroll com CPU 4x mais lenta, Chrome headless, 2026-12-15): layout durante o scroll da home 289 -> ~40-70 ms; melhor corrida da home 9% de frames lentos e pior frame 50 ms (antes 12% e 117 ms); páginas interiores sem frames longos. A máquina estava com carga variável, por isso os números oscilam entre corridas.

**Revisão antes de publicar (2026-12-15):** revisão independente (revisor-codigo) sem bloqueantes; corrigido:
- Processo da home: no telemóvel o toque abre o passo (antes abria e fechava logo); o passo aceso já não fica cinzento ao passar o rato; títulos dos passos deixaram de ser h3 dentro de botão.
- Avaliador da home leva a /avaliador com a análise a correr (`&analisar=1`).
- Relatório do Avaliador deixa de recomeçar a animação a cada tecla no formulário (objeto memorizado).
- Página 404 sem o botão de pesquisa (a paleta de comandos já não existe).
- Simulador do Avaliador: o leitor de ecrã ouve só o valor final, não os números a animar.
- Títulos do redesign em Inter (estavam a cair na fonte do sistema).
- Pequenos: transição de tema com a classe certa, números de "Como trabalho" visíveis com movimento reduzido, anel com o valor certo sem animação, respostas fechadas das perguntas fora do Tab, cabeçalho volta quando tem foco, menu móvel pára o scroll suave, separador do contacto desliza com o Lenis, foco volta ao email depois de um erro no checklist.
- Lighthouse mobile (local, 2026-12-15): 100/100/100/100 nas 5 páginas medidas.

## 2026-12-02 — Redesign com animações de scroll (publicado a 2026-12-03, PR #1)

**Porquê:** o site tinha muita informação que o cliente não lê (home com 10 secções, ~11 ecrãs, 872 palavras e 24 links) e o primeiro ecrã mostrava o nome em vez da oferta. Objetivo: impressionar e converter, com uma ação principal ("Pedir orçamento"). Plano e mock aprovados pelo Mateus em `design/redesign/` (`plano.md`, secção 8).

**O que mudou:**
- **Home nova** (`HomeView.tsx`): oferta no topo, faixas que andam com o scroll, frase cujas palavras acendem, 3 serviços, momento forte com pin (a Cota Zero a desfilar com os números medidos, `SitePin.tsx`), 3 projetos, 6 garantias, resumo de Como trabalho, Avaliador com fundo que escurece, perguntas e contacto final.
- **Projetos** (`ProjetosView.tsx`): os 8 projetos, cada um com setor, resumo e 3 números medidos (Avaliador, desempenho móvel, SEO) a contar, e filtros por tipo.
- **Página nova `/como-trabalho`** (`ComoTrabalhoView.tsx`): agência vs. comigo, linha temporal de 4 passos que enche com o scroll, garantias e perguntas. Está no sitemap.
- **Avaliador**: a ferramenta não mudou; por baixo entram 3 passos, o pin com a nota deste site num anel, as 7 áreas com o peso de cada uma, perguntas e contacto (`AvaliadorExplainer.tsx`).
- **Navegação**: Serviços · Projetos · Como trabalho · Avaliador + "Pedir orçamento" (as Perguntas saíram da navbar). O rodapé e a paleta de comandos têm todas as páginas.
- **Telemóvel**: a bolha do WhatsApp passou a barra fixa com "Pedir orçamento" e "WhatsApp" escritos (`WhatsAppFloat.tsx`); o botão "voltar ao topo" subiu para não a tapar.
- **Movimento** (`src/components/motion/`): reveals de 0,8 s com `cubic-bezier(0.25, 0.1, 0.25, 1)`, títulos por linha, barra de progresso de leitura, parallax, Lenis só em desktop com rato. Só `transform` e `opacity`; com `prefers-reduced-motion` não há deslocamentos nem pin. O topo de cada página anima em CSS para não atrasar o LCP.
- **Corrigido de passagem**: a linha de scan do formulário do Avaliador animava `top` e contava como layout shift (CLS 0,046); passou a `transform` (CLS 0).

**Verificado (2026-12-02):** typecheck, lint, 74 testes e build; todas as rotas (incluindo as páginas que não mudaram) e a 404; sem erros de consola; filtros, PT/EN, tema claro/escuro, 375 px e navegação entre páginas; o Avaliador real deu 98/100 ao site em produção.

**Medições (Lighthouse mobile local, 2026-12-02):** instáveis neste computador nesse dia (a mesma página variou entre 50 e 100 por causa da carga da máquina). Melhores corridas: home 100, Como trabalho 99, Avaliador 85, Projetos 70; antes: home 87, Projetos 85, Avaliador 85. JavaScript +20 KB (Lenis e componentes novos); peso total igual. Medir de novo no PageSpeed com um deploy de pré-visualização antes de publicar.

**Revisão independente (revisor-codigo, 2026-12-02) e correções:** com reduced motion a hidratação deixava conteúdo apagado (frase a 0,16, imagem a 0,3, título final deslocado) → novo `useReducedMotionSafe`; a barra de progresso devolvia `null` no cliente → escondida por CSS; o Lenis roubava a roda a listas com scroll e ignorava o bloqueio da paleta/menu → `allowNestedScroll` e pára enquanto o body tem `overflow: hidden`; os pins trocavam de layout depois de carregar → as duas versões vão no HTML e o CSS escolhe (`.pin-only`/`.pin-fallback`); conteúdo visível sem JavaScript; contador sem mexer no texto do React; rampa curta no fundo escuro; âncoras com o mesmo desvio do CSS; "Escreva/Receba" no Avaliador. Typecheck, lint, 74 testes e build voltaram a passar.

**2.ª ronda (feedback do Mateus, 2026-12-02):** navbar como no mock (nome, 4 links, "Pedir orçamento"; idioma e tema passaram para o rodapé e o menu móvel; pesquisa rápida só por Ctrl+K); topo da home refeito depois de pesquisa sobre heros que convertem (título menor em duas colunas, uma ação principal e a segunda como link, a cara do Mateus junto ao botão, composição com sites reais e o desempenho medido da Mendes Valadares, grelha e brilho de fundo); títulos de todas as páginas numa escala mais moderada; faixas removidas (home e Projetos); sem animação ao mudar de página (cortina e page-enter) e sem cursor personalizado; cartões de serviços refeitos com imagem de um projeto, para quem é e lista com visto (`HomeHero.tsx`).

**3.ª ronda (2026-12-02):** idioma e tema voltaram à navbar, no estilo dela (saíram do rodapé); "Fala diretamente comigo" leva ao contacto e há um link para os projetos; frase que acende com o scroll em todas as páginas principais (`Statement`); topo novo em Projetos (números reais: 8 sites, média 93 no Avaliador e 93 de desempenho, colagem de capturas), Serviços e Avaliador (cartão com a nota medida deste site); o cabeçalho partilhado das páginas interiores (`PageIntro`) passou ao tema novo, o que também muda Sobre e Contacto.

**Otimização (2026-12-03):** a página de Projetos travava no scroll. Medido em Chrome headless com o processador 4x mais lento: Projetos 30,4 ms/frame (276 frames lentos), Início 43,2 ms, Serviços 25,0 ms. Causa: o parallax das imagens e os cartões a flutuar eram movidos por JavaScript a cada frame, por cima de uma camada de fundo com máscara e `blur` de 120 px, que tinha de ser repintada. Correção: parallax e `Drift` passaram a CSS scroll-driven animations (`.rd-parallax`, `.rd-drift`, correm no compositor; Firefox fica parado); brilho com gradiente radial em vez de `blur`; fundo isolado (`contain` + `translateZ`) com desvanecer por gradiente em vez de `mask-image`. Logo a seguir: 6,0 / 5,9 / 5,6 ms e 0–2 frames lentos (medições seguintes variaram com a carga do computador). Limpeza: removidos 8 componentes sem uso (ProjectCatalog, ProjectPreview, Card, CursorFX, FloatingElements, RouteCurtain, TextAnimations, TiltCard3D), ~7 KB de CSS morto (faixas, cursor, cortina, lista antiga), `ScaleIn`/`Band`/`useWide` e textos sem uso. Mantidos de propósito: `Testimonials.tsx` (ver [[Pendentes]]) e `projects.archive.ts` (arquivo histórico).

**Publicado:** merge do PR #1 para o `main` a 2026-12-03 (pedido "publica" do Mateus); em produção em portofolio-mateus.vercel.app ~40 s depois, todas as rotas a responder. Falta medir no PageSpeed em produção.

## 2026-11-14 — Emails a visitantes falhavam (Resend sem domínio) + plano B

**Incidente:** em 13/11 (22:08 e 22:10) uma potencial cliente pediu o relatório do Avaliador por email e recebeu erro duas vezes. Logs da Vercel: `[audit-report] Resend respondeu 403`.

**Causa:** o remetente é `@resend.dev` (sem domínio verificado). Nesse modo o Resend só entrega ao email do dono da conta, por isso **qualquer email para um visitante falha**: relatório do Avaliador por email e email de boas-vindas da newsletter. O formulário de contacto funcionava (o email vai para o Mateus). Os testes de 08/11 não apanharam isto porque usaram o email do próprio Mateus.

**Corrigido (nenhum visitante volta a ver erro, nenhum contacto se perde):**
- Relatório por email (`report-email.ts`, `report/route.ts`, `ReportActions.tsx`): se o envio ao visitante falhar, o pedido + PDF seguem para o Mateus (com "Responder" já dirigido ao visitante) e a interface descarrega logo o PDF e diz que a resposta segue em 24 h.
- Newsletter (`newsletter/route.ts`, `NewsletterSignup.tsx`, `NewsletterThankYou.tsx`): se o email de boas-vindas falhar, o Mateus recebe o aviso do subscritor e a página de agradecimento diz para descarregar o checklist ali. Corrigido também o `<strong>` que aparecia como texto nessa página.
- Formulário de contacto por baixo do relatório (`AvaliadorView.tsx`): uma mensagem curta ("Olá") ou um telefone incompleto faziam falhar a validação com erro genérico; agora a mensagem leva sempre o contexto do relatório, o WhatsApp só é pedido com número válido e os erros de validação aparecem com o texto do campo.
- Limite de pedidos: o Avaliador e o contacto partilhavam o mesmo contador por IP (`audit:` / `contact:` agora).
- Testes: `report-email.test.ts` simula o 403 do Resend. Testado com a chave real (visitante `@example.com` recusado → reencaminhado) e no browser. Total: 74 testes.

**Pendente (decisão do Mateus):** para os emails chegarem mesmo aos visitantes é preciso um remetente verificado — domínio próprio verificado no Resend ou envio pelo Gmail.

## 2026-11-10 — Avaliador: precisão verificada em sites reais

Testado contra 12 sites reais, a API e a página num browser. Detalhe das regras em [[avaliador-metodologia]] (secção "Precisão").

- **Já não dá nota a páginas que não são o site:** bloqueios anti-bots (Worten e CM Lisboa davam 71 à página "Just a moment..." da Cloudflare), páginas 404/500 e domínios inexistentes passam a dar uma mensagem clara (`safe-fetch.ts`: `isBotChallenge`, `http-error`, `dns-failed`).
- **Falsos positivos corrigidos** (`checks/*.ts`): JSON-LD fora do `<head>` (o próprio portefólio era penalizado), campos escondidos sem rótulo (Apple, Continente), telefone com link de WhatsApp, formulário exigido na home, horário/mapa pedidos a sites que não são negócios locais, aviso de cookies pedido a sites sem rastreamento, CTA de lojas/jornais não reconhecido, imagens `fill` do next/image.
- **Sites só com JavaScript** (ex.: cp.pt): nova falha `seo.jsOnly` em vez de "falta h1 / falta privacidade" inventados.
- **Desempenho = nota Lighthouse** (Público 37 aparecia como 75). PageSpeed arranca em paralelo e tem até 95 s (sites pesados como IKEA e Vercel falhavam aos 45 s); `maxDuration` 120 s. Oportunidades só com poupança real.
- Ponto forte "contacto direto" já não aparece em sites sem contacto; "bom desempenho" exige 90+.
- HTML até 5 MB (Continente tem 3,6 MB); charset correto em sites antigos; cache 1 h e verificada antes dos limites.
- **Erros traduzidos:** visitantes em inglês viam a mensagem em português (`ERROR_KEYS` em `AvaliadorView.tsx`; o erro guarda a chave, não o texto). A dica "endereços internos bloqueados" só aparece nos erros a que se aplica.
- **Home do portefólio:** título (67 → 57 caracteres) e descrição (162 → 143) dentro dos limites que o próprio Avaliador verifica (`src/app/page.tsx`).
- 15 testes novos em `src/lib/audit/accuracy.test.ts` (inclui verificação de que todas as falhas têm texto PT e EN). Total: 69.
- **Segunda verificação (mesmo dia):** a deteção de "site só com JavaScript" apanhava páginas curtas mas reais com um script; passou a exigir um sinal de aplicação (ponto de montagem vazio como `#root`/`#app`, aviso `<noscript>` de JavaScript, ou zero texto) — cp.pt continua detetado, portefólio/Vercel/Público/example.com não. O PageSpeed já não é chamado para endereços que vão ser recusados (localhost, IPs privados). Novo `report-pdf.test.ts` (relatório completo → assinatura → PDF PT/EN, sem rede). Testados no browser também o modo de comparação e o erro em EN. Total: 71 testes.

## 2026-11-08 — Privacidade: subcontratantes (RGPD)

- Nova secção "3. Subcontratantes" na política (PT/EN, `strings/*.ts` → `privacy.processors`, `PrivacidadeView.tsx`): Vercel (alojamento, registos técnicos, estatísticas anónimas sem cookies), Resend (emails do contacto, Avaliador, PDF e newsletter), Cal.com (marcação de chamadas) e Google PageSpeed Insights (só o endereço analisado). Parágrafo sobre transferências para fora da UE (cláusulas contratuais-tipo / Quadro de Privacidade de Dados UE-EUA).
- A frase "nunca cedidos a terceiros" passa a dizer que os dados só são partilhados com estes subcontratantes, na medida do necessário. Secções seguintes renumeradas (4–7).

## 2026-11-08 — Pronto para publicar: partilha, formulários, medições

- **Imagem de partilha** (`public/og-cover.jpg`, 1200×630) refeita no design atual: fundo topográfico, nome gigante com faixa chartreuse, fotografia e o URL real (`portofolio-mateus.vercel.app`). A antiga era castanha e dizia "mateusmendes.pt".
- **Privacidade:** data fixa (`PRIVACY_LAST_UPDATED = 2026-11-08` em `PrivacidadeView.tsx`) e secção 6 atualizada com o que fica no localStorage (preferências, rascunho do contacto, último relatório do Avaliador).
- **Formulários testados em produção** (15/15 OK): contacto normal e do Avaliador, validações (sem consentimento, email inválido), honeypot, bloqueio de outra origem, newsletter + PDF do checklist, cancelamento com token falso, horários e marcação real no Cal.com (28/11 13:15, para cancelar), análise do Avaliador, PDF por download e por email, recusa de relatório adulterado. Script: `scratchpad/audit-scripts/forms.mjs` (fora do repo).
- **Encontrado no Cal.com (não é código):** disponibilidade das 02:00 às 19:45 (hora de Lisboa) em dias úteis; provável fuso/horário errado na conta.
- **Medições refeitas** (`scripts/measure-sites.ts`): o próprio site passou a ser medido (antes falhava por apontar para `mateusmendes.pt`): Avaliador 91, Lighthouse mobile 89 / 100 / 100 / 100, LCP 3,3 s, CLS 0. "Este site, medido" aparece na home.
- **404:** corrigido erro de hidratação (React #418) — o endereço pedido passa a ser lido no cliente.
- **Google Search Console:** suporte para `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (meta tag de verificação).

## 2026-11-07 — Página de projetos afinada

- Filtros com contagem por categoria ("Institucional 5") e `aria-pressed` (`ProjectCatalog.tsx`).
- Cada projeto mostra os números medidos logo na lista (Avaliador em destaque, depois Desempenho, Acessibilidade, SEO), lidos de `site-metrics.ts`.
- Removida a secção "critérios" de `ProjetosView.tsx`, que repetia o Sobre e os Serviços (página mais curta).

## 2026-11-07 — Fotografia, domínio da Vercel e página 404

- **Fotografia:** original em `docs/fotos/foto-mateus-original.jpeg`; versões otimizadas em `public/sobre/` (`mateus-retrato.webp` 4:5, 54 KB; `mateus-avatar.webp` quadrado, 15 KB). Aparece no topo do Sobre (moldura inclinada + autocolante "Olá, sou o Mateus 👋", novo `PageIntro.media`), no cartão "Sem agência" da home (avatar que liga ao Sobre), no rodapé e no JSON-LD `Person.image`.
- **Domínio:** sem domínio próprio por agora; `SITE_CONFIG.url`, `.env.local` e `.env.local.example` passam a `https://portofolio-mateus.vercel.app`.
- **404 nova:** "404" gigante com a lente raio-X da home (o `HeroName` passou a aceitar `rows`, `label`, `bandRow`, `specs`, `as` e `compact`), endereço pedido nas medidas da lente, atalhos para Projetos/Serviços/Avaliador/Contacto e botão que abre a pesquisa (Ctrl K). Título "Página não encontrada | Mateus Mendes" reposto com um `MutationObserver` (a Next repunha o título por omissão).
- Newsletter: campos de email em pílula com hairline de tinta.
- Preços: decidido não publicar (ver conversa).

## 2026-11-07 — Auditoria completa: correções e melhorias

**Erros corrigidos**
- Âncoras entre páginas (`/servicos#x`) caíam no topo: removido `SmoothScroll.tsx` (forçava `scrollTo(0,0)`); `scroll-padding-top` global para a navbar.
- Variantes `dark:` seguiam o sistema e não o botão de tema: `@custom-variant dark` em `globals.css` (blocos `.light` ficam claros).
- Botões selecionados com texto branco sobre chartreuse no tema escuro (formulário de contacto, explorador de tecnologias).
- Menu móvel mostrava "Avaliador" em PT com o site em EN (usa `NAV_LABEL_KEYS`).
- Exemplo do Avaliador e fallbacks dos emails/user-agent apontavam para `mateusmendes.pt` fixo: usam `SITE_URL`.
- Banner de cookies removido: falava de GA/Meta Pixel/Ads que não existem e não fazia nada. Nota "Sem cookies de rastreamento" no rodapé (o Avaliador continua a encontrar a menção a cookies).
- "Iniciar Assistente" leva a `/sobre#assistente`.
- Marcador chartreuse tapava a linha anterior em títulos de duas linhas (`.home-hl` com z-index -1 num contexto isolado).
- Mancha chartreuse removida das imagens `public/hero/topo-*.webp`.
- Rodapé, botão "voltar ao topo" e botão do WhatsApp no estilo novo; rodapé sem CTA repetido e colado ao "Vamos falar?".
- `.container-page` a toda a largura: margens iguais às do cabeçalho das páginas.
- Cartão "Sem agência", pilares do Sobre (linhas com altura mínima), lente raio-X no escuro (cinzenta, visível sobre a faixa), nome na navbar entre 768–1100 px (só ícone).
- Widgets do Sobre (quiz, stack, terminal) com a escala tipográfica nova.
- Pontos do formulário com `aria-label`; páginas da newsletter sem `<main>` duplicado e com título/noindex; ano do rodapé sem risco de hidratação; emails da newsletter com a paleta nova; capa do catálogo sem `priority` (pré-carregada à toa no telemóvel).
- Título do `CtaPanel` com classe partida (`m-0max-w-[16ch]`).
- Não resolvido: título da página 404 (o Next repõe o título por omissão; é noindex).

**Melhorias**
- Números do Sobre calculados das medições reais (`InteractiveStats.tsx`), com contador animado (`CountUp.tsx`, também em `MeasuredMetrics`).
- Página própria por serviço: `/servicos/[slug]` (`ServiceDetailView.tsx`, `ServiceArticle.tsx`), no sitemap; na listagem os entregáveis ficam num acordeão (página mais curta). Cartões da home e rodapé apontam para elas.
- Cursor com anel e botões magnéticos (`CursorFX.tsx`, só desktop com rato); cortina chartreuse entre páginas (`RouteCurtain.tsx`) e entrada da página (`app/template.tsx`).
- Avaliador: guarda o último relatório no browser ("Ver de novo") e "Copiar link" (`?url=…&analisar=1` corre a análise ao abrir).
- Formulário de contacto guarda rascunho no browser, com aviso e "Começar de novo".
- Por fazer (precisa do Mateus): fotografia, preços indicativos, ligar o domínio `mateusmendes.pt` (e atualizar `NEXT_PUBLIC_SITE_URL`).

## 2026-11-06 — Nome do topo: lente "raio-X" (substitui o nome cinético)

- `KineticName.tsx` removido; novo `src/components/home/HeroName.tsx`. O nome fica sólido (Bricolage Grotesque 800, sem eixos animados) e por cima passa uma lente circular que mostra o "esqueleto" das letras: contornos chartreuse, grelha técnica, linhas-guia (altura das maiúsculas e base), caixas dos glifos e as medidas tipográficas reais. Ideia: design por fora, rigor técnico por dentro.
- Entrada: as letras sobem por baixo de uma linha de corte, em cascata; a faixa chartreuse de "MENDES" entra a seguir. Depois de ~1,7 s a lente aparece e passeia sozinha (também em telemóvel); com rato segue o cursor com atraso suave, desaparece ao sair e volta a passear 2,6 s depois.
- Desempenho: só se animam o `clip-path` da lente e o `transform` do anel; o loop pára quando o topo sai do ecrã ou o separador fica escondido. Respeita `prefers-reduced-motion` (sem passeio nem entrada).
- Tema escuro: lente chartreuse com contornos escuros.

## 2026-11-06 — Nome cinético mais suave

- A onda do "MATEUS MENDES" estava travada: animar os eixos da fonte mudava a largura das letras e obrigava a recalcular a linha inteira a cada fotograma (e a letra debaixo do rato fugia do cursor).
- Cada letra é agora uma célula de tamanho fixo (`KineticName.tsx`): uma cópia invisível no peso/largura máximos reserva o espaço e o glifo visível muda por cima, com `contain: layout style`. Onda um pouco mais lenta (4,8 s) e com easing simétrico.

## 2026-11-06 — Navbar no tema novo e correção de animações

**Navbar** (`Header.tsx`, `MobileNav.tsx`, `Logo.tsx`, `ThemeToggle.tsx`, `LanguageToggle.tsx`, `CommandPalette.tsx`)
- Hairline de tinta 1.5px; links numa cápsula (hover chartreuse, página ativa invertida); CTA chartreuse com seta que roda; botões redondos para pesquisa, tema e menu; seletor PT/EN em pílula chartreuse.
- Marca: nome em Space Grotesk e "Web Developer" em mono com o ponto "disponível".
- Menu móvel: itens gigantes que entram em cascata, hover chartreuse, botão de fechar chartreuse que roda.
- Paleta de comandos com cantos de 28px e item ativo chartreuse.

**Animações corrigidas**
- Nome cinético: as letras saltavam ao entrar/sair com o rato (a onda era cortada). A onda corre sempre e o hover mistura-se com ela por `@property --kn-mix` com transição.
- Botões: o `hover:scale` não tinha transição (Tailwind v4 usa a propriedade `scale`, que faltava na lista).
- Cartões "Provas verificáveis": o hover CSS lutava com o transform da animação de entrada; o hover passou para um elemento interior.
- FAQ (`<details>`): a resposta entra com deslize curto.
- `PageIntro`: entrada escalonada (classe `rise`), como na home.

## 2026-11-06 — Nova homepage "Nome cinético" e tema aplicado a todo o site

Só design: textos, rotas, formulários, Avaliador, SEO e dados ficam iguais.

**Home** (vinda da pasta `nova-homepage-mateus`, já apagada)
- `src/components/views/HomeView.tsx` substituído; novos `src/components/home/KineticName.tsx` (nome gigante, Bricolage Grotesque com eixos de peso/largura) e `src/components/home/home.css`; fundos `public/hero/topo-light.webp` e `topo-dark.webp`.
- Conteúdo da home antiga que a versão nova deixava cair foi recuperado com o visual novo: link "Marcar chamada" (com Cal), "Comparar com um concorrente", nota do Avaliador, aviso de projetos-conceito, secção "Provas verificáveis" (+ métricas medidas quando existirem), teaser do quiz e a origem `home` no link do WhatsApp.

**Tema partilhado**
- `home.css` passa a ser importado no `layout.tsx` (classes `home-hl`, `home-dot`, `home-contact*` e novas `theme-intro-bg`, `theme-card`, `theme-row`, `theme-faq`).
- Componentes redesenhados: `PageIntro` (barra de estado + fundo topográfico + título gigante), `SectionHeading` (título grande, índice chartreuse), `Button` (pílulas com hairline 1.5px), `CtaPanel` (bloco final escuro / chartreuse no tema escuro; `eyebrow` opcional). Novo `FaqAccordion` (`<details>` nativo, respostas sempre no HTML).
- Páginas atualizadas: Projetos (+ `ProjectCatalog`), detalhe de projeto, Serviços (o scroll horizontal do processo passou a lista como na home), Sobre, Contacto, Avaliador, Privacidade, 404, e os componentes interativos/formulários (cantos arredondados, paleta antiga castanha do terminal trocada pelos tokens `--code-*`).
- Verificado: `tsc`, `eslint` e 54 testes a passar; todas as rotas respondem 200 (404 na rota inexistente).
- Por fazer: revisão visual no browser (claro/escuro e mobile). `FloatingElements`, `TextReveal3D` e `TiltCard3D` deixaram de ser usados nestas páginas (ficheiros mantidos).

## 2026-10-27 — Publicação na Vercel e correção do PDF em produção

- Projeto `portofolio-mateus` na Vercel, ligado ao GitHub (produção = ramo `main`). URL: https://portofolio-mateus.vercel.app. Região das funções: `cdg1` (`vercel.json`). Variáveis configuradas em production + preview (as chaves como segredos). `NEXT_PUBLIC_SITE_URL` = URL da Vercel até haver domínio próprio (é inlined na build: mudar e **fazer redeploy** quando ligar `mateusmendes.pt`).
- **Bug só visível em produção:** o PDF dava 410 porque a cache da análise é em memória e na Vercel cada instância tem a sua. Agora `/api/audit` assina o resultado (HMAC, `src/lib/audit/signature.ts`) e `/api/audit/report` gera o PDF a partir do resultado assinado enviado pelo browser. Testes novos (54 no total).
- Continuam em memória por instância (aceitável para já): cache da análise, limites de pedidos (contacto, marcação, newsletter, avaliador). Se houver abuso, passar para Upstash/Redis.
- `.vercelignore` exclui o vault e o graphify do deploy.

## 2026-10-27 — Verificação de produção: build e CLS das páginas Avaliador/Contacto

- `npm run build` passa (31 páginas), testado numa cópia sem `.env.local`.
- **Bug encontrado na build:** `/avaliador` e `/contacto` saíam **sem conteúdo no HTML** (CSR bailout por `useSearchParams` + Suspense) e tinham CLS 0,80 (o rodapé saltava). Corrigido lendo `searchParams` no servidor (`src/app/avaliador/page.tsx`, `src/app/contacto/page.tsx`); as views recebem `initialUrl/initialCompare/initialUrlB` e `initialTab` por props. Passam a ser páginas dinâmicas (`ƒ`).
- Lighthouse local (mobile, build de produção): home 83, avaliador 65 → **89**, contacto 65 → **88**; CLS 0; acessibilidade, boas práticas e SEO a 100.
- Ainda com `useSearchParams`: `/newsletter/obrigado` e `/newsletter/cancelar` (páginas sem SEO, aceitável).

## 2026-10-27 — Cancelamento da newsletter e otimização de 3 projetos

**Newsletter**
- Ligação de cancelamento **assinada** (HMAC, `src/lib/newsletter-token.ts`) no email de boas-vindas, página `/newsletter/cancelar` (noindex, só age ao clicar) e `POST /api/newsletter/unsubscribe`. O pedido tenta marcar o contacto como cancelado na audiência do Resend e **avisa o dono por email** (funciona com chaves só de envio).
- Cabeçalhos `List-Unsubscribe` / `List-Unsubscribe-Post` (cancelamento com um clique no Gmail/Apple Mail).
- A rota `/api/newsletter` passou a validar `Origin` e a limitar pedidos (10/hora por IP).
- Testes: `src/lib/newsletter-token.test.ts` (51 testes no total).
- Nota: o site **não guarda lista de subscritores** (só se `RESEND_AUDIENCE_ID` estiver definido e a chave o permitir); para campanhas futuras usar Resend Broadcasts.

**Projetos lentos** (repos separados, ramo `perf/carregamento` em cada um, por fazer merge)
- Forja: fontes saíram do `@import` do CSS e a imagem principal ficou responsiva (410 KB → 35 KB). Local: 67 → 92.
- Dentilusa: fundo da hero self-hosted em WebP (800/1400 px) + fontes sem bloquear. Local: 84 → 98.
- Torra Lusa: reserva do espaço do cabeçalho injetado por JS (CLS ~0,17 → ~0,05) + fontes sem bloquear.
- Depois do merge e deploy: `npx tsx --env-file=.env.local scripts/measure-sites.ts forja dentilusa torra-lusa` para atualizar `site-metrics.ts`.

## 2026-10-27 — README e screenshots novos

- `README.md` reescrito: descreve o Avaliador (PDF, comparação, simulador), a marcação de chamadas (Cal.com), a newsletter, as medições reais dos projetos, variáveis de ambiente, endpoints e estrutura atuais. Removidos o badge e a tabela de Lighthouse antigos (não eram verificáveis).
- Prints novos em `docs/` (home, avaliador com relatório, contacto com calendário, projetos, sobre, serviços, telemóvel), tirados com Playwright + Edge ao site local. Apagados os `*-detalhe.jpg` antigos.
- Corrigido "Outubro De 2026" → "Outubro de 2026" na grelha da marcação.

## 2026-10-27 — Marcação rápida (hora numa caixa de combinação)

- O separador "Marcar chamada" passou a ter **marcação rápida** por omissão: escolher o dia numa **grelha mensal compacta** (`MonthGrid.tsx`; só os dias com horários livres são selecionáveis), escrever ou escolher a hora (`TimeCombobox.tsx`, ARIA combobox: "14", "1430" ou "14:30"), nome + email. Botão "Primeiro horário livre". O calendário completo do Cal.com continua disponível ("Usar o calendário completo").
- Servidor: `GET /api/booking/slots` (horários via API pública do Cal.com) e `POST /api/booking` (cria a marcação; origem, honeypot, limite de 5/hora e sem PII nos logs). Helpers em `src/lib/cal-booking.ts`; componentes `CallBooking.tsx`, `QuickBooking.tsx`.
- Causa da lista longa: a disponibilidade no Cal.com está muito larga (72 horários/dia, 02:00–19:45, e sábados). Corrigir **no Cal.com** (Disponibilidade) – ver [[Pendentes]].
- Por testar com uma marcação real: o `POST /api/booking` ao Cal.com (só validado com pedidos inválidos).

## 2026-10-27 — Contacto: calendário Cal.com integrado

- `/contacto` ganhou dois separadores: **Enviar mensagem** (formulário) e **Marcar chamada** (calendário do Cal.com embebido, com as cores do site em claro e escuro). Deep link: `/contacto?aba=chamada`.
- Componente `src/components/contact/CallScheduler.tsx` (pacote `@calcom/embed-react`); só carrega o Cal.com quando o separador é aberto e mostra a nota de serviço externo + ligação para abrir no Cal.com.
- Botão "Marcar chamada de 15 min" no topo do contacto, no cartão de contactos e na home (agora leva ao separador em vez de abrir o Cal.com noutro site).
- Só aparece com `NEXT_PUBLIC_CAL_URL` (15 min) e, opcionalmente, `NEXT_PUBLIC_CAL_URL_30` (30 min; mostra seletor 15/30 min). Ver `.env.local.example`. Sem variáveis, `/contacto` fica como estava.

## 2026-10-27 — Newsletter e checklist em PDF

- `scripts/generate-lead-magnet.ts` reescrito: identidade atual (preto + verde-limão), PT-PT com acentos, 12 pontos alinhados com as verificações do Avaliador. Removidas estatísticas sem fonte ("53%", "até 40%", "-7% por 100 ms"). Regenerar com `npx tsx scripts/generate-lead-magnet.ts` → `public/lead-magnet/checklist-conversao.pdf`.
- `src/app/api/newsletter/route.ts`: remetente passa a ser o `RESEND_FROM` (o domínio por defeito não estava verificado), mensagem clara quando o Resend está em modo de teste e **PDF anexado ao email** (o link dependia de o site estar online).
- Pendente: cancelamento de subscrição funcional (o link é `#`) e proteção anti-spam na rota. Ver [[Pendentes]].

## 2026-10-27 — Email de contacto

- Email do site e do formulário passou a `mateusmm.dev@gmail.com` (`src/lib/constants.ts`, `README.md` e `CONTACT_EMAIL` no `.env.local`).

## 2026-10-27 — Avaliador: correções, PDF, comparação, medições reais e simulador

**Removido**
- Blog: páginas `/blog`, componentes, conteúdo, item do menu e entradas do sitemap.

**Avaliador — correções** (ver [[docs/avaliador-metodologia]])
- Nota geral deixa de ser inflacionada quando o PageSpeed não responde (categoria "Indisponível" sai da média).
- Corrigidos falsos positivos: mixed content, `alt=""`, telefone/email lidos do HTML bruto, pontos fortes errados.
- Timeout do PageSpeed 20 s → 45 s; logs `[pagespeed]` com o motivo real da falha.
- Barra de progresso por fases em `AvaliadorView.tsx`.

**Novas funcionalidades**
1. Home: secção do Avaliador logo a seguir ao topo, com as 7 categorias e pesos reais (`HomeView.tsx`).
2. Relatório em PDF: `POST /api/audit/report` (`src/app/api/audit/report/route.ts`), gerado com `pdf-lib` em `src/lib/audit/pdf.ts` a partir da cache (`src/lib/audit/cache.ts`, via `globalThis`). Descarregar ou enviar por email (Resend, com consentimento; avisa também o dono como lead). UI em `src/components/audit/ReportActions.tsx`.
3. Comparação lado a lado com um concorrente: `?modo=comparar` ou caixa no formulário (`CompareResults.tsx`, `streamAudit.ts`). Gasta 2 das 5 análises/hora.
4. Números reais nos projetos: `scripts/measure-sites.ts` mede cada site publicado (Avaliador + PageSpeed) e grava `src/content/site-metrics.ts`; mostrado por `MeasuredMetrics.tsx` em cada projeto.
7. "Provas verificáveis" na home (código aberto, números medidos, ferramenta para testar) em vez de testemunhos — ainda não há clientes. Ver [[Pendentes]].
8. "Este site, medido": aparece na home quando existir a medição `site` (só depois de o site estar online).
9. Simulador "quanto vale converter melhor" (`LossCalculator.tsx`) no fim de `/avaliador`: só aritmética com valores do visitante.

**Como atualizar as medições:** `npx tsx --env-file=.env.local scripts/measure-sites.ts` (todos) ou `... torra-lusa` (um). Requer `PAGESPEED_API_KEY`.

## 2026-10-26 — Redesign do hero da home

Ficheiro: `src/components/views/HomeView.tsx` (secção 01).

- Hero passou a **full-bleed**, com altura de um ecrã (`100svh` menos o header) e a foto `public/hero-bg.png` a toda a largura, com gradientes para garantir leitura do texto.
- A secção usa a classe `dark` para ter sempre texto claro sobre a foto, independentemente do tema do site.
- Promessa (título, subtítulo, CTAs) à esquerda; título com a segunda linha em chartreuse (`text-highlight`).
- Cartão de vidro (`backdrop-blur`) à direita com o projeto publicado em rotação (mantém pausa em hover/foco e o aviso legal).
- Estatísticas (publicados, localização, resposta) numa faixa no fundo do hero.
- Para trocar a foto: substituir `public/hero-bg.png` (ideal: 2400×1400 ou maior, com zona mais escura à esquerda).

Relacionado: [[docs/avaliador-metodologia]]

## 2026-10-26 — Fundo do hero: hero-bg.png

- O hero passou a usar `public/hero-bg.png` (grelha técnica escura com wireframe de browser à direita) em vez do `hero-bg.jpg` antigo.
- Gradientes reduzidos para não apagar a imagem; o cartão do projeto fica sobre o wireframe.

## 2026-10-26 — Hero simplificado

- Título bem mais pequeno (`text-h2`), sem animação 3D e sem linha a verde-limão.
- Removidos do hero: cartão do projeto em rotação, faixa de estatísticas e o selo com caixa. Os projetos continuam na secção "Projetos selecionados".
- Ficou: etiqueta de disponibilidade, título, subtítulo, dois botões, tudo alinhado à esquerda sobre `hero-bg.png`.

## 2026-10-26 — Redesign completo do hero (v3)

- Abandonado o hero escuro com `hero-bg.png`; o hero agora segue o tema claro/escuro do site.
- Fundo: grelha técnica desenhada em CSS (`.hero-grid` em `globals.css`) com máscara radial, mais um brilho verde-limão desfocado no canto.
- Esquerda: etiqueta, título (máx. ~68px), subtítulo, dois botões.
- Direita: janela de browser com a capa do primeiro projeto em destaque, sobre um bloco verde-limão deslocado (sombra dura). Aviso legal mantido por baixo.
- `public/hero-bg.png` deixou de ser usado.

## 2026-10-26 — Redesign v4: intro compacta, projetos primeiro

Pesquisa a portefólios de programadores: o padrão é uma apresentação curta (nome/papel numa linha) e os projetos logo no primeiro ecrã, em vez de um título gigante.

- Hero: etiqueta de disponibilidade, título pequeno (`text-h3`), subtítulo, dois botões, linha de meta (localização, resposta).
- Logo abaixo, no mesmo bloco: os 3 projetos em destaque (capa + nome + categoria). A antiga secção "04 — Projetos selecionados" foi removida da home por duplicar; secções seguintes renumeradas.
- Removido o CSS `.hero-grid` e o uso de `hero-bg.png`.

## 2026-10-26 — Redesign v5: tema violeta (referência Pinterest)

Referência: `public/referencia.png` (portefólio escuro azul-marinho com brilhos violeta, vidro e links com ↗).

- `globals.css`: bloco `:root:has(.violet-home)` com a paleta violeta (bg `#05040f`, acento `#7c4dff`, ink `#f4f2ff`). Aplica-se a header e rodapé só enquanto a home está montada; as outras páginas mantêm a paleta Sinal/Oficina.
- Home: dois brilhos violeta desfocados nos cantos do hero, título com gradiente violeta, ponto de disponibilidade com glow, cartões de projeto em vidro (`rounded-2xl`, `backdrop-blur`) com seta ↗.

## 2026-10-26 — Reposta a paleta original

- Removido o tema violeta (`:root:has(.violet-home)` e os brilhos, gradiente e cartões de vidro da home). O site volta à paleta Sinal/Oficina (papel, tinta, verde-limão).
- Mantém-se o layout v4: intro compacta e projetos logo no primeiro ecrã.

## 2026-10-26 — Animações na home (CSS puro, só transform/opacity)

- `globals.css`: keyframes `rise` (fade + subida), `rise-y` (só subida, sem opacity para não atrasar o LCP das capas) e `marquee`; classes `.rise`, `.rise-y`, `.marquee` (com `prefers-reduced-motion` a desligar o loop).
- Hero: entrada escalonada (etiqueta → título → subtítulo → botões → meta → cabeçalho dos projetos → cartões com 110ms entre eles); ponto de disponibilidade com `animate-ping`; cartões sobem 4px no hover.
- Nova faixa em loop com as tecnologias dos serviços (`keywords` em `HomeView.tsx`), pausa em hover.
- Nenhuma biblioteca nova; as secções abaixo continuam com o `ScrollReveal` existente.

## 2026-10-27 — Novas funcionalidades

- **Avaliador no hero:** campo "Avalie o seu site grátis" na home; envia para `/avaliador?url=...`, que lê o parâmetro com `useSearchParams` (página envolvida em `Suspense`) e pré-preenche o campo. Strings em `home.hero.audit` (PT/EN).
- **Processo em 4 passos** e **FAQ** na home, reutilizando `t.services.process` e `t.services.faq`. Linha do processo desenha-se ao entrar no ecrã (framer-motion `whileInView`); FAQ com `<details>` nativo.
- **Blog:** `/blog` e `/blog/[slug]` (`src/content/blog.ts`, `BlogView`, `BlogPostView`), 3 artigos PT/EN sem estatísticas inventadas; item "Blog" no menu; entradas no sitemap; JSON-LD `BlogPosting`.
- **Não implementado de propósito:** testemunhos (os textos existentes em `home.testimonials` parecem inventados e os projetos são marcas fictícias), números antes/depois nos estudos de caso (não há dados reais) e botão de marcar chamada (falta o link de agenda).

Secções da home renumeradas: 05 quiz, 06 processo, 07 FAQ.

## 2026-10-27 — Cal.com

- Ligação direta à página de agendamento (sem script de embed, sem peso extra). `CAL_URL` em `src/lib/constants.ts`, lida de `NEXT_PUBLIC_CAL_URL` (só aceita `https://`); sem valor, nada aparece.
- Home: ligação "Marcar chamada de 15 min ↗" por baixo dos botões do hero. Contacto: novo cartão "Marcar chamada" entre os métodos de contacto.
- Para ativar: pôr `NEXT_PUBLIC_CAL_URL=...` em `.env.local` (e na Vercel) e reiniciar o servidor.

## 2026-10-27 — Formulário de contacto sem emails

- Causa: não existia `.env.local`, logo `RESEND_API_KEY` estava vazia. Em desenvolvimento a rota `/api/contact` valida e devolve "sucesso" sem enviar (`sem-chave`); em produção devolve erro 500.
- Criado `.env.local` (ignorado pelo git) com `CONTACT_EMAIL=mateuslm799@gmail.com`; falta colar a `RESEND_API_KEY`.
- Com `onboarding@resend.dev` o Resend só entrega ao email da conta; para outros destinatários é preciso verificar um domínio e mudar `RESEND_FROM`.
- Produção (Vercel): definir as mesmas variáveis em Settings → Environment Variables e fazer redeploy.

## 2026-10-27 — Novos logótipos

- Novo componente `src/components/ui/Logo.tsx`: mostra a versão clara ou escura conforme a classe `.dark` (CSS `.logo-light` / `.logo-dark` em `globals.css`); a versão escondida é lazy e não é descarregada.
- Header: ícone (`logo-pro-icone-*`) abaixo de 640px, logótipo horizontal (`logo-pro-horizontal-*`, h-12) a partir daí. Rodapé e menu móvel: horizontal. O nome e o "Desenvolvimento Web" em texto saíram porque o logótipo já os inclui.
- Ícones gerados com sharp a partir do ícone escuro: `public/icon-192.png`, `public/icon-512.png` (PWA), `src/app/apple-icon.png` (180px) e `src/app/favicon.ico` (48px, PNG embebido).
- JSON-LD do `layout.tsx` passou a apontar para `logo-pro-icone-claro.png`. Apagados `public/logo.jpg` e `public/logo.png`.

## 2026-10-27 — Marca em texto + ícone

- Os logótipos horizontais (PNG) deixaram de ser usados no site. Novo `BrandLockup` em `src/components/ui/Logo.tsx`: ícone MM (claro/escuro por tema), divisor vertical e "MATEUS MENDES" com "WEB DEVELOPER" por baixo, em texto real.
- Usado no header, rodapé e menu móvel. "Web Developer" só aparece a partir de 640px.
