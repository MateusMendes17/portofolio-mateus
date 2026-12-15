# Redesign "super clean" — plano (para aprovação)

Data: 2026-12-09. Ramo: `redesign-clean` (a partir do `main` em produção). Estado: **plano e mock, nada construído**.

Pedido do Mateus: site super simplista, moderno, com animações de scroll incríveis, sem poluição visual, **sem perder funcionalidades**.

## 1. O que é "poluição visual" no site atual (e sai)

- Etiquetas em pílula e eyebrows em monospace em quase todas as secções.
- Grelha de fundo, brilho chartreuse e cartões a flutuar nos topos.
- Colagens de capturas inclinadas, várias sombras grandes, bordas em tudo.
- Chartreuse usado em muitos sítios (marcadores, botões, vistos, barras).
- Cartões de cores diferentes, números em contorno, muitos tamanhos de letra.
- Botões de idioma/tema com contorno na navbar, barra de leitura, linhas a dividir tudo.

## 2. Direção visual

- **Uma cor de marca, quase invisível**: fundo `#fafaf9`, tinta `#0a0a0a`, um cinzento para texto secundário e uma hairline. O chartreuse aparece **só num ponto** (estado "disponível" e foco do teclado). Tema escuro com os mesmos papéis.
- **Uma família de letra**: Inter (já carregada), títulos a 600 com tracking apertado. Menos tamanhos: título, subtítulo, corpo, pequeno.
- **Muito espaço**: largura máxima de 1100 px, secções com 160–200 px de ar, um assunto por ecrã.
- **Sem caixas**: listas em texto simples com hairlines; imagens com cantos suaves e sem moldura de browser.
- **Botões**: um preto (ação principal) e links sublinhados (secundários). Nada mais.

## 3. Movimento (o "incrível" vem daqui, não da decoração)

Tudo em CSS scroll-driven animations (fluido, no compositor), com `prefers-reduced-motion` respeitado e sem pin pesado no telemóvel.

| Momento | O que acontece |
| --- | --- |
| Topo | O título entra por linhas ao carregar; ao fazer scroll, o texto sobe e desvanece, e a imagem por baixo cresce de 86% para 100% e os cantos endireitam |
| Frase | As palavras acendem uma a uma enquanto se lê (centrada) |
| Projetos | **Cartões empilhados**: cada projeto fica fixo e encolhe ligeiramente quando o seguinte sobe por cima (o momento forte) |
| Serviços | Três linhas de texto que entram em cascata |
| Processo | Uma linha horizontal enche com o scroll e cada passo acende |
| Contacto | Título grande que se revela por linha |

## 4. Estrutura da home (8 momentos)

1. Topo: título curto, uma frase, "Pedir orçamento" + "ver projetos", imagem grande de um projeto.
2. Frase que acende.
3. Projetos em cartões empilhados (4) + "Ver os 8 projetos".
4. Serviços: Websites · Lojas online · Apps web (título + uma linha cada).
5. Processo em 4 passos.
6. Avaliador: uma linha com o campo e o botão.
7. Perguntas (4).
8. Contacto: "Vamos falar?", email e botão.

## 5. Funcionalidades que ficam (todas)

| Página / função | Fica | Muda só o visual |
| --- | --- | --- |
| Avaliador (análise, comparar, PDF, email, simulador de perdas, formulário por baixo) | ✓ | topo e cartões em estilo clean |
| Contacto (formulário em passos, marcação Cal.com, WhatsApp, checklist/newsletter) | ✓ | idem |
| Projetos (8, filtros, números medidos) + páginas de caso | ✓ | lista limpa, sem colagem |
| Serviços + página de cada serviço | ✓ | cabeçalho e artigos |
| Como trabalho, Sobre (estatísticas, quiz, metodologia, stack), Privacidade, newsletter, 404 | ✓ | cabeçalhos clean |
| PT/EN, tema claro/escuro, pesquisa rápida Ctrl+K, menu móvel, barra de contacto no telemóvel, voltar ao topo, scroll suave, SEO, sitemap, dados estruturados | ✓ | idioma e tema como texto simples na navbar |

## 6. Técnica

- Next.js 16 + React 19 + Tailwind v4, tokens novos em `globals.css` (mantendo os nomes `bg`, `ink`, `muted`, `line` para não partir componentes).
- Animações de scroll em CSS (`animation-timeline: view()`), com fallback parado em browsers sem suporte; reveals com o que já existe.
- Medir antes e depois (fluidez do scroll e Lighthouse) e confirmar todas as rotas e funcionalidades antes de pedir para publicar.

Mock: `design/redesign-clean/mock.html` (abre com duplo clique, melhor no Chrome ou Edge).

---

## 7. Versão 2 do mock (2026-12-09): todas as páginas e mais interação

Feedback do Mateus: "parece-me bem, falta o mock das outras páginas; mais animações para ficar super interativo".

**Páginas no mock:** Início (`mock.html`), Projetos, Serviços, Como trabalho, Avaliador, Contacto e Sobre, com CSS e JS partilhados (`mock.css`, `mock.js`).

**Interações novas (limpas, sem decoração):**

| Interação | Onde |
| --- | --- |
| Texto que rola no hover (a palavra sobe e entra outra igual) | navbar, botões |
| Sublinhado que se recolhe no hover | links |
| Tema claro/escuro com um círculo que se expande a partir do botão | navbar |
| Cabeçalho que se esconde ao descer e volta ao subir | todas |
| Imagem que segue o rato ao passar nos serviços | Início (desktop) |
| Inclinação 3D suave da imagem do topo com o rato | Início (desktop) |
| Cartões empilhados com "Ver projeto →" no hover | Início |
| Números que contam ao aparecer | Projetos, Sobre |
| Separadores com uma pílula que desliza (mola) e filtro animado | Projetos |
| Imagens que se revelam de baixo para cima | Projetos, Como trabalho, Sobre |
| Acordeão com altura animada e imagem do projeto | Serviços, perguntas |
| Linha temporal horizontal com pin (o scroll vertical anda para o lado) | Como trabalho (desktop) |
| Anel da nota que enche com o scroll e barras do peso | Avaliador |
| Formulário em passos com barra de progresso e escolhas em cartão | Contacto |
| Botão "Copiar" no email com confirmação | Contacto |
| Letras do título final que saltam no hover | fim de cada página |
| Ponto "disponível" a pulsar | Início |

Tudo respeita `prefers-reduced-motion` (sem deslocamentos nem pin). No telemóvel não há pin horizontal, imagem a seguir o rato nem inclinação.

### Mais interação nas secções Processo, Avaliador e Checklist (2026-12-09)

- **Processo (Início):** a linha enche com o scroll e um ponto (com o halo chartreuse) corre por ela; cada passo acende quando o ponto passa. Ao passar o rato (ou tocar) num passo, ele desliza e abre uma frase com o detalhe.
- **Avaliador (Início):** com o campo vazio, vão-se escrevendo exemplos de endereços. Ao carregar em "Avaliar", o botão passa a "A analisar…" e as 7 áreas vão ficando com visto, uma a uma, com a percentagem; no fim abre a página do Avaliador.
- **Checklist (Contacto):** os primeiros 4 pontos do checklist podem ser marcados (caixa com animação e contador "2 de 12" com barra); o cartão levanta-se ligeiramente no hover. O botão do email só mostra a seta quando o email é válido; com email inválido o campo abana; ao enviar, aparece "Enviado" com um visto que se desenha.

### Topo da home, 3.ª versão (2026-12-09)

Feedback: o slogan "Sites que trazem clientes" não agradava e o topo estava simples demais.

- **Slogan novo:** "O site que **o seu restaurante** merece." A parte do meio roda sozinha (a sua clínica, a sua loja, o seu escritório, o seu ginásio, a sua barbearia), sublinhada com o chartreuse.
- **Setores clicáveis** por baixo dos botões, com uma barra de progresso tipo stories; clicar fixa o setor.
- **O projeto acompanha o setor:** a imagem grande troca com um fade (Lumina, DentiLusa, Torra Lusa, Mendes Valadares, FORJA, Barbearia Sete Colinas), com cartões do nome/setor e da nota real no Avaliador (medições de 2026-11-08).
- A imagem já aparece no primeiro ecrã; ao fazer scroll continua a crescer e a inclinar com o rato.
- **Avaliador (página):** topo em duas colunas com um relatório que se vai fazendo ao lado (exemplos identificados como "Exemplo") e que espelha o endereço que se escreve.

### Topo da home, 4.ª versão: "palco" futurista (2026-12-10)

Feedback: ainda sem personalidade; quer simplista, moderno e futurista. Tirados também o "Disponível para novos projetos" e o sublinhado verde-lima.

- Topo num **palco escuro** (o resto do site continua claro), com uma **aurora** chartreuse e azul a derivar devagar e um **grão** fino.
- Linha de identificação em **monospace**: MATEUS MENDES — WEB DEVELOPER — LISBOA.
- **Título com contraste de peso**: "O site que" e "merece." em letra fina, a parte que muda em negrito, com efeito de **descodificar** (letras baralhadas até formarem a palavra).
- Setores com índice em monospace (01 Restaurante, 02 Clínica…).
- Imagem do projeto num **plano 3D inclinado** que se endireita com o scroll, com brilho chartreuse por trás.
- A **navbar fica escura** enquanto está sobre o palco e volta a clara depois.

### Páginas de caso e transição do topo (2026-12-10)

- **Transição do topo:** sem cantos nem aresta; o fundo do palco desvanece num gradiente para a cor da página (claro e escuro), e a sombra da imagem ficou mais suave.
- **"Ver o caso" e os cartões empilhados da home** levam agora a uma página por projeto (`caso-<projeto>.html`, 8 páginas), com o conteúdo que já está no site publicado (`projectDetail.studies`, `projects.ts`, `site-metrics.ts`): resumo, setor e cidade, abrir site e ver código, o site inteiro a deslizar dentro de uma janela enquanto se desce, ficha (formato, estado, stack, papel), números medidos a contar com data, brief, decisões numeradas, construção, acessibilidade e performance, próximo passo, anterior/seguinte com pré-visualização no hover e contacto.

### Telemóvel (2026-12-10)

- **Menu móvel:** botão ☰ que vira ✕, menu em ecrã inteiro que abre num círculo a partir do botão, links grandes numerados em cascata, PT/EN, tema e "Pedir orçamento" no fundo.
- **Barra fixa de contacto** ("Pedir orçamento" + "WhatsApp") que aparece depois do primeiro ecrã e some junto ao contacto final.
- **Ajustes:** sem scroll horizontal em nenhuma página a 390 px (verificado nas 9 páginas, incluindo casos); cartões empilhados mais compactos; separadores dos projetos deslizam na horizontal; o pin horizontal de Como trabalho vira lista vertical; o site dentro da janela da página de caso faz-se scroll com o dedo; textos "ao lado" trocados por "em direto"/"aqui".
- **Corrigido de passagem:** a classe da linha de identificação do topo colidia com a dos cartões e punha o nome dos projetos em monospace (também no computador).
- **Pré-visualização:** `telemovel.html` mostra as páginas reais em duas molduras de telemóvel (tema claro e escuro lado a lado), com botões para mudar de página e de tema.
