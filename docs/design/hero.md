# Hero (`10:83`)

Leitura feita em 2026-12-01 com uma chamada `get_design_context` via Figma MCP. Captura: [hero.png](hero.png) (1024 x 472, reduzida de 1920 x 885). Os links temporários dos assets foram removidos.

## Camadas

Coordenadas em px dentro do frame de 1920 x 885, fundo `#16161a`.

| Camada | Node | Posição (x, y) | Tamanho | Estilo |
| ------ | ---- | -------------- | ------- | ------ |
| Fundo | `11:86` | -138, -208 | 2191 x 1093 | `object-cover`, opacidade 10%, `mix-blend-luminosity` |
| Arte | `10:85` | 765, 141 | 1150 x 849 | `object-cover`; passa da base do frame |
| Seção de texto e vídeo | `10:50` | 202, 238 | 1518 x 587 | |
| Texto | `10:53` | 0, 0 na seção | | coluna, gap 24 |
| Título e parágrafo | `10:54` | | título 878, parágrafo 618 | gap 16 |
| Botões | `10:57` | | | gap 16 |
| Vídeo | `10:51` | 1022, 308 na seção | 496 x 279 | borda branca de 1 px, raio 4; a imagem (`13:33`) cobre a borda |
| Play | `13:43` | centrado no vídeo | 97 x 97 | SVG, traço branco de 2 px |
| Menu | `10:62` | 0, 0 | 1920 | `px` 100, `py` 40, `justify-between` |

## Texto e botões

| Elemento | Estilo |
| -------- | ------ |
| Título | Cinzel 700, 64, altura 0.9, branco |
| Parágrafo | Inter 400, 18, altura 1.6, branco |
| Botão `Default` (`12:245`) | fundo `#5092d2`, texto `#16161a` 14, altura 56, `px` 32, raio 5 |
| Botão `Outline` (`12:255`) | borda `rgba(255,255,255,0.5)`, texto branco, altura 56, `px` 32, raio 5 |
| Logo (`17:129`) | caixa de 196 x 44 com `object-cover` |
| Ornamento (`12:265`) | caixa de 520 x 30 |

## Observações

- O texto do botão primário é **escuro** (`#16161a`) no frame e na captura antiga. A spec partiu de texto branco.
- A miniatura aparece sem opacidade e sem borda visível. A captura `desktop.png`, anterior, mostra a miniatura escurecida.
- `public/images/fundo.png` corresponde à camada de fundo já recortada no frame (diferença média de 3/255), em opacidade total.
- A imagem `gwal10-850x478` não faz parte deste frame.

## Como o site usa

- `public/images/hero-background.png` é a camada de fundo **já composta**: opacidade 10% e `luminosity` sobre `#16161a`, calculadas a partir da exportação em opacidade total (`fundo.png`, fora do git). Pesa cerca de 12 KB em WebP.
- `public/images/hero-art.png` é a arte **já cortada na base do frame**: representa 1150 x 744 a partir de (765, 141), e não a caixa de 849 de altura do node.
- `public/images/hero-art-mobile.png` é um recorte de `hero-art.png` (x 380 a 2000, redimensionado para 1170 de largura).
- A base do frame ganha um degradê para `--color-bg`, visto em `desktop.png` e ausente nesta leitura.
- O trailer é o vídeo `x6oF3Jxu7X0` (PlayStation Brasil). O trailer da história (`gqciogn3sUc`) tem restrição de idade e não toca incorporado.

## Código de referência

Saída do Figma, só como referência.

```tsx
<div className="relative size-full" data-node-id="10:83" data-name="Main">
  <div className="absolute h-[1093px] left-[-138px] mix-blend-luminosity top-[-208px] w-[2191px]" data-node-id="11:86">
    <img alt="" className="absolute inset-0 max-w-none object-cover opacity-10 size-full" src={imgFundo} />
  </div>
  <div className="absolute h-[849px] left-[765px] top-[141px] w-[1150px]" data-node-id="10:85">
    <img alt="" className="absolute inset-0 max-w-none object-cover size-full" src={imgHeroisHeader} />
  </div>
  <div className="absolute h-[587px] left-[202px] top-[238px] w-[1518px]" data-node-id="10:50">
    <div className="absolute border border-solid border-white h-[279px] left-[1022px] rounded-[4px] top-[308px] w-[496px]" data-node-id="10:51">
      <div className="absolute bg-white h-[279px] left-[-1px] rounded-[4px] top-[-1px] w-[496px]" data-node-id="10:52" />
      <div className="absolute h-[279px] left-[-1px] rounded-[4px] top-[-1px] w-[496px]" data-node-id="13:33">
        <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[4px] size-full" src={imgMain1} />
      </div>
      <div className="absolute inset-[calc(32.62%-0.35px)_calc(40.22%-0.2px)]" data-node-id="13:43">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlayCircle} />
      </div>
    </div>
    <div className="absolute flex flex-col gap-[24px] items-start left-0 top-0" data-node-id="10:53">
      <div className="flex flex-col gap-[16px] items-start text-white" data-node-id="10:54">
        <p className="font-bold leading-[0.9] text-[64px] w-[878px]">Um mundo mais sombrio e primitivo</p>
        <p className="leading-[1.6] text-[18px] w-[618px]">Do mármore e colunas ornadas do Ólimpo para as florestas, este é um reino novo, com suas próprias espécies de criaturas, monstros e deuses</p>
      </div>
      <div className="flex gap-[16px] items-start" data-node-id="10:57">
        <div className="bg-[#5092d2] flex h-[56px] items-center justify-center px-[32px] rounded-[5px]" data-node-id="12:245">
          <p className="font-bold text-[#16161a] text-[14px]">Compre Agora</p>
        </div>
        <div className="border border-[rgba(255,255,255,0.5)] flex h-[56px] items-center justify-center px-[32px] rounded-[5px]" data-node-id="12:255">
          <p className="font-bold text-[14px] text-white">sabia mais</p>
        </div>
      </div>
    </div>
  </div>
  {/* Menu (10:62): logo 196 x 44, ornamento 520 x 30, links com gap 48 e botão Default */}
</div>
```
