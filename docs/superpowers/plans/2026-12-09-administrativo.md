# Direito Administrativo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Pôr Direito Administrativo no app com um mapa (doc 20) e dois módulos em revisão (Lei 8.112 e Improbidade), cada questão conferida por teste contra o texto oficial das leis guardado no repositório.

**Architecture:** Funções puras em `src/conteudo/referencias/camara.ts` quebram o texto atualizado da Câmara em dispositivos e leem a situação pelas notas e por uma lista de decisões conhecidas do STF. Um script rodado à mão (`scripts/extrair-lei.mts`) grava `lei-8112.json` e `lei-8429.json`. A conferência de `conferencia.ts` passa a aceitar várias referências por prefixo (`cf:`, `8112:`, `8429:`), sem mudar os rascunhos `dc-*`.

**Tech Stack:** Expo SDK 58, TypeScript, Jest (jest-expo), Node 22 (`.mts` com remoção de tipos), Playwright para a verificação no navegador.

**Spec:** `docs/superpowers/specs/2026-12-09-administrativo-design.md`

## Global Constraints

- Módulos: 3 a 8 partes; 8 a 12 questões por parte; ≥ 3 questões de nível ≤ 2 e ≥ 3 tipos por parte; farol de 10 a 14 questões de nível ≥ 3; explicações de até 240 caracteres; `carregarRascunho` sem problemas.
- Ids novos: `da-lei-8112` ("Servidor público (Lei 8.112)") e `da-improbidade` ("Improbidade administrativa"), matéria `administrativo`.
- Catálogo: id `administrativo`, nome "Direito Administrativo", nome curto "Administrativo", depois de Constitucional.
- Fonte: páginas "norma atualizada" da Câmara:
  - 8.112: `https://www2.camara.leg.br/legin/fed/lei/1990/lei-8112-11-dezembro-1990-322161-normaatualizada-pl.html`
  - 8.429: `https://www2.camara.leg.br/legin/fed/lei/1992/lei-8429-2-junho-1992-357452-normaatualizada-pl.html`
- Nada de rede nos testes.
- Chaves: formato de `constituicao.json`; artigo com letra vira `art17B`; parágrafo com letra `p6B`; parágrafo único `pu`. Nos rascunhos `da-*`, toda chave da `base` tem prefixo: `cf:`, `8112:` ou `8429:`.
- Aspas só para letra de lei; fala de personagem com travessão. Jurisprudência vai para `duvidas`.
- Nenhuma questão pode ensinar que a estabilidade vem em 24 meses (art. 20 da 8.112 × CF, art. 41).
- Conteúdo da IA em `modulosEmRevisao` até a conferência do fundador.

## Review Focus

1. Artigo ou parágrafo com letra (art. 17-B, § 6º-B) vira chave própria e não se mistura com o art. 17 ou o § 6º. Teste na Tarefa 1.
2. Dispositivo só com a nota "(Revogado pela Lei …)" fica `revogado`, mesmo sem texto. Teste na Tarefa 1.
3. Dispositivo da lista de decisões conhecidas (ADI 7236) fica `decisaoJudicial` mesmo sem nota na Câmara. Teste na Tarefa 1.
4. Chave sem prefixo em `dc-*` continua sendo a Constituição; prefixo desconhecido é problema. Teste na Tarefa 2.
5. Questão que liga estabilidade a 24 meses falha no teste dos rascunhos. Teste na Tarefa 5.

---

### Task 1: Ler o texto da Câmara

**Files:**

- Create: `src/conteudo/referencias/camara.ts`
- Create: `src/conteudo/referencias/__tests__/camara.test.ts`
- Modify: `src/conteudo/referencias/lei.ts` (tipo `ReferenciaDeLei`)

**Interfaces:**

- Consumes: `Situacao`, `Dispositivo` de `lei.ts`.
- Produces:
  - `type ReferenciaDeLei = { fonte: string; extraidoEm: string; atualizadoAte: string; dispositivos: Record<string, Dispositivo> }` (em `lei.ts`);
  - `dispositivosDaPagina(html: string): Record<string, string>` — chave → texto bruto com as notas;
  - `situacaoPelasNotas(bruto: string): Situacao`;
  - `textoSemNotas(bruto: string): string`;
  - `atualizadoAte(html: string): string` — a lei mais recente das notas, como "Lei nº 15.269, de 24/11/2025";
  - `DECISOES_CONHECIDAS: Record<'8112' | '8429', Record<string, string>>` — chave → decisão e fonte;
  - `lerDispositivo(lei: '8112' | '8429', chave: string, bruto: string): Dispositivo`, que aplica a lista antes das notas.

- [ ] **Step 1: Write the failing tests** em `camara.test.ts`, com um HTML pequeno no próprio teste, no formato da Câmara (`<p>` por dispositivo, notas entre parênteses):
  - `dispositivosDaPagina` dá `art132.caput`, `art132.I`, `art142.p1`, `art1.pu`, `art9.I.a`;
  - `'Art. 17-B'` dá `art17B.caput` e `'§ 6º-B'` dentro do art. 17 dá `art17.p6B`, sem mexer em `art17.caput` nem `art17.p6`;
  - `situacaoPelasNotas('§ 1º (Revogado pela Lei nº 14.230, de 25/10/2021)')` → `'revogado'`;
  - `situacaoPelasNotas('texto (Vide ADIs nºs 7.042 e 7.043/2021 )')` → `'decisaoJudicial'`;
  - `situacaoPelasNotas('texto (Parágrafo acrescido pela Lei nº 14.230, de 25/10/2021)')` → `'vigente'`;
  - `textoSemNotas` tira `(“Caput” do artigo com redação dada pela …)`, `(Inciso acrescido …)`, `(Vide …)` e o espaço antes da pontuação;
  - `lerDispositivo('8429', 'art12.p1', 'texto sem nota')` → `situacao: 'decisaoJudicial'`;
  - `atualizadoAte` devolve a lei de data mais recente entre as citadas.
- [ ] **Step 2: Run** `npx jest src/conteudo/referencias` — Expected: FAIL, módulo `camara` não existe.
- [ ] **Step 3: Implement.** A página vem em UTF-8. Tirar as tags por parágrafo, decodificar entidades e reconhecer o começo de cada linha: `Art. N[º][-X].`, `§ Nº[-X]`, `Parágrafo único`, inciso romano seguido de `-`, alínea `x)`. O contexto (artigo, parágrafo, inciso atuais) define a chave. Notas: parênteses com "redação dada", "acrescid", "incluíd", "revogad", "renumerad", "vide" (sem diferenciar maiúsculas). `DECISOES_CONHECIDAS['8429']`: `art1.p8`, `art12.p1`, `art12.p10`, `art17B.p3`, `art21.p4`, `art23C.caput`, cada um com `'ADI 7236 (liminar de 27/12/2022): conferir com o fundador'`. `DECISOES_CONHECIDAS['8112']` começa vazia.
- [ ] **Step 4: Run** `npx jest src/conteudo/referencias` — Expected: PASS.
- [ ] **Step 5: Commit** `Referência de leis: texto da Câmara em dispositivos`.

### Task 2: Conferência com várias leis

**Files:**

- Modify: `src/conteudo/conferencia.ts`, `src/conteudo/__tests__/conferencia.test.ts`

**Interfaces:**

- Consumes: `ReferenciaDeLei` (Tarefa 1), `Referencia`.
- Produces: `type Referencias = Record<string, { dispositivos: Record<string, Dispositivo> }>`; `conferirQuestao(q, ref: { dispositivos: … } | Referencias, onde: string): string[]`. Com uma referência só, chave sem prefixo é dela. Com `Referencias`, `prefixo:chave` busca em `ref[prefixo]` e chave sem prefixo busca em `ref.cf`.

- [ ] **Step 1: Write the failing tests:**
  - `'8429:art9.caput'` com `{ cf, '8429': … }` acha o dispositivo da 8.429;
  - `'art5.XI'` sem prefixo com `{ cf, … }` acha na Constituição;
  - `'9999:art1.caput'` dá um problema com "lei desconhecida";
  - citação entre aspas que está na 8.429 passa quando a `base` mistura `cf:` e `8429:`;
  - os testes antigos, que passam uma referência só, continuam passando.
- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/conferencia.test.ts` — Expected: FAIL nos casos com prefixo.
- [ ] **Step 3: Implement** a resolução de chave numa função `acharDispositivo(chave, ref)`. Uma referência só é reconhecida por ter `dispositivos`.
- [ ] **Step 4: Run** `npx jest` — Expected: PASS, inclusive `constitucional.test.ts`.
- [ ] **Step 5: Commit** `Conferência: base com várias leis por prefixo`.

### Task 3: Mapa de Direito Administrativo (doc 20)

**Files:**

- Create: `docs/20-mapa-direito-administrativo.md`

- [ ] **Step 1: Pesquisar** fontes públicas (análises de cursinhos e editais de INSS, TRTs, TJs, PF/PRF), numeradas F1, F2…
- [ ] **Step 2: Escrever** o doc no esqueleto do doc 19:
  1. fontes;
  2. temas × carreiras com "dado" ou "hipótese";
  3. ordem dos módulos da matéria inteira;
  4. partes dos módulos `da-lei-8112` e `da-improbidade`, cada parte com as chaves com prefixo que cobre e os tipos;
  5. dúvidas, incluindo a lista de `DECISOES_CONHECIDAS`, o art. 20 da 8.112 × CF art. 41, a falta de questões de Administrativo no diagnóstico e o `atualizadoAte` das duas páginas.

  A grade de associação não entra (mesma razão de Constitucional).

- [ ] **Step 3: Commit** `Doc 20: mapa de Direito Administrativo`.

### Task 4: Script e referências das duas leis

**Files:**

- Create: `scripts/extrair-lei.mts`, `src/conteudo/referencias/lei-8112.json`, `src/conteudo/referencias/lei-8429.json`

**Interfaces:**

- Consumes: as funções da Tarefa 1.
- Produces: os dois JSON no formato `ReferenciaDeLei`, com todas as chaves sem prefixo que o doc 20 cita. Uso: `node scripts/extrair-lei.mts <8112|8429> <chaves…>`.

- [ ] **Step 1: Implement** o script: busca a página da lei, mescla as chaves já guardadas com as da linha de comando, falha listando as chaves que não achou, avisa as não vigentes e grava `fonte`, `extraidoEm`, `atualizadoAte` e `dispositivos`.
- [ ] **Step 2: Run** o script para as chaves do doc 20 das duas leis. Expected: nenhuma chave faltando. Os avisos de não vigente batem com a lista de decisões e com os revogados.
- [ ] **Step 3: Conferir à mão** 5 dispositivos de cada lei contra a página: o texto sem notas, palavra por palavra.
- [ ] **Step 4: Run** `npx jest && npx tsc --noEmit` — Expected: PASS.
- [ ] **Step 5: Commit** `Referências oficiais: Lei 8.112 e Lei 8.429`.

### Task 5: Módulo Servidor público (Lei 8.112) e Administrativo no catálogo

**Files:**

- Create: `src/conteudo/rascunhos/da-lei-8112.json`, `src/conteudo/administrativo.ts`, `src/conteudo/__tests__/administrativo.test.ts`
- Modify: `src/conteudo/materias.ts`, `src/conteudo/trilha.ts`, `src/conteudo/__tests__/materias.test.ts`

**Interfaces:**

- Consumes: `conferirQuestao` com `Referencias` (Tarefa 2), os JSON da Tarefa 4 e `constituicao.json`.
- Produces: `moduloLei8112`, `trilhaDeAdministrativo: readonly Modulo[]`.

- [ ] **Step 1: Write the failing tests:**
  - `materias.test.ts`: as matérias com módulos, na ordem do catálogo, terminam em `administrativo`; trocar para Administrativo sem progresso abre `da-lei-8112`;
  - `administrativo.test.ts`, com um `it.each` por rascunho `da-*`:
    - toda questão bate com a lei (`conferirQuestao` com `{ cf, '8112', '8429' }`);
    - toda chave da `base` tem prefixo;
    - nenhum campo de texto liga estabilidade a 24 meses (regex `/estáve|estabilidade/i` e `/24|vinte e quatro/` no mesmo campo);
    - passa em `carregarRascunho`.
- [ ] **Step 2: Run** `npx jest src/conteudo` — Expected: FAIL (catálogo e rascunho faltando).
- [ ] **Step 3: Escrever** `da-lei-8112.json` com as partes do doc 20 e um farol de 10 a 14, usando um gerador no scratchpad, como em Constitucional. Campos do módulo: `incidencia` (hipótese do doc 20), `banca`, `fontes`, `duvidas`. Ligar `administrativo.ts`, a entrada no catálogo e `modulosEmRevisao`.
- [ ] **Step 4: Run** `npx jest && npx tsc --noEmit && npx expo lint` — Expected: PASS.
- [ ] **Step 5: Commit** `Administrativo: módulo Servidor público, Lei 8.112 (em revisão)`.

### Task 6: Módulo Improbidade administrativa

**Files:**

- Create: `src/conteudo/rascunhos/da-improbidade.json`
- Modify: `src/conteudo/administrativo.ts`, `src/conteudo/trilha.ts`, `src/conteudo/__tests__/materias.test.ts`

- [ ] **Step 1: Write the failing test:** "Administrativo tem os dois módulos do mapa, na ordem" → `['da-lei-8112', 'da-improbidade']`.
- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/materias.test.ts` — Expected: FAIL.
- [ ] **Step 3: Escrever** `da-improbidade.json` pela redação da Lei 14.230/2021, sem nenhum dispositivo revogado ou da lista de decisões. Ligar `trilhaDeAdministrativo` e `modulosEmRevisao`.
- [ ] **Step 4: Run** `npx jest && npx tsc --noEmit && npx expo lint` — Expected: PASS.
- [ ] **Step 5: Commit** `Administrativo: módulo Improbidade administrativa (em revisão)`.

### Task 7: Verificação de ponta a ponta e registro

**Files:**

- Modify: `docs/17-registro-de-design-e-questoes.md`, `src/conteudo/rascunhos/LEIA-ME.md`

- [ ] **Step 1: Run** `npx jest && npx tsc --noEmit && npx expo lint && npx expo export -p web` — Expected: tudo limpo.
- [ ] **Step 2: No navegador**, com Playwright a 390 px:
  - trocar para Administrativo;
  - o seletor mostra "Administrativo" e o banner "Módulo 1";
  - fazer a parte 1 pelo gabarito e chegar à conclusão;
  - voltar a Português sem perder o progresso.

  Expected: tudo OK e nenhum erro no console.

- [ ] **Step 3: Atualizar:**
  - o LEIA-ME, com as referências de leis, os prefixos e `extrair-lei.mts`;
  - o doc 17, com a pendência 3 (Administrativo feito, em revisão) e uma pendência nova: questões de Administrativo no diagnóstico.
- [ ] **Step 4: Commit** `Registro: Direito Administrativo` e `git push -u origin claude/administrativo`.
