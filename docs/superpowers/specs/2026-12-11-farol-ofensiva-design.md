# Animação "acender a ofensiva" com o farol em vetor

Desenho curto, aprovado pelo fundador em 2026-12-11 (caminho B3).

## Por quê

O fundador quer ilustrações com mais vida e uma animação festiva para acender a ofensiva no fim
da primeira lição do dia (referência: vídeo do Duolingo, 3:36–3:48). O círculo de teste do runtime
não serve. O farol do app existe só em imagem (`assets/ilustracoes/farol-*.webp`), então não dá
para animar as partes dele. A vetorização pela QuiverAI (B1) foi recusada por falta de créditos;
começamos pela B3.

## Objetivos

1. O farol redesenhado à mão em RML (`rive/ofensiva/`), com a composição e as cores do farol
   atual: torre afunilada com listras azuis e brancas, porta e janelas, varanda com grade,
   lanterna com vidro e lâmpada, cúpula azul com esfera, rocha, mar em duas camadas de onda,
   estrelas e lua. Cada peça é um objeto nomeado, para animar e para trocar pela versão
   vetorizada depois.
2. A sequência festiva, uns 3,5 s:
   1. apagado, com o número de ontem em cinza;
   2. as janelas acendem de baixo para cima;
   3. a cúpula se encolhe e quica;
   4. a lâmpada liga num flash, com brilho e uma onda circular; a torre clareia;
   5. dois feixes de luz varrem o céu; as estrelas piscam;
   6. o número troca para o de hoje com um quique, e entra "dias de ofensiva".
3. Depois da sequência, o trigger `terminou` dispara e o farol fica aceso: os feixes continuam
   varrendo devagar e o brilho pulsa. As ondas balançam o tempo todo.
4. O número vem do app pela propriedade `dias` do view model; o de ontem é `dias - 1`.
5. A animação entra no catálogo "Animações Rive", com reserva: a imagem `farol-aceso` e o texto
   "N dias de ofensiva".

## Fora do escopo

Ligar a animação ao fim da primeira lição do dia (vem depois que o fundador aprovar a animação);
a vetorização pela QuiverAI (B1) e o traço novo dos personagens.

## Restrições

- Convenções dos `.riv` do FAROL: máquina padrão `Maquina`, trigger `terminou` (teste de
  convenção).
- Formas desenhadas à mão: geometria limpa, estilo flat, sem tentar imitar a textura da imagem.
- Cores do farol atual e do app (`cor.luz` para a luz).
- Poucas chaves com ease em cada movimento; nada de ease-in; mudanças instantâneas com `hold`.
- Arquivo publicado no plano gratuito tem a vinheta da Rive (aceito até o plano pago).

## Abordagens

- **B1: vetorizar a imagem atual** (QuiverAI). Escolhida primeiro; recusada sem créditos.
- **B2: gerar um farol novo por descrição.** Também exige créditos; muda o visual.
- **B3 (agora): desenhar à mão em RML.** Grátis e sem envio externo; visual mais simples. As
  peças têm os mesmos nomes que a B1 teria, para a troca futura.

## Fica para o construtor

Tamanho exato do artboard, coordenadas, curvas de cada movimento e o desenho das ondas e feixes.
