# Referência do design

Leitura feita em 2026-12-01 via Figma MCP. Consulte este arquivo antes de gastar uma nova chamada.

- Original: [Landing Page God of War](https://www.figma.com/community/file/1181985322874464822/landing-page-god-of-war), de [Matheus Vieira](https://www.figma.com/@matheusdias20) (CC BY 4.0).
- Arquivo: cópia desse design. O link e a `fileKey` da cópia ficam em `CLAUDE.local.md`, fora do git.
- Captura: [desktop.png](desktop.png) (1184 x 2400, reduzida de 1920 x 3893)

## Páginas

| Página     | ID       | Inspecionada |
| ---------- | -------- | ------------ |
| Design     | `16:271` | não          |
| Wireframe  | `0:1`    | não          |
| Desktop    | `10:12`  | sim          |
| Colors     | `12:159` | não          |
| Typography | `16:162` | não          |

## Frame principal: `10:13` (1920 x 3893)

| Seção                       | Node    | Posição y | Tamanho     | Conteúdo                                                  |
| --------------------------- | ------- | --------- | ----------- | --------------------------------------------------------- |
| Header e hero               | `10:83` | 0         | 1920 x 885  | Menu (`10:62`), título e botões (`10:53`), vídeo (`10:51`) |
| Heróis dos Nove Reinos      | `10:38` | 1061      | 1520 x 649  | 4 cards, setas `15:74` e `15:77`                          |
| Lute no Reino Nórdico       | `15:71` | 2061      | 1494 x 663  | 3 miniaturas (`10:14`), imagem (`15:67`), texto (`10:18`) |
| Armas Lendárias             | `10:21` | 3076      | 1520 x 611  | 2 cards (`10:24`, `10:31`)                                |

Componentes vistos: botão `Default` (instâncias) e `Outline` (`12:255`).

## Estilos de texto

| Estilo                  | Fonte       | Tamanho | Altura de linha (valor do Figma) |
| ----------------------- | ----------- | ------- | -------------------------------- |
| Heading GOF/H1          | Cinzel 700  | 64      | 0.9                              |
| Heading GOF/H2          | Cinzel 700  | 48      | 100                              |
| Heading GOF/H3          | Cinzel 700  | 32      | 100                              |
| Display/Button          | Cinzel 700  | 14      | 100                              |
| Paragraph GOF/medium    | Inter 400   | 18      | 1.6                              |
| Paragraph GOF/regular   | Inter 400   | 16      | 1.6                              |

A consulta de variáveis no frame `10:13` não retornou cores. Conferir a página Colors.

## Cores amostradas da captura (não confirmadas no Figma)

| Uso                 | Valor     |
| ------------------- | --------- |
| Fundo da página     | `#16161a` |
| Card de arma        | `#27272e` |
| Card de herói       | `#1f1f24` |
| Botão primário      | `#5092d2` |

## Lacunas

- Só o layout desktop foi visto; não há frame mobile ou tablet na página Desktop.
- Sem rodapé.
- Sem especificação de carrossel, galeria, vídeo, menu, hover ou foco.

## Textos a corrigir

| No design            | Correto               |
| -------------------- | --------------------- |
| sabia mais           | Saiba mais            |
| Noves Reinos         | Nove Reinos           |
| Ólimpo / Olímpo      | Olimpo                |
| de maneira inéditas  | de maneiras inéditas  |
