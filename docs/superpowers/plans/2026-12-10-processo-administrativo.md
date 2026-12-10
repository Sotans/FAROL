# Processo administrativo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Pôr no app o sexto módulo de Direito Administrativo, "Processo administrativo (Lei 9.784)" (`da-processo`), quase todo conferido contra a letra da Lei 9.784.

**Architecture:** Nenhum código novo de conferência: a marca `jurisprudencia:` e a seção do doc 21 já existem. O trabalho é extrair os dispositivos que faltam da 9.784, gerar o rascunho com o gerador Python do scratchpad (`da_processo.py`) e ligá-lo à trilha.

**Tech Stack:** Expo SDK 58, TypeScript, Jest, Node 22 (`.mts`), Python 3 (gerador), Playwright a 390 px.

**Spec:** `docs/superpowers/specs/2026-12-10-processo-administrativo-design.md`

## Global Constraints

- Id `da-processo`, nome "Processo administrativo (Lei 9.784)", matéria `administrativo`, incidência 0,12 (hipótese), em `modulosEmRevisao`, sexto na trilha (depois de `da-poderes`).
- Partes, nesta ordem: "Abrangência e princípios"; "Administrados, início e interessados"; "Impedimento e suspeição"; "Forma, tempo, lugar e comunicação"; "Instrução e dever de decidir"; "Desistência, recurso e revisão"; "Prazos, sanções e prioridade".
- Arts. 11 a 17, 50 e 53 a 55 só no farol.
- Cada parte: 8 a 12 questões, ≥ 3 de nível ≤ 2, ≥ 3 tipos. Farol: 10 a 14, nível ≥ 3. Explicações ≤ 240 caracteres.
- Jurisprudência só SV 3, SV 5 e SV 21 (`jurisprudencia:sv-3`, `sv-5`, `sv-21`); sem citação entre aspas nessas questões.
- Prazos e números (10 dias, 30 dias, 5 dias úteis, três instâncias) cobrados de preferência por lacuna ou certo/errado com correção literal, que a conferência confere; em certo/errado e múltipla escolha, o número tem de estar no dispositivo da base.

## Review Focus

1. Número de prazo escrito em certo/errado ou múltipla escolha sem aspas não é conferido pela conferência; a pessoa aprenderia um prazo errado. Mitigação no gerador da Tarefa 1: toda questão com dígito ou número por extenso no texto tem na base um dispositivo cujo texto contém esse número.
2. Dispositivo da 9.784 revogado ou com decisão judicial usado como base: a conferência reprova. Coberto pelo teste existente.
3. Questão do farol que repete literalmente uma de Atos ou Poderes. Revisão final.
4. Súmula vinculante citada em questão sem a marca `jurisprudencia:`. Revisão final.
5. Lacuna com resposta errada que também reproduz a lei. Coberto pela conferência existente.

---

### Task 1: Rascunho `da-processo`

**Files:**

- Modify: `src/conteudo/referencias/lei-9784.json` (pelo extrator)
- Create: `scratchpad/gerar/da_processo.py` (fora do repositório); `src/conteudo/rascunhos/da-processo.json`
- Modify: `docs/21-doutrina-para-revisar.md` (regerado)
- Test: `src/conteudo/__tests__/administrativo.test.ts`

**Interfaces:**

- Produces: `da-processo.json`, 7 partes + farol, no formato dos outros `da-*`.

- [ ] **Step 1: Write the failing test** `it('existe o rascunho de Processo administrativo', () => expect(arquivos).toContain('da-processo.json'))`.
- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/administrativo.test.ts` — Expected: FAIL nesse teste.
- [ ] **Step 3: Implement**: `node scripts/extrair-lei.mts 9784 <chaves dos arts. 1º a 10, 18 a 49, 51, 52, 56 a 69-A>`; escrever `da_processo.py` com a checagem do Review Focus 1 (função `numeros_na_base(q)`); `python3 -I da_processo.py`; `node scripts/listar-doutrina.mts && npx prettier --write docs/21-doutrina-para-revisar.md`.
- [ ] **Step 4: Run** `npx jest` — Expected: tudo verde.
- [ ] **Step 5: Commit** "Administrativo: rascunho Processo administrativo".

### Task 2: Módulo no app, documentos e verificação

**Files:**

- Modify: `src/conteudo/administrativo.ts` (`moduloProcesso`), `src/conteudo/trilha.ts`, `src/conteudo/__tests__/materias.test.ts`
- Modify: `docs/20-mapa-direito-administrativo.md` (item 6, seção 4.4, dúvida 12), `docs/17-registro-de-design-e-questoes.md`

**Interfaces:**

- Consumes: `da-processo.json` da Tarefa 1.

- [ ] **Step 1: Write the failing test**: ordem em `materias.test.ts` com `'da-processo'` no fim; título "seis primeiros módulos".
- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/materias.test.ts` — Expected: FAIL.
- [ ] **Step 3: Implement** a ligação, como `moduloPoderes`; documentos.
- [ ] **Step 4: Run** `npx jest`, `npx tsc --noEmit`, `npx expo lint`, `npx expo export -p web` — Expected: verdes. E2E `scratchpad/render/processo.js` (de `poderes.js`, `moduloAtual='da-processo'`, "Módulo 6", título do módulo): parte 1 inteira certa, cartões `da-` na revisão, console sem erros.
- [ ] **Step 5: Commit** "Administrativo: módulo Processo administrativo (em revisão)" e push para `claude/processo-administrativo`.
