# Toque e gestos mais fluidos Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fichas e régua que seguem o dedo no worklet, com mola que herda a velocidade, e alternativa e botão que respondem ao encostar.

**Architecture:** As contas dos gestos viram funções puras marcadas `'worklet'` em `src/componentes/questoes/gestos.ts`, testadas em Jest. `Arrastar.tsx` e `Regua.tsx` passam a usar gestos sem `runOnJS` (callbacks rodam no worklet) e só chamam a tela com `scheduleOnRN` em eventos discretos. `Opcao.tsx` e `Botao.tsx` ganham uma escala em valor compartilhado, animada em `onPressIn`/`onPressOut`.

**Tech Stack:** Expo SDK 58, React Native 0.88, Reanimated 4.7, react-native-worklets 0.13 (`scheduleOnRN`), Gesture Handler 3.3 (hooks `usePanGesture`, `useTapGesture`), Jest, Playwright (web, 390 px).

**Spec:** `docs/superpowers/specs/2026-12-11-toque-e-gestos-design.md`

## Global Constraints

- Curvas, durações e molas vêm de `src/tema/movimento.ts`; valores novos entram lá.
- Toque: escala 0,97, 120 ms, `curva.saida`.
- Volta da ficha e encaixe da régua: mola `{ dampingRatio: 0.8, duration: 400 }`, com `velocity` do dedo.
- "Reduzir movimento" (`useReducedMotion`): sem escala nem mola; a ficha volta e o marcador encaixa na hora.
- Nunca `setState` nem `scheduleOnRN` por quadro em `onUpdate`: só quando a zona ou o passo muda.
- Leitor de tela igual ao de hoje (ativar na ficha; mais e menos na régua).
- O primeiro toque na régua conta como "mexeu", mesmo sem mudar o valor (comportamento atual de `mover(x, true)`).

## Review Focus

- Régua antes do layout (largura 0): o toque não pode registrar valor (`valorNoX` devolve `null`) — teste na Task 1.
- Ficha solta exatamente na borda de uma zona conta como dentro dela — teste na Task 1.
- Arraste cancelado (a rolagem tomou o gesto) nunca conta como soltura e a ficha volta — conferido no Playwright da Task 5 rolando a tela no meio de um arraste.
- Pegar a ficha de novo durante a volta começa de onde ela está (`origemDoArraste`) — teste na Task 1.
- Ficha solta numa zona: a cópia some na hora e a tela desenha a ficha no destino, sem piscar — conferido no Playwright da Task 5 (screenshot logo após soltar).

---

### Task 1: Contas dos gestos

**Files:**

- Create: `src/componentes/questoes/gestos.ts`
- Create: `src/componentes/questoes/__tests__/gestos.test.ts`
- Modify: `src/licao/interativas.ts:64` (`'worklet'` em `arredondar`)
- Modify: `src/componentes/questoes/Arrastar.tsx` (o tipo `Retangulo` passa a vir de `gestos.ts`)

**Interfaces:**

- Produces:
  - `type Retangulo = { id: string; x: number; y: number; largura: number; altura: number }`
  - `zonaNoPonto(medidas: Retangulo[], x: number, y: number): string | null`
  - `valorNoX(q: Pick<QuestaoDeRegua, 'min' | 'max' | 'passo'>, x: number, largura: number): number | null`
  - `xDoValor(q: Pick<QuestaoDeRegua, 'min' | 'max'>, valor: number, largura: number): number`
  - `origemDoArraste(voltando: boolean, atual: number): number`
  - Todas começam com `'worklet';`.

- [ ] **Step 1: Escrever os testes que falham**

```ts
const q = { min: 0, max: 100, passo: 5 };
const zonas = [
  { id: 'a', x: 0, y: 0, largura: 100, altura: 50 },
  { id: 'b', x: 0, y: 60, largura: 100, altura: 50 },
];

it('acha a zona sob o ponto', () => expect(zonaNoPonto(zonas, 10, 70)).toBe('b'));
it('a borda da zona conta como dentro', () => expect(zonaNoPonto(zonas, 100, 50)).toBe('a'));
it('fora de toda zona dá null', () => expect(zonaNoPonto(zonas, 10, 55)).toBeNull());
it('x vira valor encaixado no passo', () => expect(valorNoX(q, 61, 200)).toBe(30));
it('x fora da régua fica no limite', () => {
  expect(valorNoX(q, -40, 200)).toBe(0);
  expect(valorNoX(q, 260, 200)).toBe(100);
});
it('antes do layout (largura 0) não há valor', () => expect(valorNoX(q, 10, 0)).toBeNull());
it('valor vira x na régua', () => expect(xDoValor(q, 25, 200)).toBe(50));
it('pegar durante a volta começa de onde a ficha está', () => {
  expect(origemDoArraste(true, 37)).toBe(37);
  expect(origemDoArraste(false, 37)).toBe(0);
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `npx jest src/componentes/questoes/__tests__/gestos.test.ts`
Expected: FAIL, "Cannot find module '../gestos'".

- [ ] **Step 3: Implementar `gestos.ts`; pôr `'worklet';` em `arredondar`; `Arrastar.tsx` importa `Retangulo` e usa `zonaNoPonto` no lugar do `find` de `zonaEm`.**

`valorNoX` usa `arredondar` com o x limitado a `[0, largura]`.

- [ ] **Step 4: Rodar e ver passar**

Run: `npx jest src/componentes/questoes src/licao`
Expected: PASS.

- [ ] **Step 5: Commit** — `Gestos: contas da régua e das zonas em funções puras`

### Task 2: Alternativa e botão respondem ao encostar

**Files:**

- Modify: `src/tema/movimento.ts` (adiciona `toque: { escala: 0.97, ms: 120 }` e `molaDeGesto = { dampingRatio: 0.8, duration: 400 }`)
- Modify: `src/componentes/Opcao.tsx`
- Modify: `src/componentes/Botao.tsx`

**Interfaces:**

- Produces: `toque` e `molaDeGesto` em `src/tema/movimento.ts` (usados nas Tasks 3 e 4).

- [ ] **Step 1: Teste que falha (navegador)**: script `render/toque-botao.js` abre `/licao?modo=demonstracao`, aperta o mouse sobre uma alternativa e sobre "Confirmar", espera 200 ms e lê `getComputedStyle(el).transform` do elemento animado.

Expected hoje: alternativa `none`; botão `matrix(0.98, ...)`.

- [ ] **Step 2: Implementar**: em `Opcao`, a escala de toque é um segundo valor (`toqueEscala`) multiplicado na `transform` já existente; `onPressIn` anima para `toque.escala`, `onPressOut` para 1, com `withTiming(…, { duration: toque.ms, easing: curva.saida })`; com reduzir movimento, não anima. Em `Botao`, o `Pressable` fica dentro de um `Animated.View` com a mesma escala; `haptico.selecao()` e `tocar('toque')` saem do `onPress` e vão para `onPressIn` (só se não estiver desabilitado); o halo continua pelo `pressed`; a escala 0,98 do `style` sai.

- [ ] **Step 3: Rodar o script de novo**

Expected: alternativa e botão com `matrix(0.97, 0, 0, 0.97, …)` com o mouse apertado, e `none` ou escala 1 depois de soltar.

- [ ] **Step 4: `npx tsc --noEmit` e `npx expo lint`** — Expected: sem erros.

- [ ] **Step 5: Commit** — `Toque: alternativa e botão respondem ao encostar`

### Task 3: Régua segue o dedo

**Files:**

- Modify: `src/componentes/questoes/Regua.tsx`

**Interfaces:**

- Consumes: `valorNoX`, `xDoValor` (Task 1); `molaDeGesto` (Task 2).

- [ ] **Step 1: Implementar**: `largura` também num valor compartilhado; `posicao = useSharedValue(xDoValor(...))`. Gesto sem `runOnJS`: `onBegin` põe `posicao` no x do dedo e chama `scheduleOnRN(registrar, valor, true)`; `onUpdate` põe `posicao` no x limitado e, quando `valorNoX` muda de passo (guardado num valor compartilhado `ultimo`), chama `scheduleOnRN(registrar, valor, false)`; `onFinalize` anima `posicao` para `xDoValor(valor)` com `withSpring({ ...molaDeGesto, velocity: e.velocityX })` (sem mola com reduzir movimento). `registrar(valor, sempre)` faz a vibração e `onMudar` como o `mover` de hoje. O marcador e o preenchido leem `posicao` num `useAnimatedStyle` (`translateX` no marcador; o preenchido usa `scaleX` com origem à esquerda ou `width` — é absoluto e sem filhos, pode `width`). Quando a resposta muda por fora (leitor de tela), um `useEffect` leva `posicao` ao `xDoValor` novo.

- [ ] **Step 2: Rodar a parte da régua do `render/tipos.js`**

Expected: "régua: 60" (como hoje), sem erro no console; screenshot com o marcador sob o ponto solto.

- [ ] **Step 3: `npx tsc --noEmit`, `npx expo lint`, `npx jest`** — Expected: sem erros, tudo passa.

- [ ] **Step 4: Commit** — `Régua: o marcador segue o dedo e encaixa no passo ao soltar`

### Task 4: Fichas no worklet

**Files:**

- Modify: `src/componentes/questoes/Arrastar.tsx`

**Interfaces:**

- Consumes: `zonaNoPonto`, `origemDoArraste`, `Retangulo` (Task 1); `molaDeGesto` (Task 2).

- [ ] **Step 1: Implementar**:
  - `medidas` vira valor compartilhado (`useSharedValue<Retangulo[]>([])`), preenchido por `medir()`.
  - O contexto expõe os valores compartilhados `dx`, `dy`, `voltando` e as funções de tela `iniciarFantasma`, `setSobre`, `soltar`.
  - `Arrastavel`: gesto sem `runOnJS`. `onBegin`: `scheduleOnRN(medir)`. `onActivate`: guarda `inicioX/Y = origemDoArraste(voltando, dx/dy atual)`, cancela a volta (`cancelAnimation`), `scheduleOnRN` para vibrar e iniciar a cópia, esconde a original. `onUpdate`: `dx = inicioX + translationX` (idem y) e, se a zona mudou, `scheduleOnRN(setSobre, zona)`. `onDeactivate`: zona por `zonaNoPonto` (null se cancelado); numa zona, `scheduleOnRN(soltar, zona)` sem animação; fora, `withSpring(0, { ...molaDeGesto, velocity })` em x e y com `voltando = true` e, no callback de término da mola de x (se `terminou`), `scheduleOnRN` para apagar a cópia e mostrar a original. Com reduzir movimento, apaga na hora.
  - Sai o `setTimeout` de `VOLTA_MS` e o `posicionar`/`levarDeVolta` em JS.
  - O toque (`useTapGesture`) continua chamando `onToque` pela tela, via `scheduleOnRN`.

- [ ] **Step 2: Rodar o `render/tipos.js` inteiro**

Expected: os mesmos resultados de antes para proporção, montar frase e classificar ("Correto!"), nenhum erro de página.

- [ ] **Step 3: `npx tsc --noEmit`, `npx expo lint`, `npx jest`** — Expected: sem erros, tudo passa.

- [ ] **Step 4: Commit** — `Fichas: arraste no worklet, volta com a velocidade do dedo`

### Task 5: Conferência final no navegador

**Files:** nenhum no repositório (scripts no scratchpad).

- [ ] **Step 1:** `render/tipos.js` completo, `render/toque-botao.js`, e um script que (a) solta uma ficha fora de zona e tira screenshot a 100 ms (cópia no meio da volta) e a 600 ms (cópia sumida, original visível); (b) solta numa zona e tira screenshot a 50 ms (sem a cópia, ficha no destino); (c) rola a tela no meio de um arraste e confere que nada foi solto.

Expected: tudo como descrito, sem `pageerror`.

- [ ] **Step 2:** `npx jest`, `npx tsc --noEmit`, `npx expo lint`, `npx prettier --check` nos arquivos mexidos — Expected: tudo verde.
