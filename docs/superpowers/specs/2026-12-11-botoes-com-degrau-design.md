# Botões com degrau — desenho curto

**Data:** 2026-12-11 · **Tamanho:** pequeno · **Branch:** `claude/botoes-com-degrau`

## Por quê

O fundador quer o toque físico dos botões do Duolingo (vídeo de referência): cada botão tem uma
borda inferior mais escura, como a lateral de uma tecla, e afunda até ela ao toque. Hoje os botões
e as opções só encolhem (escala 0,97). É a primeira de duas frentes; a segunda é o guia vivo dentro
das questões (Rive), com desenho próprio.

## O que muda

- **Degrau:** borda inferior de 4 px, num tom mais escuro da cor do componente.
- **Ao encostar o dedo:** a face desce 4 px e cobre o degrau (o componente não muda de altura e
  não empurra o que está em volta). Desce rápido (60 ms, `curva.saida`).
- **Ao soltar:** volta em `toque.ms` (120 ms, `curva.saida`).
- **A escala 0,97 ao toque sai** do `Botao` e da `Opcao`; o afundar a substitui. O quique de
  acerto da `Opcao` (1,04) e o tremor de erro continuam.
- **Vibração e som** continuam no press-in, como hoje.
- **Reduzir movimento:** o afundar continua (é a resposta ao toque, não decoração), mas sem
  transição: a face troca de posição na hora.

## Onde

| Componente                     | Degrau                                                      | Observação                                                                            |
| ------------------------------ | ----------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `Botao` primário               | âmbar escuro                                                | **mantém o halo** (`brilho.botao` → `brilho.botaoTocado`)                             |
| `Botao` secundário             | âmbar escuro sob o contorno                                 |                                                                                       |
| `Botao` terciário              | nenhum                                                      | é um link; continua só com a cor                                                      |
| `Botao` desabilitado           | nenhum                                                      | não afunda                                                                            |
| `Opcao`                        | o tom escuro de cada estado (já tem `borderBottomWidth: 4`) | passa a afundar                                                                       |
| `Ficha` (`questoes/comum.tsx`) | tom escuro da ficha                                         | afunda ao toque; enquanto é arrastada, quem se move é o fantasma, sem degrau afundado |

## Abordagens consideradas

- **Degrau em todos, primário com halo (escolhida pelo fundador).** Toque físico do Duolingo e a
  luz do FAROL juntos.
- Primário só com o halo, sem degrau. Mantinha a decisão antiga ("em vez de uma sola que afunda"),
  mas deixava o botão principal diferente do resto. Descartada.
- Animação no Rive. Descartada: é uma resposta ao toque, simples, e o Rive grátis mostra marca
  d'água.

## Fica para quem constrói

- Como desenhar o degrau (fundo escuro atrás + face com `translateY`, ou borda inferior que
  encolhe): a escolha que não muda o tamanho do componente nem o alvo de toque.
- Os tons escuros: novos tokens em `src/tema/tokens.ts`, com contraste conferido sobre `cor.fundo`.
- Os valores (4 px, 60 ms) entram em `src/tema/movimento.ts` como um token `degrau`.

## Não é

- Não muda cores, textos nem tamanhos dos componentes.
- Não mexe no arraste das fichas nem na régua.
