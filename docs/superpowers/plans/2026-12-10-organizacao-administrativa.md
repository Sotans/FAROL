# Organização administrativa Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Pôr no app o sétimo módulo de Direito Administrativo, "Organização administrativa" (`da-organizacao`), em duas camadas: lei conferida (CF, Decreto-Lei 200, Lei 9.784) e doutrina listada no doc 21.

**Architecture:** O Decreto-Lei 200 entra como mais uma norma da Câmara (`dl200:`), com os incisos superados do art. 5º marcados em `DECISOES_CONHECIDAS` para que a conferência os recuse. O rascunho vem do gerador Python do scratchpad (`da_organizacao.py`) e é ligado à trilha.

**Tech Stack:** Expo SDK 58, TypeScript, Jest, Node 22 (`.mts`), Python 3 (gerador), Playwright a 390 px.

**Spec:** `docs/superpowers/specs/2026-12-10-organizacao-administrativa-design.md`

## Global Constraints

- Id `da-organizacao`, nome "Organização administrativa", matéria `administrativo`, incidência 0,12 (hipótese), em `modulosEmRevisao`, sétimo na trilha (depois de `da-processo`).
- Partes, nesta ordem: "Centralização, descentralização e desconcentração"; "Órgãos públicos"; "Administração direta e indireta"; "Autarquias"; "Fundações públicas"; "Empresas públicas e sociedades de economia mista".
- Cada parte: 8 a 12 questões, ≥ 3 de nível ≤ 2, ≥ 3 tipos. Farol: 10 a 14, nível ≥ 3. Explicações ≤ 240 caracteres.
- DL 200: URL `https://www2.camara.leg.br/legin/fed/declei/1960-1969/decreto-lei-200-25-fevereiro-1967-376033-normaatualizada-pe.html`; `dl200:art5.II` e `dl200:art5.III` não servem de base (superados pela CF, art. 37, XIX, e pela Lei 13.303).
- Nenhuma questão diz que empresa pública ou sociedade de economia mista é "criada por lei"; a lei autoriza a criação.
- O que vem da Lei 13.303 é doutrina (`doutrina:estatais`).

## Review Focus

1. Questão que usa `dl200:art5.II` ou `art5.III` como base: a conferência recusa (decisaoJudicial). Teste na Tarefa 1.
2. Questão que ensina "empresa pública criada por lei" em texto sem aspas: teste novo em `administrativo.test.ts` (Tarefa 2) reprova `/(empresa pública|economia mista)[^.]*criad[ao]s? por lei/i` fora de afirmação marcada como errada.
3. Fundação pública de direito público tratada como de direito privado sem ressalva: revisão final.
4. Autarquia descrita como subordinada ao ministério (em vez de vinculada): revisão final.
5. Lacuna com resposta errada que também reproduz a lei: coberto pela conferência.

---

### Task 1: Decreto-Lei 200 e dispositivos da Constituição

**Files:**

- Modify: `src/conteudo/referencias/camara.ts` (`LeiDaCamara` com `'dl200'`, `DECISOES_CONHECIDAS.dl200`), `scripts/extrair-lei.mts` (`PAGINAS.dl200`)
- Create: `src/conteudo/referencias/lei-dl200.json`
- Modify: `src/conteudo/referencias/constituicao.json`
- Test: `src/conteudo/referencias/__tests__/camara.test.ts`

**Interfaces:**

- Produces: `lei-dl200.json` com `art4.*`, `art5.I`, `art5.IV`, `art5.II`, `art5.III` (estes dois como `decisaoJudicial`); `constituicao.json` com `art173.p1`, `art173.p1.II`, `art173.p2`.

- [ ] **Step 1: Write the failing test**: `lerDispositivo('dl200', 'art5.II', 'Empresa Pública - ...')` → `situacao: 'decisaoJudicial'`; `lerDispositivo('dl200', 'art5.I', ...)` → `'vigente'`.
- [ ] **Step 2: Run** `npx jest src/conteudo/referencias` — Expected: FAIL.
- [ ] **Step 3: Implement** o tipo, a lista (motivo: "Superado pela CF, art. 37, XIX (EC 19/1998), e pela Lei 13.303/2016: a lei autoriza a criação") e a página; extrair com `node scripts/extrair-lei.mts dl200 <chaves>` e `node scripts/extrair-constituicao.mts art173.p1 art173.p1.II art173.p2`.
- [ ] **Step 4: Run** `npx jest src/conteudo/referencias && npx tsc --noEmit` — Expected: PASS.
- [ ] **Step 5: Commit** "Referências: Decreto-Lei 200 e CF, art. 173".

### Task 2: Rascunho `da-organizacao`

**Files:**

- Create: `scratchpad/gerar/da_organizacao.py`; `src/conteudo/rascunhos/da-organizacao.json`
- Modify: `scratchpad/gerar/dc_comum.py` (`_LEIS['dl200']`); `docs/21-doutrina-para-revisar.md` (regerado)
- Test: `src/conteudo/__tests__/administrativo.test.ts` (referência `dl200`, regex de prefixo com `dl200`, teste do Review Focus 2, `existe o rascunho de Organização administrativa`)

**Interfaces:**

- Consumes: Tarefa 1.
- Produces: `da-organizacao.json`, 6 partes + farol.

- [ ] **Step 1: Write the failing tests** (os quatro acima).
- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/administrativo.test.ts` — Expected: FAIL em "existe o rascunho".
- [ ] **Step 3: Implement**: gerador, `python3 -I da_organizacao.py`, `node scripts/listar-doutrina.mts`, prettier.
- [ ] **Step 4: Run** `npx jest` — Expected: tudo verde.
- [ ] **Step 5: Commit** "Administrativo: rascunho Organização administrativa".

### Task 3: Módulo no app, documentos e verificação

**Files:**

- Modify: `src/conteudo/administrativo.ts` (`moduloOrganizacao`), `src/conteudo/trilha.ts`, `src/conteudo/__tests__/materias.test.ts`, `docs/20-*.md` (item 7, seção 4.5, dúvida 13), `docs/17-*.md`, `src/conteudo/rascunhos/LEIA-ME.md` (prefixo `dl200:`)

- [ ] **Step 1: Write the failing test**: ordem com `'da-organizacao'`; "sete primeiros módulos".
- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/materias.test.ts` — Expected: FAIL.
- [ ] **Step 3: Implement** a ligação e os documentos.
- [ ] **Step 4: Run** `npx jest`, `npx tsc --noEmit`, `npx expo lint`, `npx expo export -p web` — verdes; E2E `organizacao.js` ("Módulo 7"): parte 1 inteira certa, cartões `da-`, console sem erros.
- [ ] **Step 5: Commit** "Administrativo: módulo Organização administrativa (em revisão)" e push.
