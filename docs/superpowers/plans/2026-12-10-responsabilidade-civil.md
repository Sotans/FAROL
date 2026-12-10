# Responsabilidade civil do Estado Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Pôr no app o oitavo módulo de Direito Administrativo, "Responsabilidade civil do Estado" (`da-responsabilidade`), em duas camadas: lei conferida (CF e Lei 8.112) e doutrina e jurisprudência listadas no doc 21.

**Architecture:** Sem norma nova no extrator: só mais chaves da CF (`extrair-constituicao.mts`) e da Lei 8.112 (`extrair-lei.mts 8112`). O rascunho vem do gerador Python do scratchpad (`da_responsabilidade.py`), com checagens próprias, e é ligado à trilha.

**Tech Stack:** Expo SDK 58, TypeScript, Jest, Node 22 (`.mts`), Python 3 (gerador), Playwright a 390 px.

**Spec:** `docs/superpowers/specs/2026-12-10-responsabilidade-civil-design.md`

## Global Constraints

- Id `da-responsabilidade`, nome "Responsabilidade civil do Estado", matéria `administrativo`, incidência 0,12 (hipótese), em `modulosEmRevisao`, oitavo na trilha (depois de `da-organizacao`).
- Partes, nesta ordem: "Teorias e evolução"; "Quem responde: o art. 37, § 6º"; "Excludentes e atenuantes"; "Omissão do Estado"; "Reparação, regresso e prescrição"; "Casos especiais".
- Cada parte: 8 a 12 questões, ≥ 3 de nível ≤ 2, ≥ 3 tipos. Farol: 10 a 14, nível ≥ 3. Explicações ≤ 240 caracteres.
- Lei na base só `cf:` (art. 37, § 6º; art. 5º, LXXV; art. 21, XXIII, "d") e `8112:` (arts. 121 a 126). Código Civil, Decreto 20.910 e teorias: `doutrina:`; teses do STF: `jurisprudencia:`.

## Review Focus

1. Questão que ensine risco integral como regra geral: teste novo em `administrativo.test.ts` reprova `/risco integral[^.]*regra geral|regra geral[^.]*risco integral/i` fora de afirmação marcada como errada (Tarefa 1).
2. Prazo de cinco anos atribuído à CF ou à Lei 8.112: o gerador reprova número fora do texto da lei da base (checagem de `da_processo.py`, Tarefa 1).
3. Questão que admita ação da vítima direto contra o agente como regra: revisão final (Tema 940).
4. Regresso sem dolo ou culpa: revisão final.
5. Lacuna com resposta errada que também reproduz a lei: coberto pela conferência.

---

### Task 1: Referências e rascunho `da-responsabilidade`

**Files:**

- Modify: `src/conteudo/referencias/constituicao.json` (`art5.LXXV`, `art21.XXIII`, `art21.XXIII.d`), `src/conteudo/referencias/lei-8112.json` (`art121.caput` a `art126.caput`, com parágrafos)
- Create: `scratchpad/gerar/da_responsabilidade.py`; `src/conteudo/rascunhos/da-responsabilidade.json`
- Modify: `docs/21-doutrina-para-revisar.md` (regerado)
- Test: `src/conteudo/__tests__/administrativo.test.ts` (`existe o rascunho de Responsabilidade civil do Estado`; teste do Review Focus 1)

- [ ] **Step 1: Write the failing tests** (os dois acima).
- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/administrativo.test.ts` — Expected: FAIL só em "existe o rascunho".
- [ ] **Step 3: Implement**: extrair as chaves; gerador com a checagem de números; `python3 -I da_responsabilidade.py`; `node scripts/listar-doutrina.mts`; prettier.
- [ ] **Step 4: Run** `npx jest` — Expected: tudo verde.
- [ ] **Step 5: Commit** "Administrativo: rascunho Responsabilidade civil do Estado".

### Task 2: Módulo no app, documentos e verificação

**Files:**

- Modify: `src/conteudo/administrativo.ts` (`moduloResponsabilidade`), `src/conteudo/trilha.ts`, `src/conteudo/__tests__/materias.test.ts`, `docs/20-*.md` (item 8, seção 4.6, dúvida 14), `docs/17-*.md` ("oito de Administrativo")

- [ ] **Step 1: Write the failing test**: ordem com `'da-responsabilidade'`; "oito primeiros módulos".
- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/materias.test.ts` — Expected: FAIL.
- [ ] **Step 3: Implement** a ligação e os documentos.
- [ ] **Step 4: Run** `npx jest`, `npx tsc --noEmit`, `npx expo lint`, `npx expo export -p web` — verdes; E2E `responsabilidade.js` ("Módulo 8"): parte 1 inteira certa, cartões `da-`, console sem erros.
- [ ] **Step 5: Commit** "Administrativo: módulo Responsabilidade civil do Estado (em revisão)" e push.
