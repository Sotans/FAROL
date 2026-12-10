# Controle da administração Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Pôr no app o nono módulo de Direito Administrativo, "Controle da administração" (`da-controle`), em duas camadas: lei conferida (CF e Lei 9.784) e doutrina e jurisprudência listadas no doc 21.

**Architecture:** Sem norma nova no extrator: só mais chaves da CF (`extrair-constituicao.mts`). O rascunho vem do gerador Python do scratchpad (`da_controle.py`), com checagens próprias, e é ligado à trilha.

**Tech Stack:** Expo SDK 58, TypeScript, Jest, Node 22 (`.mts`), Python 3 (gerador), Playwright a 390 px.

**Spec:** `docs/superpowers/specs/2026-12-10-controle-administracao-design.md`

## Global Constraints

- Id `da-controle`, nome "Controle da administração", matéria `administrativo`, incidência 0,12 (hipótese), em `modulosEmRevisao`, nono na trilha (depois de `da-responsabilidade`).
- Partes, nesta ordem: "Conceito e classificações"; "Controle administrativo"; "Controle legislativo"; "Tribunal de Contas"; "Controle interno"; "Controle judicial".
- Cada parte: 8 a 12 questões, ≥ 3 de nível ≤ 2, ≥ 3 tipos. Farol: 10 a 14, nível ≥ 3. Explicações ≤ 240 caracteres.
- Lei na base só `cf:` (arts. 5º, 31, 49, 58, 70 a 75) e `9784:` (arts. 53 a 56 e 64). Leis 12.016 e 4.717 e classificações: `doutrina:`; Súmulas 473 e 346 e SV 3: `jurisprudencia:`.

## Review Focus

1. Questão que diga que o Judiciário revoga ato administrativo: teste novo em `administrativo.test.ts` reprova `/(judiciário|juiz)[^.]*revog/i` fora de afirmação marcada como errada (Tarefa 1).
2. Tribunal de Contas que "julga" as contas do Presidente: o gerador reprova `/julga[^.]*contas[^.]*Presidente/i` fora de afirmação falsa (Tarefa 1).
3. Prazo fora do texto da lei da base: checagem de números do gerador (Tarefa 1).
4. Tribunal de Contas tratado como subordinado ao Legislativo: revisão final.
5. Lacuna com resposta errada que também reproduz a lei: coberto pela conferência.

---

### Task 1: Referências e rascunho `da-controle`

**Files:**

- Modify: `src/conteudo/referencias/constituicao.json` (art. 31, 49.X, 58.p3, 70 a 75)
- Create: `scratchpad/gerar/da_controle.py`; `src/conteudo/rascunhos/da-controle.json`
- Modify: `docs/21-doutrina-para-revisar.md` (regerado)
- Test: `src/conteudo/__tests__/administrativo.test.ts` (`existe o rascunho de Controle da administração`; teste do Review Focus 1)

- [ ] **Step 1: Write the failing tests** (os dois acima).
- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/administrativo.test.ts` — Expected: FAIL só em "existe o rascunho".
- [ ] **Step 3: Implement**: extrair as chaves; gerador com as checagens; `python3 -I da_controle.py`; `node scripts/listar-doutrina.mts`; prettier.
- [ ] **Step 4: Run** `npx jest` — Expected: tudo verde.
- [ ] **Step 5: Commit** "Administrativo: rascunho Controle da administração".

### Task 2: Módulo no app, documentos e verificação

**Files:**

- Modify: `src/conteudo/administrativo.ts` (`moduloControle`), `src/conteudo/trilha.ts`, `src/conteudo/__tests__/materias.test.ts`, `docs/20-*.md` (item 9, seção 4.7, dúvida 15), `docs/17-*.md` ("nove de Administrativo")

- [ ] **Step 1: Write the failing test**: ordem com `'da-controle'`; "nove módulos do mapa".
- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/materias.test.ts` — Expected: FAIL.
- [ ] **Step 3: Implement** a ligação e os documentos.
- [ ] **Step 4: Run** `npx jest`, `npx tsc --noEmit`, `npx expo lint`, `npx expo export -p web` — verdes; E2E `controle.js` ("Módulo 9"): parte 1 inteira certa, cartões `da-`, console sem erros.
- [ ] **Step 5: Commit** "Administrativo: módulo Controle da administração (em revisão)" e push.
