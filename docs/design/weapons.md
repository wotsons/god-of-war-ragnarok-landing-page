# Armas Lendárias (`10:21`)

Uma leitura com `get_design_context` em 2026-12-02. Captura: [weapons.png](weapons.png) (1024 px de largura, reduzida).
Os links temporários de assets do Figma não são guardados; as imagens usadas são as exportadas em `public/images/`.

## Estrutura

- Título "Armas Lendárias" (`10:22`): H2, alinhado à esquerda; 26 px até os cards.
- Cards (`10:23`): 1520 x 520, dois de 752 px, 16 px entre eles, fundo `#27272e`, raio 5 px, conteúdo cortado.
- Texto de cada card: respiro de 64 px; H3 (Cinzel 700, 32 px) e Inter 400 18 px / 1.6, 16 px entre eles; botão primário de 56 px.

| Card                | Texto: topo | Largura do texto | Espaço até o botão | Imagem (node, x, y, tamanho)        | Parte visível |
| ------------------- | ----------- | ---------------- | ------------------ | ----------------------------------- | ------------- |
| Machado (`10:24`)   | 136         | 368 a 405        | 40                 | `15:86`, 456, 23, 321 x 518         | 296 x 497     |
| Arco (`10:31`)      | 146         | 368 a 383        | 30                 | `15:87`, 409, 45, 337 x 497         | 337 x 475     |

A "parte visível" é o recorte dentro do card, que é o que os arquivos exportados contêm.

## Texto no design

- "Poder Rúnico Refinado": "Novas habilidades permitem que Kratos use seu machado de maneira inéditas"
- "Mais do que um garoto com um arco": "Atreus aprimorou suas habilidades de arquearia para desferir novos ataques"
- Botão: "Saiba Mais"

No site, "de maneira inéditas" vira "de maneiras inéditas" (`SPEC.md` 6.7).
