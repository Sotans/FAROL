# Toque e gestos mais fluidos (sugestões 1 a 4 da revisão de interface)

Desenho curto, aprovado pelo fundador em 2026-12-11.

## Por quê

A revisão de interface pelos critérios do Emil Kowalski (`emilkowalski/skills`: apple-design,
animate-expo, review-animations) achou quatro pontos que a pessoa sente toda vez que toca numa
questão: o arraste das fichas engasga e salta, a régua anda aos pulos, a alternativa não responde
ao toque e o botão responde tarde.

## Objetivos

1. **Fichas (`src/componentes/questoes/Arrastar.tsx`)**: o gesto roda no worklet. A tela só é
   chamada no começo do arraste, quando a zona sob o dedo muda e na soltura. Solta fora de zona,
   a ficha volta com mola (`dampingRatio` 0,8, 400 ms) herdando a velocidade do dedo, e a cópia
   que voa some quando a mola assenta, não por timer. Pegar a ficha de novo durante a volta
   continua de onde ela está, sem salto.
2. **Régua (`src/componentes/questoes/Regua.tsx`)**: o marcador segue o dedo 1:1 durante o
   arraste. O número e a vibração mudam a cada passo; ao soltar, o marcador encaixa no passo com
   mola.
3. **Alternativa (`src/componentes/Opcao.tsx`)**: escala 0,97 ao encostar o dedo, em 120 ms com
   `curva.saida`; volta ao soltar.
4. **Botão (`src/componentes/Botao.tsx`)**: escala 0,97 animada em 120 ms com `curva.saida`;
   vibração e som no momento em que o dedo encosta (`onPressIn`), a ação continua ao soltar.

## Fora do escopo

As sugestões 5 a 10 da revisão (escala zero do `ZoomIn`, menos vibração, curvas soltas, molas
na forma da Apple, tempos duplicados, tracking dos títulos).

## Restrições

- "Reduzir movimento": sem mola nem escala; a ficha volta na hora e o marcador encaixa na hora.
- Nada de `setState` por quadro nem `scheduleOnRN` em `onUpdate` a cada quadro: só na mudança de
  zona ou de passo.
- Leitor de tela continua igual (ações de ativar na ficha, mais e menos na régua).
- Valores de curva, duração e mola vêm de `src/tema/movimento.ts`.

## Abordagens

- **Gesto no worklet (escolhida)**: resolve o engasgo no Android, que é o problema principal.
- Manter o gesto em `runOnJS` e só trocar a mola: mais barato, mas o arraste continua passando
  pela parte do app que desenha a tela a cada quadro.

## Testes

As contas viram funções puras com teste em Jest: posição do dedo para valor da régua, escolha da
zona pelo ponto, e o deslocamento inicial ao pegar a ficha durante a volta. As telas são
conferidas no navegador (Playwright, 390 px). A sensação do gesto só se julga num aparelho, numa
versão de produção.
