# Runtime Rive Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** O app toca um `.riv` no celular e na web por um componente único, `AnimacaoRive`, com
reserva para "reduzir movimento" e falha.

**Architecture:** `AnimacaoRive.tsx` (nativo, `@rive-app/react-native`) e `AnimacaoRive.web.tsx`
(web, `@rive-app/react-canvas`) compartilham as props de `tipos.ts` e a regra de `escolha.ts`. O
`.riv` de teste nasce de RML em `rive/teste/` e é publicado em `assets/rive/teste.riv`. A tela
`animacoes` (aberta pelo laboratório) mostra o catálogo.

**Tech Stack:** Expo SDK 58, RN 0.88.1, `@rive-app/react-native` 0.5.x,
`react-native-nitro-modules`, `@rive-app/react-canvas` 4.x, `expo-dev-client`, Rive CLI 1.14.1,
Jest (jest-expo), Playwright (scratchpad) para a web.

**Spec:** `docs/superpowers/specs/2026-12-11-rive-runtime-design.md`

## Global Constraints

- Instalar com `npx expo install`. Não criar `ios/` nem `android/` à mão.
- Metro reconhece `.riv` como asset (`metro.config.js`).
- A `reserva` aparece quando "reduzir movimento" está ativo ou quando o arquivo falha. Nunca tela
  vazia.
- Mesma interface nas duas plataformas; o mesmo `.riv` nas duas.
- Trigger de fim no view model chama-se `terminou`; o número de exemplo chama-se `dias`.
- Gerar `.riv` exige `rive login`.
- `.value =` é proibido pelo lint do React Compiler: usar `.get()`/`.set()` onde houver shared
  value.

## Review Focus

1. "Reduzir movimento" ligado: mostra a reserva e não carrega o runtime nem o arquivo.
2. Arquivo que não carrega (caminho errado, wasm bloqueado na web): cai na reserva, sem tela vazia.
3. `numeros` mudando depois de montado: o view model recebe o novo valor.
4. `aoTerminar` dispara uma vez por execução e nunca depois de desmontar.
5. Desmontar no meio da animação: sem erro no console.

Os itens 1 e 2 têm teste unitário (Task 2) e E2E (Task 4); 3 a 5 têm E2E na web (Task 4). No
nativo, só tipos e lint: o teste no aparelho fica com o fundador (development build).

---

### Task 1: Dependências e configuração

**Files:**

- Create: `metro.config.js`
- Modify: `package.json`, `package-lock.json`, `eas.json`, `app.json` (só se `expo install`
  pedir plugin)
- Test: `src/__tests__/configuracao-rive.test.ts`

**Interfaces:**

- Produces: `require('…/x.riv')` resolve como asset; perfil EAS `development`.

- [ ] **Step 1: Teste que falha**

```ts
test('metro trata .riv como asset', () => {
  const config = require('../../metro.config.js');
  expect(config.resolver.assetExts).toContain('riv');
});
test('eas tem perfil de desenvolvimento com dev client', () => {
  const eas = require('../../eas.json');
  expect(eas.build.development).toMatchObject({ developmentClient: true, distribution: 'internal' });
});
```

- [ ] **Step 2:** `npx jest src/__tests__/configuracao-rive.test.ts` → FAIL (falta
      `metro.config.js`).
- [ ] **Step 3:** `npx expo install expo-dev-client @rive-app/react-native
react-native-nitro-modules @rive-app/react-canvas`; `metro.config.js` com
      `getDefaultConfig(__dirname)` de `expo/metro-config` e `'riv'` em `resolver.assetExts`;
      perfil `development` (`developmentClient: true`, `distribution: "internal"`,
      `environment: "development"`) no `eas.json`.
- [ ] **Step 4:** o teste passa; `npx expo-doctor` sem erro novo de versão.
- [ ] **Step 5:** commit `build: runtime Rive, dev client e .riv no Metro`.

### Task 2: Regra da reserva e props

**Files:**

- Create: `src/componentes/rive/tipos.ts`, `src/componentes/rive/escolha.ts`
- Test: `src/componentes/rive/__tests__/escolha.test.ts`

**Interfaces:**

- Produces:
  - `type PropsDaAnimacaoRive = { arquivo: number; numeros?: Record<string, number>;
aoTerminar?: () => void; reserva: ReactNode; rotulo: string; style?: StyleProp<ViewStyle> }`
  - `usarReserva(e: { reduzir: boolean; falhou: boolean }): boolean`

- [ ] **Step 1: Testes que falham**: `usarReserva({reduzir:true,falhou:false})` → `true`;
      `({reduzir:false,falhou:true})` → `true`; `({reduzir:false,falhou:false})` → `false`.
- [ ] **Step 2:** rodar → FAIL (módulo não existe).
- [ ] **Step 3:** implementar os dois arquivos.
- [ ] **Step 4:** rodar → PASS.
- [ ] **Step 5:** commit `feat: regra da reserva das animações Rive`.

### Task 3: `AnimacaoRive` nativo e web

**Files:**

- Create: `src/componentes/rive/AnimacaoRive.tsx`, `src/componentes/rive/AnimacaoRive.web.tsx`

**Interfaces:**

- Consumes: `PropsDaAnimacaoRive`, `usarReserva` (Task 2).
- Produces: `export function AnimacaoRive(props: PropsDaAnimacaoRive): JSX.Element`, mesmo nome
  e props nos dois arquivos.

- [ ] **Step 1:** nativo: `useReducedMotion()`; se reserva, renderiza `reserva` sem chamar
      `useRiveFile` (componente interno separado). Senão `useRiveFile(arquivo)`,
      `useViewModelInstance(riveFile)`, aplica cada `numeros[nome]` com
      `instance.numberProperty(nome)?.set(v)` num efeito sobre `numeros`; `useRiveTrigger('terminou',
instance, { onTrigger })` com ref para `aoTerminar`; `<RiveView fit={Fit.Contain} autoPlay
dataBind={instance} onError={…}>`; `error` do arquivo ou `onError` → `falhou`.
- [ ] **Step 2:** web: mesma regra; `useRive({ src: Asset.fromModule(arquivo).uri,
stateMachines: <padrão>, autoplay: true, autoBind: true, onLoadError })`;
      `useViewModelInstanceNumber(nome, rive?.viewModelInstance)` não serve para nomes dinâmicos,
      então aplicar `rive.viewModelInstance?.number(nome).value = v` num efeito, e
      `useViewModelInstanceTrigger('terminou', …, { onTrigger })`. Acessibilidade:
      `accessibilityRole="image"` e `accessibilityLabel={rotulo}` no contêiner.
- [ ] **Step 3:** `npx tsc --noEmit` e `npx expo lint` sem erro.
- [ ] **Step 4:** commit `feat: AnimacaoRive com runtime nativo e web`.

### Task 4: `.riv` de teste, catálogo e verificação na web

**Files:**

- Create: `rive/teste/rive.yaml`, `rive/teste/scene.rml`, `assets/rive/teste.riv`,
  `src/app/animacoes.tsx`
- Modify: `src/app/laboratorio.tsx` (botão "Animações")

**Interfaces:**

- Consumes: `AnimacaoRive` (Task 3).

- [ ] **Step 1:** cena RML: artboard 300×300 com state machine padrão; view model com `dias`
      (número, ligado a um texto via conversor para string) e `terminou` (trigger, disparado quando a
      timeline `Acender`, 1 s, termina). `rive rive/teste --verify` e `rive inspect rive/teste
--summary` → 0 erros, `problems: []`.
- [ ] **Step 2:** `rive rive/teste --screenshot=… --advance=30 --data=dias=7`: o PNG mostra "7".
- [ ] **Step 3:** `rive rive/teste --publish` → copiar para `assets/rive/teste.riv`.
- [ ] **Step 4:** tela `animacoes`: o teste com `numeros={{ dias }}` e botão "+1"; contagem de
      "terminou" na tela; segunda entrada com arquivo inválido mostrando a reserva.
- [ ] **Step 5:** Playwright na web: canvas não vazio; após "+1", o texto no canvas muda
      (comparar capturas); "terminou: 1" após ~1,5 s; entrada inválida mostra a reserva; com
      `reducedMotion: 'reduce'`, nenhum canvas e a reserva visível; sem erro no console ao sair da
      tela.
- [ ] **Step 6:** jest inteiro, tsc, lint e prettier verdes; commit
      `feat: catálogo de animações Rive com arquivo de teste`.
