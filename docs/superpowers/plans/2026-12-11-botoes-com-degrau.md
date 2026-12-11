# Botões com degrau Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Botões, opções e fichas ganham um degrau de 4 px e afundam até ele ao toque, como no Duolingo; o primário mantém o halo.

**Architecture:** Um componente `Degrau` desenha a camada escura do degrau atrás e a face por cima; a face desce com um valor compartilhado (Reanimated). As contas (tom escuro, destino e duração) são funções puras em `src/tema/degrau.ts`, testadas. `Botao` e `Opcao` usam o `Degrau` com o próprio press; a `Ficha` lê o toque do `Arrastavel` por contexto.

**Tech Stack:** Expo SDK 58, React Native 0.88, Reanimated 4.7 (`.get()`/`.set()`), react-native-gesture-handler (hooks `usePanGesture`), Jest (jest-expo).

**Spec:** `docs/superpowers/specs/2026-12-11-botoes-com-degrau-design.md`

## Global Constraints

- Degrau: 4 px; desce em 60 ms com `curva.saida`; volta em `toque.ms` (120 ms) com `curva.saida`.
- O componente não muda de altura e o alvo de toque não diminui.
- A escala 0,97 ao toque sai do `Botao` e da `Opcao`; o quique de acerto (1,04) e o tremor de erro ficam.
- Vibração e som continuam no press-in.
- Reduzir movimento: afunda, mas com duração 0.
- Primário mantém o halo (`brilho.botao` → `brilho.botaoTocado`). Terciário e desabilitado: sem degrau.
- Toda duração e curva nova vive em `src/tema/movimento.ts`.

## Review Focus

1. Opção desabilitada (depois de conferir) ou ficha travada: não pode afundar.
2. Dedo que encosta e sai arrastando (rolagem ou arraste da ficha): a face tem de voltar ao soltar/cancelar.
3. Fantasma da ficha durante o arraste: sem degrau afundado (fica fora do contexto do `Arrastavel`).
4. Halo do primário continua acendendo e não é cortado pela camada do degrau.
5. Opção removida (opacidade 0,45) e estados certa/errada: o degrau segue o tom do estado.

---

### Task 1: Contas do degrau

**Files:**

- Create: `src/tema/degrau.ts`, `src/tema/__tests__/degrau.test.ts`
- Modify: `src/tema/movimento.ts`

**Interfaces:**

- Produces: `degrau = { altura: 4, descerMs: 60 } as const` (em `movimento.ts`);
  `escurecer(hex: string, fracao: number): string` (`#RRGGBB` maiúsculo);
  `alvoDoDegrau(afundar: boolean, reduzir: boolean): { y: number; ms: number }` (worklet).

- [ ] **Step 1: Testes que falham**

```ts
expect(escurecer('#FFC857', 0.35)).toBe('#A68239');
expect(escurecer('#000000', 0.35)).toBe('#000000');
expect(escurecer('#ffffff', 0)).toBe('#FFFFFF');
expect(alvoDoDegrau(true, false)).toEqual({ y: 4, ms: 60 });
expect(alvoDoDegrau(false, false)).toEqual({ y: 0, ms: 120 });
expect(alvoDoDegrau(true, true)).toEqual({ y: 4, ms: 0 });
expect(alvoDoDegrau(false, true)).toEqual({ y: 0, ms: 0 });
```

- [ ] **Step 2:** `npx jest src/tema/__tests__/degrau.test.ts` → FAIL (módulo não existe).
- [ ] **Step 3:** implementar (canal × (1 − fração), arredondado).
- [ ] **Step 4:** mesmo comando → PASS.
- [ ] **Step 5:** commit `feat: contas do degrau dos botões`.

### Task 2: Componente `Degrau`, `Botao` e `Opcao`

**Files:**

- Create: `src/componentes/Degrau.tsx`
- Modify: `src/componentes/Botao.tsx`, `src/componentes/Opcao.tsx`

**Interfaces:**

- Consumes: `degrau`, `escurecer`, `alvoDoDegrau`.
- Produces: `Degrau({ corDoDegrau, raio, afundado, style, children })`, onde `afundado: SharedValue<number>`
  (0 ou 1 é a posição pedida; o `Degrau` anima `translateY` da face com `alvoDoDegrau`);
  `useDegrau(): { afundado; afundar(): void; soltar(): void }` (lê `useReducedMotion`).
  A camada escura fica em `position: absolute`, de `top: degrau.altura` até o fim, com o mesmo raio; a face
  ocupa a altura menos `degrau.altura` (`marginBottom: degrau.altura`).

- [ ] **Step 1:** teste puro já cobre as contas; o comportamento visual é verificado no E2E (Step 4).
- [ ] **Step 2:** `Botao`: primário e secundário dentro de `Degrau` com `escurecer(cor.luz, 0.35)`; `onPressIn`
      chama `afundar()` (além de vibração e som), `onPressOut` chama `soltar()`; a escala sai. O halo
      fica na face. Terciário e desabilitado sem `Degrau`.
- [ ] **Step 3:** `Opcao`: `borderBottomWidth` passa a 2; a face fica dentro de `Degrau` com
      `escurecer(v.borda, 0.35)`; `apertada` (escala) sai; `deslocamento` e `escala` (acerto/erro)
      continuam no `Animated.View` de fora. Desabilitada não afunda.
- [ ] **Step 4: E2E web** (Playwright, `/laboratorio` ou uma lição): com `mouse.down()` sobre o botão
      primário, a face desce 4 px (bounding box do texto, y + 4) e o tamanho do botão não muda; com
      `mouse.up()`, volta. O mesmo numa opção. Capturas antes/durante.
- [ ] **Step 5:** `npx jest`, `npx tsc --noEmit`, `npx expo lint` verdes; commit `feat: botões e opções afundam no degrau`.

### Task 3: Fichas

**Files:**

- Modify: `src/componentes/questoes/comum.tsx`, `src/componentes/questoes/Arrastar.tsx`

**Interfaces:**

- Consumes: `Degrau`, `useDegrau`.
- Produces: `ToqueDaFicha` (contexto, `SharedValue<number> | null`, padrão null), fornecido pelo `Arrastavel`.

- [ ] **Step 1:** `Ficha` dentro de `Degrau` com `escurecer(v.borda, 0.35)` e `borderBottomWidth: 2`; usa
      o `afundado` do contexto, ou um valor parado em 0 quando não há contexto (fantasma, ficha solta).
- [ ] **Step 2:** `Arrastavel` fornece o contexto: o `onBegin` do pan põe 1 (se não desabilitado); o
      `onFinalize` do pan e do toque põe 0; o `onActivate` do pan também põe 0 (a original some e o
      fantasma não afunda).
- [ ] **Step 3: E2E web** numa questão de montagem: `mouse.down()` numa ficha desce a face 4 px; soltar
      volta; arrastar e soltar fora devolve a ficha sem ficar afundada.
- [ ] **Step 4:** jest, tsc, lint, prettier verdes; commit `feat: fichas afundam no degrau`.
