# Preparar o app para animações Rive

Desenho curto, aprovado pelo fundador em 2026-12-11 (opção A para a web).

## Por quê

O fundador quer personagens com traço novo e ilustrações com mais vida, começando pela animação
de acender a ofensiva no fim da primeira lição do dia (referência: vídeo do Duolingo, 3:36–3:48),
em tom festivo. As animações serão feitas no Rive. Antes da arte, o app precisa conseguir tocar
um arquivo `.riv` no celular e na web, sem quebrar quem tem "reduzir movimento".

## Objetivos

1. Runtime nativo `@rive-app/react-native` (0.5.x) com `react-native-nitro-modules`, mais
   `expo-dev-client` e um perfil `development` no `eas.json`.
2. Runtime web oficial `@rive-app/react-canvas` num arquivo `.web.tsx`: o mesmo `.riv` nas duas
   plataformas.
3. Um componente único, `AnimacaoRive`, com a mesma interface nas duas plataformas: recebe o
   arquivo, números para o view model (ex.: `dias`), uma ação ao terminar (trigger `terminou` do
   view model) e uma `reserva`.
4. A `reserva` aparece quando "reduzir movimento" está ativo ou quando o arquivo falha. Nunca
   tela vazia.
5. Um `.riv` de teste feito com a CLI (`rive/teste/`, fonte em RML; saída em
   `assets/rive/teste.riv`) e uma tela de catálogo `animacoes`, aberta pelo laboratório, para ver
   as animações.

## Fora do escopo

A arte nova, a animação da ofensiva e a troca da `CelebracaoDeSequencia`: vêm depois, com as
referências do fundador.

## Restrições

- Instalar com `npx expo install`. Não criar `ios/` nem `android/` à mão.
- Metro precisa reconhecer `.riv` como asset (`metro.config.js`).
- O app deixa de rodar no Expo Go; o teste no celular passa a ser por development build do EAS.
- Gerar `.riv` exige `rive login` (feito pelo fundador). Plano gratuito pode pôr a vinheta da
  Rive.

## Abordagens

- **A (escolhida): web com `@rive-app/react-canvas`.** Mesmo arquivo nas duas plataformas, e a
  web é onde dá para verificar a animação neste ambiente. Custa uma dependência.
- **B: web com a animação atual em Reanimated.** Mais enxuto, mas a animação nova só seria vista
  no celular.

## Fica para o construtor

Nomes internos, a forma de testar a lógica pura (escolha da reserva, URL do arquivo na web) e o
desenho do `.riv` de teste.
