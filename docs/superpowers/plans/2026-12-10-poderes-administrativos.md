# Poderes administrativos Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Pôr no app o quinto módulo de Direito Administrativo, "Poderes administrativos" (`da-poderes`), em duas camadas: lei conferida por teste, doutrina e jurisprudência marcadas e listadas no doc 21.

**Architecture:** A conferência passa a tratar `jurisprudencia:<tema>` como trata `doutrina:<tema>` (marca sem texto de lei). O CTN entra como mais uma lei da Câmara (`5172:`). O rascunho é gerado pelo gerador Python do scratchpad e conferido pelos testes de `administrativo.test.ts`; `listar-doutrina.mts` ganha uma seção "Jurisprudência" por módulo.

**Tech Stack:** Expo SDK 58, TypeScript, Jest (jest-expo), Node 22 (`.mts`), Python 3 (gerador no scratchpad), Playwright a 390 px.

**Spec:** `docs/superpowers/specs/2026-12-10-poderes-administrativos-design.md`

## Global Constraints

- Módulo `da-poderes`, nome "Poderes administrativos", matéria `administrativo`, incidência 0,12 (hipótese), em `modulosEmRevisao`, quinto na trilha (depois de `da-atos`).
- Partes, nesta ordem: "Vinculado, discricionário e abuso de poder"; "Hierárquico"; "Disciplinar"; "Regulamentar"; "Poder de polícia: conceito e atributos"; "Poder de polícia: ciclo e delegação".
- Cada parte: 8 a 12 questões, ≥ 3 de nível ≤ 2, ≥ 3 tipos. Farol: 10 a 14 questões, todas de nível ≥ 3. Explicações ≤ 240 caracteres.
- Prefixos da base: `cf:`, `8112:`, `9784:`, `5172:`, `doutrina:<tema>`, `jurisprudencia:<tema>`.
- Questão só de doutrina ou jurisprudência não cita trecho entre aspas e não é lacuna de lei. Fala de personagem com travessão.
- CTN: `https://www2.camara.leg.br/legin/fed/lei/1960-1969/lei-5172-25-outubro-1966-358971-normaatualizada-pl.html`.
- Jurisprudência só com tese firmada: delegação do poder de polícia a pessoa jurídica de direito privado da administração indireta (STF, Tema 532, RE 633.782). Dúvidas no doc 20.
- Nada de rede nos testes.

## Review Focus

1. Chave `jurisprudencia:` sem tema é problema, como `doutrina:`. Teste na Tarefa 1.
2. Lacuna cuja base é só `jurisprudencia:` falha na conferência (não há lei para reproduzir). Teste na Tarefa 1.
3. Questão com `jurisprudencia:` aparece no doc 21 dentro da seção "Jurisprudência" do seu módulo, não só em qualquer lugar. Teste na Tarefa 3.
4. Chave `5172:` que não está em `lei-5172.json` reprova o rascunho. Coberto pela conferência existente com a referência nova na Tarefa 3.
5. Questão de poder de polícia que diga que a delegação a particular inclui a fase de legislação ou a sanção sem lei passa na conferência (é doutrina). Coberto pela revisão do fundador no doc 21; nenhum teste.

---

### Task 1: Marca `jurisprudencia:` na conferência

**Files:**

- Modify: `src/conteudo/conferencia.ts` (laço da base)
- Test: `src/conteudo/__tests__/conferencia.test.ts` (novo `describe('conferirQuestao: questões de jurisprudência')`)

**Interfaces:**

- Produces: `conferirQuestao` aceita `jurisprudencia:<tema>` sem texto de lei; tema vazio dá `"jurisprudencia sem tema"`.

- [ ] **Step 1: Write the failing tests**
  - `base: ['jurisprudencia:tema-532']`, `certoErrado` → `[]`;
  - `base: ['jurisprudencia:']` → `[expect.stringContaining('jurisprudencia sem tema')]`;
  - `lacunaLei` com `base: ['jurisprudencia:tema-532']`, texto `'A delegação é ___.'`, opções `['possível','vedada']`, correta 0 → um problema com "não reproduz a lei";
  - `base: ['jurisprudencia:tema-532']` com explicação citando entre aspas 4+ palavras → problema "não está na lei".
- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/conferencia.test.ts` — Expected: FAIL (a chave cai em "lei desconhecida").
- [ ] **Step 3: Implement** com uma lista `MARCAS_SEM_LEI = ['doutrina', 'jurisprudencia']`; a mensagem do tema vazio é `` `a base cita ${chave}: ${marca} sem tema` ``.
- [ ] **Step 4: Run** o mesmo comando — Expected: PASS. Depois `npx jest` inteiro verde.
- [ ] **Step 5: Commit** "Conferência: marca jurisprudencia:<tema>".

### Task 2: CTN e dispositivos novos nas referências

**Files:**

- Modify: `src/conteudo/referencias/camara.ts` (`LeiDaCamara`, `DECISOES_CONHECIDAS['5172'] = {}`), `scripts/extrair-lei.mts` (`PAGINAS['5172']`)
- Create: `src/conteudo/referencias/lei-5172.json`
- Modify: `src/conteudo/referencias/constituicao.json`, `src/conteudo/referencias/lei-8112.json`
- Test: `src/conteudo/referencias/__tests__/camara.test.ts`

**Interfaces:**

- Produces: `lei-5172.json` com `art78.caput`, `art78.pu`; `constituicao.json` com `art84.IV`, `art84.VI`, `art84.VI.a`, `art84.VI.b`, `art49.V`; `lei-8112.json` com `art127.*`, `art141.*`, `art143.caput`.

- [ ] **Step 1: Write the failing test** `lerDispositivo('5172', 'art78.caput', 'Considera-se poder de polícia …')` → `{ texto, situacao: 'vigente' }`.
- [ ] **Step 2: Run** `npx jest src/conteudo/referencias` — Expected: FAIL (tipo/entrada `5172` ausente; `tsc` também acusa).
- [ ] **Step 3: Implement** o tipo e a entrada; rodar `node scripts/extrair-lei.mts 5172 art78.caput art78.pu`, `node scripts/extrair-constituicao.mts art84.IV art84.VI art84.VI.a art84.VI.b art49.V` e `node scripts/extrair-lei.mts 8112 <chaves>`. Conferir à mão que o texto do art. 78 começa por "Considera-se poder de polícia" e que o parágrafo único fala em "limites da lei aplicável".
- [ ] **Step 4: Run** `npx jest src/conteudo/referencias && npx tsc --noEmit` — Expected: PASS, sem erros.
- [ ] **Step 5: Commit** "Referências: CTN art. 78, CF arts. 84 e 49, Lei 8.112 arts. 127 a 143".

### Task 3: Rascunho `da-poderes` e doc 21 com jurisprudência

**Files:**

- Create: `scratchpad/gerar/da_poderes.py` (fora do repositório); `src/conteudo/rascunhos/da-poderes.json` (gerado)
- Modify: `scratchpad/gerar/dc_comum.py` (`_LEIS` com `5172`; `de_lei`/`checar` pulam `jurisprudencia:` e exigem tema)
- Modify: `scripts/listar-doutrina.mts`; regenerar `docs/21-doutrina-para-revisar.md` (prettier)
- Test: `src/conteudo/__tests__/administrativo.test.ts`

**Interfaces:**

- Consumes: Tarefa 1 (marca), Tarefa 2 (`lei-5172.json` e dispositivos).
- Produces: `da-poderes.json` com 6 partes + farol; no doc 21, para cada módulo, uma seção `### Jurisprudência` com toda questão cuja base tem `jurisprudencia:`, no formato `- [ ] \`<id>\` (temas): pergunta`; essas questões não se repetem nas seções de parte.

- [ ] **Step 1: Write the failing tests** em `administrativo.test.ts`:
  - referências com `'5172': lei5172`; regex do prefixo `/^(cf|8112|8429|14133|9784|5172|doutrina|jurisprudencia):/`;
  - o teste do doc 21 passa a cobrir `doutrina:` ou `jurisprudencia:`;
  - novo `it.each`: "toda questão de jurisprudência está na seção Jurisprudência do seu módulo" — recorta o doc 21 do cabeçalho ``(`<id>`)`` até o próximo `\n## `, depois de `### Jurisprudência`, e exige cada id ali;
  - `materias.test.ts`: ordem `['da-lei-8112','da-improbidade','da-licitacoes','da-atos','da-poderes']` (fica para a Tarefa 4; aqui só o rascunho).
- [ ] **Step 2: Gerar o rascunho** com `python3 -I da_poderes.py` (as asserções do gerador: regras do módulo, citações na lei, tema nas marcas) e rodar `npx jest src/conteudo/__tests__/administrativo.test.ts` — Expected: FAIL só no teste da seção Jurisprudência (e no do doc 21) para `da-poderes`.
- [ ] **Step 3: Implement** a seção em `listar-doutrina.mts`, rodar `node scripts/listar-doutrina.mts && npx prettier --write docs/21-doutrina-para-revisar.md`.
- [ ] **Step 4: Run** `npx jest` — Expected: tudo verde.
- [ ] **Step 5: Commit** "Administrativo: rascunho Poderes administrativos e jurisprudência no doc 21".

### Task 4: Módulo no app, documentos e verificação

**Files:**

- Modify: `src/conteudo/administrativo.ts` (`moduloPoderes`, `trilhaDeAdministrativo`), `src/conteudo/trilha.ts` (`modulosEmRevisao`), `src/conteudo/__tests__/materias.test.ts`
- Modify: `docs/20-*.md` (seção do módulo, dúvidas novas), `docs/17-*.md`, `LEIA-ME`

**Interfaces:**

- Consumes: `da-poderes.json` da Tarefa 3.

- [ ] **Step 1: Write the failing test**: ordem em `materias.test.ts` com `'da-poderes'` no fim.
- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/materias.test.ts` — Expected: FAIL.
- [ ] **Step 3: Implement** a ligação, como `moduloAtos`; documentos.
- [ ] **Step 4: Run** `npx jest`, `npx tsc --noEmit`, `npx expo lint`, `npx expo export -p web` — Expected: tudo verde. E2E (`scratchpad/render/poderes.js`, copiado de `atos.js`, com `moduloAtual='da-poderes'`): faixa "Direito Administrativo · Módulo 5", parte 1 inteira certa pelo gabarito, cartões `da-` na revisão, console sem erros.
- [ ] **Step 5: Commit** "Administrativo: módulo Poderes administrativos (em revisão)" e push para `claude/poderes-administrativos`.
