# Critérios de aceite

Conferência da seção 6 da [SPEC](../SPEC.md) contra os testes do repositório. "Teste" é verificação
automática no CI; "código" é leitura do código, sem teste próprio. Nada aqui substitui os
[testes manuais](manual-tests.md), ainda pendentes.

| Critério | Como foi conferido | Evidência |
| --- | --- | --- |
| 6.1 Elementos `header` e `nav`; link "pular para o conteúdo" | Teste | `Header.test.tsx`, `header.spec.ts` |
| 6.1 Painel por teclado, `Esc`, foco preso e devolvido | Teste | `header.spec.ts` |
| 6.1 Links externos identificados | Teste | `Header.test.tsx`, `Button.test.tsx` |
| 6.2 Um único `h1` | Teste | `page.test.tsx` |
| 6.2 Imagem do LCP pré-carregada | Teste (fora do WebKit) | `hero.spec.ts` |
| 6.2 `sizes` corretos | Código: não há teste dos valores | `Hero.tsx` |
| 6.2 Nenhuma requisição ao vídeo antes do clique | Teste | `hero.spec.ts` |
| 6.2 Diálogo com foco controlado; vídeo para ao fechar | Teste | `hero.spec.ts` |
| 6.3 Toque, mouse e teclado; sem pontas | Teste (toque só no Chromium) | `heroes.spec.ts`, `HeroCarousel.test.tsx` |
| 6.3 Setas com nome e área de 44 px | Teste | `heroes.spec.ts` |
| 6.3 Nomes em texto real e capitalização uniforme | Teste | `Heroes.test.tsx` |
| 6.3 Rotação, pausa, esperas e movimento reduzido | Teste | `HeroCarousel.test.tsx`, `heroes.spec.ts` |
| 6.4 Miniaturas são botões com nome descritivo | Teste | `Realm.test.tsx` |
| 6.4 Foco preso, fecha por botão e `Esc`, devolve o foco | Teste | `realm.spec.ts` |
| 6.4 Imagem ampliada com texto alternativo, carregada só ao abrir | Teste | `realm.spec.ts`, `Realm.test.tsx` |
| 6.4 Abertura sem salto de layout | Teste | `realm.spec.ts` |
| 6.5 Um `WeaponCard`, dados de `content/` | Código | `Weapons.tsx`, `content/weapons.ts` |
| 6.5 Botões com nomes distintos | Teste | `Weapons.test.tsx` |
| 6.6 Texto do aviso de projeto de fã | Teste | `Footer.test.tsx` |
| 6.7 Correções de texto | Teste em parte; busca no código | testes de cada seção, `src/content/` |
