# Reino Nórdico (`15:71`)

Uma leitura com `get_design_context` em 2026-12-02. Captura: [realm.png](realm.png) (1024 px de largura, reduzida).
Os links temporários de assets do Figma não são guardados; as imagens usadas são as exportadas em `public/images/`.

Frame de 1494 x 663. Coordenadas relativas a ele.

| Elemento    | Node                       | x    | y    | Tamanho    | Observação                          |
| ----------- | -------------------------- | ---- | ---- | ---------- | ----------------------------------- |
| Miniaturas  | `10:14`                    | 0    | 0    | 368 x 663  | Coluna, espaço de 21 px, raio 4 px  |
| Cada uma    | `15:64`, `15:65`, `15:66`  | 0    |      | 368 x 207  | `object-fit: cover`                 |
| Arte        | `15:67` (principal)        | -41  | -111 | 1576 x 886 | Atrás das miniaturas e do texto     |
| Texto       | `10:18`                    | 1090 | 99   | 404 px     | Espaço de 16 px entre blocos        |
| Título      | `10:19`                    |      |      | 381 px     | H2, Cinzel 700 48 px, duas linhas   |
| Parágrafos  | `10:20`                    |      |      | 404 px     | Inter 16 px, 1.6, 16 px entre eles  |

## Texto no design

- "Lute no Reino Nórdico"
- "Com a vingança contra os deuses do Olímpo em um passado distante, Kratos agora vive como um mortal no reino dos deuses e monstros nórdicos."
- "É nesse mundo duro e implacável que ele deve lutar para sobreviver... e ensinar seu filho a fazer o mesmo."

No site, "Olímpo" vira "Olimpo" (`SPEC.md` 6.7).

## Efeitos

A leitura não trouxe opacidade nem borda nas miniaturas (removidas antes da reexportação). O esmaecimento em
repouso e a borda azul seguem [desktop.png](desktop.png) e `SPEC.md` 6.4.
