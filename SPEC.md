# SPEC: Landing page God of War Ragnarök (projeto de fã)

| Campo    | Valor                                                  |
| -------- | ------------------------------------------------------ |
| Status   | Aprovado, com os padrões da seção 13                   |
| Data     | 2026-12-01                                             |
| Design   | [docs/design/README.md](docs/design/README.md)         |
| Captura  | [docs/design/desktop.png](docs/design/desktop.png)     |

## 1. Objetivo

Peça de portfólio para vagas de front-end sênior. Quem avalia deve conseguir ver, em poucos minutos:

1. Fidelidade ao design no desktop e decisões próprias no restante.
2. Acessibilidade e performance medidas, com números publicados.
3. Um fluxo de desenvolvimento com IA controlado, verificável e versionado.

### Critérios de sucesso

- Site publicado e README com link, métricas e decisões.
- CI verde no branch principal: tipos, lint, testes, acessibilidade, regressão visual e Lighthouse.
- Todos os critérios de aceite da seção 6 atendidos.
- Registro de erros da IA com pelo menos a descrição, como foi detectado e a correção.

## 2. Escopo

**Dentro:** uma página com header, hero, heróis, Reino Nórdico, armas e rodapé; responsivo; pt-BR.

**Fora:** venda ou checkout, backend, CMS, autenticação, analytics, internacionalização e tema claro.

## 3. Stack

Versões publicadas no npm em 2026-12-01.

| Tema              | Escolha                                         | Motivo                                              |
| ----------------- | ----------------------------------------------- | --------------------------------------------------- |
| Framework         | Next.js 16.4, App Router, React 19.3            | Aderência às vagas; imagens e fontes otimizadas     |
| Linguagem         | TypeScript em modo `strict`                     | Ver nota abaixo                                     |
| Estilo            | Tailwind CSS 4.3, tokens em `@theme`            | Tokens como variáveis CSS                           |
| Componentes       | Storybook 10.6                                  | Estados isolados e documentados                     |
| Testes unitários  | Vitest 5.1 e Testing Library                    | Comportamento dos componentes                       |
| Navegador         | Playwright 1.65 e `@axe-core/playwright`        | E2E, acessibilidade e regressão visual              |
| Qualidade         | ESLint, Prettier, Lighthouse CI                 | Verificações automáticas                            |
| Pacotes           | pnpm                                            | Já instalado no ambiente                            |
| CI e deploy       | GitHub Actions e Vercel                         | Preview por pull request                            |

**TypeScript:** o projeto usa a 6.0, porque o `typescript-eslint` ainda não declara suporte à 7 ([ADR 1](docs/adr/0001-stack.md)).

**Next.js ou Astro:** Astro também atenderia bem uma página estática. A escolha e o custo em JavaScript ficam registrados no primeiro ADR.

### Diretrizes de arquitetura

- Página gerada estaticamente.
- Server Components por padrão; `"use client"` só no menu, vídeo, carrossel, galeria e observador de entrada.
- Conteúdo (textos, heróis, armas) em arquivos tipados, separado dos componentes.
- Nenhuma biblioteca de carrossel ou animação sem ADR que justifique.

```text
src/
  app/                 layout, page, metadata
  components/ui/       Button, Dialog, SectionTitle
  components/sections/ header, hero, heroes, realm, weapons, footer
  content/             dados tipados
  styles/              tokens
tests/                 e2e, a11y, visual
docs/                  design, adr, ai-log.md
public/images/
```

## 4. Tokens

### Cores

Confirmados na página Colors (`12:159`) em 2026-12-01. Os estados do botão e dos links são decisões deste projeto.

| Token                | Valor     | Uso                                  |
| -------------------- | --------- | ------------------------------------ |
| `--color-bg`         | `#16161a` | Fundo da página                      |
| `--color-surface`    | `#27272e` | Cards de armas e de heróis           |
| `--color-accent`     | `#5092d2` | Bordas, ornamentos, estado ativo     |
| `--color-action`     | `#5092d2` | Fundo do botão primário              |
| `--color-text`       | `#ffffff` | Texto                                |
| `--color-action-hover`  | `#66a2dc` | Hover do botão primário           |
| `--color-action-active` | `#4a89c7` | Clique do botão primário          |
| `--color-accent-active` | `#4885c0` | Clique em links                   |

**Contraste:** o botão primário usa texto `--color-bg` sobre `--color-action` (5,48:1), como no design. Branco sobre `#5092d2` daria 3,29:1, abaixo dos 4,5:1 exigidos pelo nível AA para texto de 14 px.

### Tipografia

Cinzel 700 e Inter 400, carregadas com `next/font`.

| Estilo  | Desktop | Mobile (proposto) | Altura de linha |
| ------- | ------- | ----------------- | --------------- |
| H1      | 64 px   | 40 px             | 0.9             |
| H2      | 48 px   | 32 px             | normal          |
| H3      | 32 px   | 24 px             | normal          |
| Botão   | 14 px   | 14 px             | normal          |
| Texto M | 18 px   | 16 px             | 1.6             |
| Texto   | 16 px   | 16 px             | 1.6             |

- Escala fluida com `clamp()`, em `rem`.
- O Figma informa altura de linha `100` em H2, H3 e botão. As caixas medem cerca de 1,35 vez o tamanho da fonte, por isso `normal`.
- Com H1 em 0.9, conferir se os acentos não colidem em telas estreitas.

### Layout

- Referência: 1920 px. Conteúdo com no máximo 1520 px; header com margem lateral de 100 px.
- Espaço entre colunas e cards: 16 px.
- Espaço entre seções no desktop: de 176 a 352 px; reduzir proporcionalmente em telas menores.

### Estados e movimento

O design não define estas regras; são decisões deste projeto.

| Estado       | Regra                                                          |
| ------------ | -------------------------------------------------------------- |
| Hover        | Resposta marcante, com o mesmo efeito no foco por teclado      |
| Clique       | Tom um pouco mais escuro que o do hover                        |
| Foco         | Contorno de 2 px em `--color-text`, afastado 2 px, bem visível |
| Desabilitado | Opacidade reduzida, sem hover                                  |

- Animações cinematográficas em CSS, sem biblioteca ([ADR 2](docs/adr/0002-motion.md)): hover de 400 ms, entradas de 900 ms, sequência de 120 ms.
- Entrada: o hero anima ao carregar; as demais seções, na primeira vez que aparecem na rolagem.
- Hover: herói cresce e brilha, arma ganha escala e luz, miniatura dá zoom, botão tem faixa de luz, links ganham sublinhado. Efeitos de hover só em telas com hover.
- Só `transform`, `opacity` e `clip-path` em entradas; nada que mude o layout. O título, o fundo e a arte do hero nunca começam invisíveis.
- Sem JavaScript ou com `prefers-reduced-motion`, o conteúdo aparece parado e visível, sem transições.
- Movimento contínuo por mais de 5 s precisa de botão de pausa.
- Links internos rolam suavemente; o menu mobile entra deslizando.

## 5. Responsivo

O design visto cobre apenas desktop. As regras abaixo são decisões deste projeto.

| Largura        | Comportamento geral                                    |
| -------------- | ------------------------------------------------------ |
| 360 a 767 px   | Uma coluna, margem de 16 px, menu em painel            |
| 768 a 1279 px  | Duas colunas onde couber, margem de 32 px              |
| 1280 px ou mais | Layout do design, com escala fluida                   |
| Acima de 1920  | Conteúdo centralizado; fundos ocupam a largura toda    |

Larguras testadas: 390, 768, 1280 e 1920 px. Em 320 px não pode haver rolagem horizontal da página.

## 6. Seções

### 6.1 Header (`10:62`)

Logo, ornamento central, três links e botão "Compre Agora".

- Abaixo de 1280 px: ornamento oculto e links em painel de tela cheia acionado por botão.

Aceite:

- [ ] Elementos `header` e `nav`; link "pular para o conteúdo".
- [ ] Painel abre e fecha por teclado, fecha com `Esc`, prende o foco e o devolve ao botão.
- [ ] Links externos identificados como tal.

### 6.2 Hero (`10:83`)

Título, texto, "Compre Agora", "Saiba mais", arte dos personagens e vídeo (496 x 279).

- Mobile: texto, botões, vídeo; arte como fundo, com recorte próprio.
- Vídeo em fachada: miniatura local e botão; o player só carrega após o clique, em um diálogo.
- Atmosfera (decisão deste projeto): neve, névoa e parallax, só em CSS; ausente com `prefers-reduced-motion`. Sem controle de pausa, por escolha do dono do projeto: é uma exceção conhecida à WCAG 2.2.2 (nível A).

Aceite:

- [ ] Um único `h1`.
- [ ] A imagem do LCP é pré-carregada e tem `sizes` corretos.
- [ ] Nenhuma requisição ao serviço de vídeo antes do clique.
- [ ] Diálogo com foco controlado; o vídeo para ao fechar.

### 6.3 Heróis dos Nove Reinos (`10:38`)

Quatro cards de 368 x 560 (fundo de 420 px; o personagem ultrapassa o topo) e setas. Em repouso os cards ficam escurecidos por um véu de 50% de `--color-bg`, só em telas com hover. Um degradê na base mantém o nome legível (não está no design).

- Slide sem fim, com `scroll-snap`. Mobile: um card centralizado, com parte dos vizinhos dos dois lados. Tablet: dois ou três. Desktop: três cards de 368 px, centralizados.
- Setas e pausa sempre visíveis, abaixo da lista.
- Borda azul (vista no card da Freya) tratada como estado de hover. Os cards não são clicáveis.

Aceite:

- [ ] Funciona por toque, mouse e teclado; sem pontas, nos dois sentidos.
- [ ] Setas com nome acessível; área de toque de no mínimo 44 x 44 px.
- [ ] Nomes em texto real, com capitalização uniforme.
- [ ] Rotação automática a cada 4 s, com botão de pausa; espera com o ponteiro ou o foco na lista, fora da tela e em aba oculta; com `prefers-reduced-motion`, começa pausada.

### 6.4 Lute no Reino Nórdico (`15:71`)

Três miniaturas (368 x 207), arte central e texto (404 px).

- A arte do barco fica fixa. Cada miniatura abre a imagem ampliada em um diálogo, o mesmo componente usado no vídeo do hero.
- Miniaturas esmaecidas em repouso, só em telas com hover; hover e foco restauram a opacidade e mostram a borda azul (no design, vistas na primeira).
- Sem navegação entre imagens dentro do diálogo.
- Mobile: título, texto, arte e miniaturas em linha.

Aceite:

- [ ] Cada miniatura é um botão com nome acessível que descreve a imagem.
- [ ] Diálogo com foco preso, fecha por botão e `Esc` e devolve o foco à miniatura.
- [ ] Imagem ampliada com texto alternativo e carregada só quando o diálogo abre.
- [ ] Abertura sem salto de layout.

### 6.5 Armas Lendárias (`10:21`)

Dois cards de 752 x 520, com respiro interno de 64 px, imagem à direita e botão "Saiba mais".

- Abaixo de 1280 px: um card por linha, imagem sem cobrir o texto (abaixo de 768 px, acima dele).
- "Saiba mais" leva ao [guia de combate oficial](https://www.playstation.com/pt-br/games/god-of-war-ragnarok/god-of-war-combat-refresher-course/).

Aceite:

- [ ] Um componente `WeaponCard`, dados vindos de `content/`.
- [ ] Botões iguais com nomes acessíveis distintos ("Saiba mais sobre o machado").

### 6.6 Rodapé (novo)

Aviso de projeto de fã, crédito ao autor do design ([Matheus Vieira](https://www.figma.com/@matheusdias20), com link para o [arquivo original](https://www.figma.com/community/file/1181985322874464822/landing-page-god-of-war) e para a licença CC BY 4.0), link do repositório.

Layout (decisão deste projeto, sem desenho no Figma):

- Ornamento do header no topo e degradê de `--color-bg` para `--color-surface`.
- Logo, aviso e "Compre Agora"; navegação "Explorar" (seções da página) e "Oficial" (links externos do header).
- Base com o crédito do design, o repositório e "Voltar ao topo".
- Abaixo de 768 px, a marca ocupa a largura toda e as duas navegações ficam lado a lado.

Aceite:

- [ ] Texto: "Projeto de fã, sem fins comerciais e sem vínculo com a Sony. Marcas e imagens pertencem aos seus donos."

### 6.7 Correções de texto

| No design           | No site              |
| ------------------- | -------------------- |
| sabia mais          | Saiba mais           |
| Noves Reinos        | Nove Reinos          |
| Ólimpo / Olímpo     | Olimpo               |
| de maneira inéditas | de maneiras inéditas |

## 7. Requisitos não funcionais

### Acessibilidade

- WCAG 2.2 nível AA.
- Foco visível em todo elemento interativo.
- `prefers-reduced-motion` respeitado.
- Imagens informativas com texto alternativo; decorativas ignoradas.
- Teste manual com teclado e um leitor de tela por seção. O axe não cobre tudo.

### Performance

| Métrica                                    | Meta           |
| ------------------------------------------ | -------------- |
| LCP                                        | até 2,5 s      |
| CLS                                        | até 0,1        |
| INP (medido em campo; no CI usar TBT)      | até 200 ms     |
| Lighthouse mobile: performance             | 90 ou mais     |
| Lighthouse: acessibilidade, práticas e SEO | 95 ou mais     |

No CI, o LCP é medido com limitação de rede e CPU aplicada; as demais métricas, com a simulada ([ADR 3](docs/adr/0003-lcp.md)).

Orçamento de JavaScript: 170 KiB comprimidos. A base medida na fase 0 foi de 131,7 KiB ([ADR 1](docs/adr/0001-stack.md)).

### Navegadores

As duas últimas versões de Chrome, Edge, Firefox e Safari. O Playwright cobre Chromium desde a fase 0; Firefox e WebKit entram na fase 3. WebKit não substitui um teste no Safari real.

### SEO

`lang="pt-BR"`, título, descrição, imagem Open Graph e favicon próprio.

## 8. Testes

| Camada          | O que cobre                                                   |
| --------------- | ------------------------------------------------------------- |
| Unitário        | Menu, diálogo, carrossel, galeria                               |
| E2E             | Navegação, vídeo, teclado                                     |
| Acessibilidade  | axe na página em 390 e 1920 px, com menu e diálogo abertos    |
| Regressão visual | Capturas por seção nas quatro larguras                       |
| Fidelidade      | Revisão lado a lado com o Figma, por seção                    |

A regressão visual compara o site com ele mesmo; as capturas base são geradas no mesmo contêiner do CI, para evitar diferenças de fonte entre WSL e CI. A comparação com o Figma é uma revisão, não um teste automático.

## 9. Fluxo com IA

Tudo versionado no repositório.

| Artefato                            | Função                                            |
| ----------------------------------- | ------------------------------------------------- |
| `CLAUDE.md`                         | Comandos e decisões; curto                        |
| `.claude/rules/`                    | Regras por área (componentes, testes)             |
| `.claude/skills/implementar-secao/` | Roteiro: contexto, plano, código, verificação     |
| `.claude/agents/revisor-a11y.md`    | Revisão de acessibilidade, somente leitura        |
| `.claude/agents/revisor-visual.md`  | Compara a captura do site com a do Figma          |
| Hooks                               | Formatar ao editar; checar tipos ao encerrar      |
| `docs/ai-log.md`                    | Erros da IA: o que, como foi detectado, correção  |
| `docs/adr/`                         | Decisões de arquitetura                           |

Ciclo por seção: ler a spec, ler o design uma vez e salvar, planejar, revisar o plano, implementar, verificar no navegador, revisar com subagente, abrir pull request.

## 10. Design e assets

- Plano Starter com assento View: leituras limitadas. Salvar cada resposta em `docs/design/` antes de usar.
- Exportar imagens direto no Figma para `public/images/`:

| Asset                   | Node                                |
| ----------------------- | ----------------------------------- |
| Logo e ornamento        | `17:129`, `12:265`                  |
| Fundo e arte do hero    | `11:86`, `10:85`                    |
| Miniatura do vídeo      | `13:33`                             |
| Heróis                  | `15:60`, `15:61`, `15:62`, `15:63`  |
| Reino Nórdico           | `15:67`, `15:64`, `15:65`, `15:66`  |
| Armas                   | `15:86`, `15:87`                    |
| Setas e ícone de play   | `15:74`, `15:77`, `13:43`           |

- Exportar as imagens da galeria (`15:64`, `15:65`, `15:66`) em resolução suficiente para a versão ampliada.
- A licença MIT do repositório vale só para o código. Design, imagens e marca ficam de fora.

## 11. Fases

Uma fase por pull request, ou uma seção por pull request na fase 2. Commits no padrão Conventional Commits.

| Fase | Entrega                                                    | Pronto quando                                    |
| ---- | ---------------------------------------------------------- | ------------------------------------------------ |
| 0    | Git, Next, TypeScript, lint, testes, CI, `CLAUDE.md`, ADR 1 | CI verde e deploy de uma página vazia           |
| 1    | Tokens, fontes, `Button`, header                           | Stories, testes e aceite 6.1                     |
| 2    | Hero, heróis, Reino Nórdico, armas, rodapé                 | Aceite e quatro larguras por seção               |
| 3    | Regressão visual, Firefox e WebKit, Lighthouse CI, teste manual              | Metas da seção 7                                 |
| 4    | README, métricas, registro de IA                           | Critérios da seção 1                             |

## 12. Riscos

| Risco                               | Mitigação                                                     |
| ----------------------------------- | ------------------------------------------------------------- |
| Marca e imagens da Sony             | Aviso no site e README; conferir termos; retirar se solicitado |
| Licença do arquivo da Community     | CC BY 4.0, conferida em 2026-12-01; crédito no README e rodapé |
| Cota do Figma esgotada              | Referências salvas e exportação manual                        |
| Imagens grandes derrubando o LCP    | Formatos modernos, `sizes` e recortes por largura             |
| Escopo crescer                      | Seção 2; novidades só depois da fase 4                        |

## 13. Decisões em aberto

Cada uma tem um padrão, usado caso não haja outra definição.

| #   | Questão                                | Padrão proposto                                              |
| --- | -------------------------------------- | ------------------------------------------------------------ |
| 1   | Destino de "Vídeos e Telas"            | Âncora para Reino Nórdico                                    |
| 2   | Destino de "Bastidores" e "Comunidade" | Páginas oficiais da PlayStation, links a confirmar           |
| 3   | Destino de "Compre Agora"              | Página oficial do jogo, link a confirmar                     |
| 4   | Destino dos botões "Saiba mais"        | Hero: âncora para heróis; armas: guia de combate oficial              |
| 5   | Vídeo                                  | Definido: revelação de 2021, canal PlayStation Brasil (`x6oF3Jxu7X0`) |
| 6   | Galeria do Reino Nórdico               | Definido: ampliar em diálogo (6.4)                           |
| 7   | Setas com quatro cards                 | Ocultas quando tudo cabe (diferente do design)               |
| 8   | Contraste do botão                     | Definido: texto escuro, como no design (seção 4)             |
| 9   | Idioma do repositório                  | Código, commits e README em inglês; spec e site em português |
| 10  | Hospedagem                             | Vercel (conta criada por você)                               |
