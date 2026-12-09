# Direito Constitucional Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Pôr Direito Constitucional no app com um mapa (doc 19), dois módulos em revisão e um teste que confere cada questão contra o texto oficial da Constituição guardado no repositório.

**Architecture:** Um script (rodado à mão) lê a Constituição da API do Senado e grava `src/conteudo/referencias/constituicao.json` só com os dispositivos usados. Funções puras em `src/conteudo/referencias/lei.ts` (chaves, versão vigente, limpeza de texto) e `src/conteudo/conferencia.ts` (regras de conferência) são testadas no Jest. Os rascunhos `dc-*.json` trazem `base` em cada questão; `constitucional.test.ts` roda a conferência em todas elas.

**Tech Stack:** Expo SDK 58, TypeScript, Jest (jest-expo), Node 22 (script com remoção de tipos nativa: `node scripts/extrair-constituicao.ts`), Playwright para a verificação no navegador.

**Spec:** `docs/superpowers/specs/2026-12-09-constitucional-design.md`

## Global Constraints

- Módulos: 3 a 8 partes; 8 a 12 questões por parte; ≥ 3 questões de nível ≤ 2 e ≥ 3 tipos por parte; farol de 10 a 14 questões de nível ≥ 3; explicações de até 240 caracteres; `carregarRascunho` sem problemas.
- Ids novos começam com `dc-`: `dc-direitos-individuais` e `dc-administracao-publica`.
- Matéria no catálogo: id `constitucional`, nome "Direito Constitucional", nome curto "Constitucional", depois de Raciocínio Lógico.
- Fonte oficial: `https://normas.leg.br/api/public/normas?urn=urn:lex:br:federal:constituicao:1988-10-05;1988&&tipo_documento=maior-detalhe`. Nada de rede nos testes.
- Chaves da referência: `art<n>.caput`, `art<n>.<inciso romano>`, `art<n>.p<n>` (parágrafo), `art<n>.pu` (parágrafo único), alínea `art<n>.<inciso>.<letra>`, inciso de parágrafo `art<n>.p<n>.<romano>`.
- Aspas (“…” ou "…") só para texto de lei; fala de personagem usa travessão.
- Jurisprudência do STF não é base de questão; vai para `duvidas`.
- Tipos sem lugar nesta matéria: `regua`, `proporcao`, `tabelaVerdade`, `combinatoria`, `venn`.
- Conteúdo da IA fica em `modulosEmRevisao` até a conferência do fundador.

## Review Focus

1. Dispositivo com texto alterado por decisão do STF (`Court_Decision_Version`, ex.: art. 39, caput, ADI 2135): a referência marca a situação e a conferência recusa usá-lo sem decisão do fundador. Teste na Tarefa 1 e na Tarefa 2.
2. Dispositivo revogado (`Repeal_Version` ou `Suppression_Version` como versão mais recente): a conferência falha se uma questão o usa. Teste na Tarefa 2.
3. Lacuna em que uma opção errada também reproduz a lei (uma opção contida na outra, ou "e"/"ou"): a conferência falha. Teste na Tarefa 2.
4. Diferenças de forma que não são erro (maiúscula no começo, aspas tipográficas, espaço duplo, "§ 1º" vs "§1º"): a conferência aceita. Teste na Tarefa 2.
5. Constitucional entra no catálogo e o convite do diagnóstico aparece nessa trilha (`diagnosticoCobre('constitucional') === true`). Teste na Tarefa 4.

---

### Task 1: Referência oficial e script de extração

**Files:**

- Create: `src/conteudo/referencias/lei.ts`
- Create: `src/conteudo/referencias/__tests__/lei.test.ts`
- Create: `scripts/extrair-constituicao.ts`
- Create: `src/conteudo/referencias/constituicao.json`
- Modify: `tsconfig.json` (`"exclude": ["scripts"]`, porque o script importa `.ts` com extensão)

**Interfaces:**

- Produces:
  - `chaveParaUrn(chave: string): string`: `'art5.XI'` → `'art5_cpt_inc11'`; `'art5.caput'` → `'art5_cpt'`; `'art37.p6'` → `'art37_par6'`; `'art4.pu'` → `'art4_par1u'`; `'art37.XVI.a'` → `'art37_cpt_inc16_ali1'`; `'art41.p1.II'` → `'art41_par1_inc2'`. Chave fora do formato lança erro.
  - `type Versao = { legislationDate: string; legislationType: string; text?: string }`
  - `type Situacao = 'vigente' | 'revogado' | 'decisaoJudicial'`
  - `versaoVigente(versoes: Versao | Versao[]): { texto: string; situacao: Situacao; data: string }`: a versão de data mais recente; `Repeal_Version`, `Suppression_Version`, `Suppression_By_Moviment_Version` → `revogado`; `Court_Decision_Version` → `decisaoJudicial`; o resto → `vigente`.
  - `limparTexto(texto: string): string`: tira notas "(Redação dada por …)", "(Incluído pela …)", "(Vide …)", "Proposições em tramitação" e espaços repetidos.
  - `type Referencia = { fonte: string; extraidoEm: string; ultimaEmenda: number; dispositivos: Record<string, { texto: string; situacao: Situacao }> }`

- [ ] **Step 1: Write the failing tests** em `lei.test.ts`: cada exemplo de `chaveParaUrn` acima, mais `expect(() => chaveParaUrn('artigo 5')).toThrow()`; `versaoVigente` com duas versões (1988 Original e 1998 Text_Change) devolve a de 1998 com `situacao: 'vigente'`; com uma `Repeal_Version` mais recente devolve `'revogado'`; com uma `Court_Decision_Version` mais recente devolve `'decisaoJudicial'`; `limparTexto('a casa é asilo inviolável (Redação dada por Emenda Constitucional nº 19 de 04/06/1998)Proposições em tramitação')` → `'a casa é asilo inviolável'`.
- [ ] **Step 2: Run** `npx jest src/conteudo/referencias` — Expected: FAIL, módulo `../lei` não existe.
- [ ] **Step 3: Implement** `lei.ts` com só sintaxe apagável (sem `enum`, sem `namespace`), para o Node rodar o script direto.
- [ ] **Step 4: Run** `npx jest src/conteudo/referencias` — Expected: PASS.
- [ ] **Step 5: Write** `scripts/extrair-constituicao.ts`: baixa o JSON da API, percorre `hasPart` procurando `legislationIdentifier` que termina em `!<urn da chave>`, aplica `versaoVigente` e `limparTexto`, calcula `ultimaEmenda` (maior "Emenda Constitucional nº N" no texto inteiro) e grava `constituicao.json` com as chaves que já estão no arquivo mais as passadas na linha de comando, em ordem. Chave não encontrada: erro com o nome dela.
- [ ] **Step 6: Run** `node scripts/extrair-constituicao.ts art5.caput art5.XI art37.caput` — Expected: arquivo com 3 dispositivos, `ultimaEmenda` ≥ 142, `art5.XI` começando por "a casa é asilo inviolável do indivíduo".
- [ ] **Step 7: Run** `npx tsc --noEmit && npx expo lint` — Expected: limpos.
- [ ] **Step 8: Commit** `Referência oficial da Constituição e script de extração`.

### Task 2: Regras de conferência

**Files:**

- Create: `src/conteudo/conferencia.ts`
- Create: `src/conteudo/__tests__/conferencia.test.ts`

**Interfaces:**

- Consumes: `Referencia` (Tarefa 1).
- Produces:
  - `normalizar(texto: string): string`: minúsculas, aspas tipográficas → retas, `§1º` → `§ 1º`, espaços colapsados, sem pontuação final.
  - `conferirQuestao(q: Record<string, unknown>, ref: Referencia, onde: string): string[]`: lista de problemas, cada um começando por `onde` (ex.: `"dc-direitos-individuais p2-03"`).

Regras (spec 5.3):

1. `base` ausente ou vazia → problema; chave fora de `ref.dispositivos` → problema; dispositivo com `situacao` diferente de `vigente` → problema ("revogado" ou "alterado por decisão judicial; precisa de decisão do fundador").
2. `lacunaLei`: `texto` com `___` trocado por `opcoes[correta]` tem de estar (normalizado) dentro de algum dispositivo da `base`; trocado por qualquer outra opção, não pode estar.
3. Trechos entre aspas com ≥ 4 palavras em `enunciado`, `contexto`, `afirmacao`, `explicacao`, `armadilha`, `dica`, `texto` e `trechos` têm de estar dentro de algum dispositivo da `base`.
4. `certoErradoCorrige` com `literal: true`: `trechos` juntos por espaço, com `trechos[errado]` trocado por `correcao`, têm de estar dentro de algum dispositivo da `base`.

- [ ] **Step 1: Write the failing tests**, com uma referência de teste montada no próprio arquivo (dois dispositivos vigentes, um `revogado`, um `decisaoJudicial`). Um teste por regra, nos dois sentidos (passa e falha), mais os Review Focus 1 a 4:
  - lacuna certa passa; lacuna com palavra trocada falha;
  - lacuna em que a opção errada também bate (`opcoes: ['flagrante delito', 'flagrante']`) falha;
  - "§1º" na questão contra "§ 1º" na lei passa; maiúscula inicial e aspas “ ” passam;
  - citação entre aspas que não está na lei falha; fala com travessão não é conferida;
  - `base: ['art99.caput']` falha; base com dispositivo revogado falha; base com `decisaoJudicial` falha;
  - `certoErradoCorrige` com `literal: true` passa quando a correção reproduz a lei, e falha quando não.
- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/conferencia` — Expected: FAIL, módulo não existe.
- [ ] **Step 3: Implement** `conferencia.ts`.
- [ ] **Step 4: Run** `npx jest src/conteudo/__tests__/conferencia` — Expected: PASS.
- [ ] **Step 5: Commit** `Conferência das questões contra a letra da lei`.

### Task 3: Mapa de Direito Constitucional (doc 19)

**Files:**

- Create: `docs/19-mapa-direito-constitucional.md`

- [ ] **Step 1: Pesquisar** análises públicas de incidência (Gran, Estratégia, Ceisc, editais INSS, TRT/TJ, PF/PRF) e registrar como F1, F2… com link e o que cada uma traz.
- [ ] **Step 2: Escrever** o doc com o esqueleto do doc 18: 1. Fontes; 2. Temas × carreiras (Administrativo, Tribunais, Policial) com "dado"/"hipótese"; 3. Ordem dos módulos (6 a 8) com o critério; 4. Partes e tipos dos módulos `dc-direitos-individuais` e `dc-administracao-publica`, cada parte com as chaves de dispositivo que cobre; 5. Dúvidas para o fundador (incluindo a incidência como hipótese e qualquer dispositivo com `decisaoJudicial`).
- [ ] **Step 3: Rodar** `node scripts/extrair-constituicao.ts <todas as chaves das partes>` e conferir que nenhuma veio como `revogado`; as que vierem como `decisaoJudicial` (art. 39, caput, provavelmente) saem das partes e vão para as dúvidas.
- [ ] **Step 4: Commit** `Doc 19: mapa de Direito Constitucional` (doc e `constituicao.json`).

### Task 4: Módulo Direitos e garantias individuais e a matéria no catálogo

**Files:**

- Create: `src/conteudo/rascunhos/dc-direitos-individuais.json` (e o gerador em scratchpad, fora do repositório)
- Create: `src/conteudo/constitucional.ts`
- Create: `src/conteudo/__tests__/constitucional.test.ts`
- Modify: `src/conteudo/materias.ts` (entrada `constitucional`), `src/conteudo/trilha.ts` (`modulosEmRevisao`), `src/diagnostico/__tests__/cobertura.test.ts`, `src/conteudo/__tests__/materias.test.ts`

**Interfaces:**

- Consumes: `conferirQuestao`, `Referencia` (Tarefas 1 e 2); `carregarRascunho` (existente).
- Produces: `moduloDireitosIndividuais: Modulo`, `trilhaDeConstitucional: readonly Modulo[]` em `constitucional.ts`.

- [ ] **Step 1: Write the failing tests**:
  - `constitucional.test.ts`: para cada rascunho `dc-*.json` em `src/conteudo/rascunhos`, cada questão das partes e do farol passa por `conferirQuestao` e a lista de problemas é `[]`; e `carregarRascunho` não lança.
  - `cobertura.test.ts`: `expect(diagnosticoCobre('constitucional')).toBe(true)` (já passa; fixa o Review Focus 5).
  - `materias.test.ts`: `materias.map((m) => m.id)` é `['portugues', 'raciocinioLogico', 'constitucional']`; trocar para Constitucional sem progresso abre `'dc-direitos-individuais'`.
- [ ] **Step 2: Run** `npx jest src/conteudo src/diagnostico` — Expected: FAIL (sem rascunho `dc-*`, catálogo sem `constitucional`).
- [ ] **Step 3: Escrever o rascunho** com as partes do doc 19 e `incidencia` do mapa; `banca`, `fontes` (doc 19 e a URL da API) e `duvidas`. Tipos naturais: `lacunaLei`, `certoErrado`, `certoErradoCorrige`, `casoConcreto`, `classificar`, `associacao`, `multipla`. Toda questão com `base`.
- [ ] **Step 4: Implement** `constitucional.ts` (como `raciocinio.ts`), a entrada no catálogo e o id em `modulosEmRevisao`.
- [ ] **Step 5: Run** `npx jest` — Expected: PASS em tudo.
- [ ] **Step 6: Commit** `Constitucional: módulo Direitos e garantias individuais (em revisão)`.

### Task 5: Módulo Administração Pública

**Files:**

- Create: `src/conteudo/rascunhos/dc-administracao-publica.json`
- Modify: `src/conteudo/constitucional.ts`, `src/conteudo/trilha.ts`, `src/conteudo/referencias/constituicao.json` (via script)

**Interfaces:**

- Produces: `moduloAdministracaoPublica: Modulo`; `trilhaDeConstitucional = [moduloDireitosIndividuais, moduloAdministracaoPublica]`.

- [ ] **Step 1: Write the failing test** em `materias.test.ts`: `materias.find((m) => m.id === 'constitucional')!.modulos.map((m) => m.id)` é `['dc-direitos-individuais', 'dc-administracao-publica']`.
- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/materias` — Expected: FAIL.
- [ ] **Step 3: Escrever o rascunho** (mesmas regras da Tarefa 4), extrair as chaves novas com o script e registrar no módulo e em `modulosEmRevisao`.
- [ ] **Step 4: Run** `npx jest` — Expected: PASS, com a conferência cobrindo os dois rascunhos.
- [ ] **Step 5: Commit** `Constitucional: módulo Administração Pública (em revisão)`.

### Task 6: Verificação de ponta a ponta e registro

**Files:**

- Modify: `docs/17-registro-de-design-e-questoes.md`, `src/conteudo/rascunhos/LEIA-ME.md` (campo `base` e `literal`, regra das aspas)

- [ ] **Step 1: Run** `npx jest && npx tsc --noEmit && npx expo lint && npx expo export -p web` — Expected: tudo limpo.
- [ ] **Step 2: No navegador** (Playwright, 390 px): trocar para Constitucional; o banner mostra "Constitucional ▾ · Módulo 1"; o convite "Descobrir meu ponto de partida" aparece; fazer a parte 1 pelo gabarito do rascunho e chegar à conclusão; voltar a Português sem perder o progresso. Expected: todas as checagens OK e nenhum erro no console.
- [ ] **Step 3: Atualizar** o LEIA-ME e o doc 17 (pendência 3: Constitucional feito em revisão; próximo, Administrativo).
- [ ] **Step 4: Commit** `Registro: Direito Constitucional` e `git push -u origin claude/constitucional`.
