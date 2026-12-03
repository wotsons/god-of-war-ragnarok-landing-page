# Testes manuais

O que os testes automáticos não cobrem (SPEC.md, seção 7). Preencha **Resultado** com `ok` ou com o
problema visto, mais a data e o aparelho. Linha vazia significa **não testado**.

Site: https://gow-ragnarok-six.vercel.app

## Teclado (desktop)

| Passo                                                                        | Resultado | Data e aparelho |
| ---------------------------------------------------------------------------- | --------- | --------------- |
| `Tab` percorre a página na ordem visual, sempre com foco visível             |           |                 |
| "Pular para o conteúdo" aparece no primeiro `Tab` e funciona                 |           |                 |
| Vídeo: abre com `Enter`, `Tab` e `Shift+Tab` chegam ao player, `Esc` fecha   |           |                 |
| Heróis: setas do teclado rolam a lista; pausar e reproduzir funcionam        |           |                 |
| Galeria: abre, troca de imagem e devolve o foco à miniatura                  |           |                 |

## Leitor de tela (NVDA no Windows)

| Passo                                                                        | Resultado | Data e aparelho |
| ---------------------------------------------------------------------------- | --------- | --------------- |
| Header: marcos e navegação anunciados; menu anuncia abertura e fechamento    |           |                 |
| Hero: título lido uma vez; botão do vídeo diz o que faz                      |           |                 |
| Heróis: cada nome é lido uma vez só (as cópias do slide ficam de fora)       |           |                 |
| Heróis: o avanço automático não interrompe a leitura                         |           |                 |
| Reino Nórdico: cada miniatura e imagem ampliada têm descrição                |           |                 |
| Armas e rodapé: títulos navegáveis com `H`; links externos fazem sentido     |           |                 |

## Celular real

| Passo                                                                        | Resultado | Data e aparelho |
| ---------------------------------------------------------------------------- | --------- | --------------- |
| Arrastar o slide é fluido e o herói para no centro                           |           |                 |
| Menu abre e fecha sem engasgar                                               |           |                 |
| Vídeo abre, toca e para ao fechar                                            |           |                 |
| Sem rolagem horizontal da página, em pé e deitado                            |           |                 |
| Rolagem e animações sem travar                                               |           |                 |

## Edge e Safari

| Passo                                                                        | Resultado | Data e aparelho |
| ---------------------------------------------------------------------------- | --------- | --------------- |
| Edge: página, slide, menu e diálogos                                         |           |                 |
| Safari real (o WebKit dos testes não o substitui)                            |           |                 |

## Preferências do sistema

| Passo                                                                        | Resultado | Data e aparelho |
| ---------------------------------------------------------------------------- | --------- | --------------- |
| Com movimento reduzido: nada anima e o slide começa pausado                  |           |                 |
| Zoom de 200%: conteúdo legível, sem corte                                    |           |                 |
