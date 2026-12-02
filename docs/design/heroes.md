# Heróis dos Nove Reinos (`10:38`)

Leitura feita em 2026-12-02 com uma chamada `get_design_context` via Figma MCP. Captura: [heroes.png](heroes.png) (1024 x 438, reduzida de 1520 x 649). Os links temporários dos assets foram removidos.

## Estrutura

Coluna com gap 24: título (Cinzel 700, 48, centrado, 1520 de largura) e quatro cards.

- Linha de cards: 1520 x 560, gap 16, cada card com 368 de largura e recorte no próprio card (`overflow-clip`).
- No Figma cada card é espelhado na vertical e os filhos são espelhados de volta. As coordenadas abaixo já estão convertidas para o que se vê, a partir do topo do card.
- Fundo do card: `#27272e`, 420 de altura, **encostado na base** (começa em y 140).
- Nome: Cinzel 700, 32, branco, centrado, a 40 da base.

## Personagens

| Herói    | Node    | x    | y  | Caixa     | Escurecimento no frame    |
| -------- | ------- | ---- | -- | --------- | ------------------------- |
| Kratos   | `15:60` | -99  | 35 | 604 x 789 | `rgba(23,23,26,0.5)`      |
| Atreus   | `15:61` | -23  | 55 | 452 x 650 | `rgba(23,23,26,0.5)`      |
| Freya    | `15:62` | -14  | 41 | 430 x 843 | nenhum, com borda azul    |
| Angrboda | `15:63` | 0    | 67 | 368 x 581 | nenhum                    |

- Imagens com `object-cover`. A de Angrboda tem 107,6% da altura da caixa, deslocada 3,8% para cima.
- A borda de 1 px `#5092d2` (Freya) fica no retângulo de fundo, atrás do personagem.
- O escurecimento cobre fundo e personagem, não o nome. `#27272e` sob ele resulta em `#1f1f24`, a cor amostrada antes na captura.
- Na captura antiga ([desktop.png](desktop.png)) a Angrboda também aparece escurecida.

## Arquivos em `public/images/`

Comparados pixel a pixel com os assets do Figma. Posição de cada arquivo dentro do card de 368 x 560:

| Arquivo        | x   | y  | Tamanho   | Observação                          |
| -------------- | --- | -- | --------- | ----------------------------------- |
| `kratos.png`   | -79 | 35 | 584 x 789 | sem os 20 px da esquerda do node    |
| `atreus.png`   | -23 | 55 | 452 x 650 | igual ao node                       |
| `freya.png`    | -14 | 41 | 430 x 843 | igual ao node                       |
| `angrboda.png` | 0   | 67 | 368 x 493 | já cortada no card                  |

Todos em 1x: perdem nitidez em telas de alta densidade.

## Diferença intencional

O site acrescenta um degradê de `--color-bg` no terço inferior do card. Sem ele, o nome ficava com 1,7:1 sobre os metais do cinto do Kratos, abaixo dos 3:1 exigidos para texto grande.

## Fora deste frame

As setas (`15:74`, `15:77`) não fazem parte do node `10:38`.
