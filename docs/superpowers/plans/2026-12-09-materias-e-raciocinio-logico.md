# Matérias livres e Raciocínio Lógico: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** O app passa de uma trilha só (Português) para um catálogo de matérias com troca pelo banner da Trilha. Ganha dois módulos de Raciocínio Lógico, escritos como rascunhos em JSON, que usam os tipos novos de questão.

**Architecture:** O catálogo (`src/conteudo/materias.ts`) substitui a lista fixa `trilhaDePortugues` em todas as telas. O progresso continua por id de módulo, e `moduloAtual` (global) é a "última matéria estudada". O leitor de rascunhos aceita os 12 tipos novos e reaproveita as regras de `validar.ts`. O conteúdo novo é conferido por testes que refazem as contas.

**Tech Stack:** Expo SDK 58, Expo Router, React 19, TypeScript, Jest (jest-expo), Playwright para o fluxo no navegador.

**Spec:** `docs/superpowers/specs/2026-12-09-materias-e-raciocinio-logico-design.md`

## Global Constraints

- Branch `claude/raciocinio-logico` (empilhada sobre `claude/novos-tipos-de-questao`). Sem PR até o fundador pedir.
- Os ids `pt-virgula` e `pt-crase` não mudam. O estado salvo não ganha campo novo, então não há migração.
- Valores de `Modulo['materia']`: `'portugues' | 'raciocinioLogico' | 'constitucional' | 'administrativo'`.
- Cada módulo tem de 3 a 8 partes e um farol, e passa em `validarModulo`. A referência de tamanho é Vírgula: cerca de 9 questões por parte e 11 no farol.
- Cores só pelos tokens de `src/tema`. Âmbar só no próximo passo e nas conquistas. Alvos de toque de 48 px. Nenhum texto abaixo de 12 pt. Botões em Inter 700, em sentence case.
- Textos da interface em português, no tom do app: frases curtas e sem culpa.
- Antes de dar uma tarefa como pronta, rode `npx expo lint`, `npx tsc --noEmit` e `npx jest`.
- Depois de editar telas, reinicie o servidor web com `--clear`, porque o hot reload serve pedaços velhos.

## Review Focus

1. **Quem já estuda Português e abre o app atualizado** cai no mesmo módulo, com o mesmo progresso. Fica preso em `pt-virgula` ou `pt-crase` e não é levado para Raciocínio Lógico (Tarefa 2).
2. **`moduloAtual` com id que não existe mais** (estado antigo ou da nuvem) abre o 1º módulo de Português, sem erro (Tarefa 2).
3. **Trocar para a matéria em que a pessoa já está** não muda nada e não reinicia nada (Tarefa 2).
4. **Matéria com todos os faróis acesos:** a troca leva ao último módulo dela, e o botão da base não oferece "próximo módulo" de outra matéria (Tarefas 2 e 3).
5. **Revisão rápida com questões vencidas de duas matérias** mistura as duas e não quebra quando o id de uma questão aponta para um módulo removido (Tarefa 3).

---

### Task 1: Rascunhos aceitam os 12 tipos novos

**Files:**

- Modify: `src/conteudo/rascunho.ts`
- Modify: `src/conteudo/validar.ts` (exportar `problemasDaInterativa`)
- Modify: `src/conteudo/rascunhos/LEIA-ME.md`
- Test: `src/conteudo/__tests__/rascunho.test.ts`

**Interfaces:**

- Produces: `lerRascunho(json)`, com a mesma assinatura, aceitando os tipos `regua`, `proporcao`, `combinatoria`, `tabelaVerdade`, `venn`, `montarFrase`, `associacao`, `certoErradoCorrige`, `classificar`, `casoConcreto`, `lacunaLei` e `passoAPasso`. Também `carregarRascunho(json: unknown): Modulo`, movida de `trilha.ts` para `rascunho.ts` e exportada: lança `Error('Módulo inválido: …')`. `MATERIAS` passa a ter os 4 valores do Global Constraints.

- [ ] **Step 1: Write the failing tests** em `rascunho.test.ts`, no bloco `describe('tipos novos')`:
  - `it.each` sobre os 12 tipos, usando como base o objeto da questão de mesmo tipo em `questoesDeDemonstracao`, sem `id` e sem `modo`, dentro de um rascunho mínimo de 3 partes. Espera `problemas` igual a `[]`. A questão lida tem `tipo` igual, `modo: 'confirmar'` e `id` no padrão `<modulo>-p1-01`.
  - `regua` com `correta: 62` e `passo: 5` → problemas contém `partes[0].questoes[0]`.
  - `casoConcreto` sem `contexto` → problema `falta "contexto"`.
  - `lacunaLei` com `texto` sem `___` → problema que cita `___`.
  - `passoAPasso` sem `passos` → problema `falta "passos"`.
  - `materia: 'raciocinioLogico'` é aceita, e `materia: 'matematica'` é recusada.

- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/rascunho.test.ts`. Expected: FAIL com `tipo "regua" desconhecido`.

- [ ] **Step 3: Implement.**
  - Os 9 interativos: depois das checagens comuns (`nivel`, `explicacao`, `dica`, `enunciado`), monte `{ ...bruta, id, modo: 'confirmar' }` como `QuestaoInterativa` e passe por `problemasDaInterativa`, prefixando cada problema com `onde`.
  - `casoConcreto`, `lacunaLei` e `passoAPasso`: siga o caminho de `multipla`, exigindo `opcoes` e `correta`, e mais o campo próprio de cada um: `contexto`; `texto` contendo `___`; `passos` (lista de textos). Em `passoAPasso`, `resultados` é opcional e, quando existir, tem o mesmo tamanho de `opcoes`.
  - O `modo` é sempre `'confirmar'` para os 12.

- [ ] **Step 4: Run** `npx jest src/conteudo`. Expected: PASS, incluindo `rascunhos.test.ts` com `pt-virgula.json`.

- [ ] **Step 5:** Acrescente no `LEIA-ME.md` uma seção "Tipos novos" com um exemplo JSON mínimo de cada tipo, copiado dos testes.

- [ ] **Step 6: Commit** com a mensagem `Rascunhos aceitam os 12 tipos novos de questão`.

### Task 2: Catálogo de matérias e troca de matéria no estado

**Files:**

- Create: `src/conteudo/materias.ts`
- Modify: `src/conteudo/tipos.ts` (a união de `materia`)
- Modify: `src/conteudo/trilha.ts` (sai `moduloPorId` e entra `carregarRascunho` importado)
- Modify: `src/estado/modulos.ts`
- Modify: `src/estado/progresso.tsx`
- Test: `src/conteudo/__tests__/materias.test.ts`, `src/estado/__tests__/modulos.test.ts`

**Interfaces:**

- Consumes: `carregarRascunho` (Tarefa 1).
- Produces (em `materias.ts`):
  - `type IdMateria = Modulo['materia']`;
  - `type Materia = { id: IdMateria; nome: string; nomeCurto: string; modulos: readonly Modulo[] }`;
  - `materias: readonly Materia[]`: só as matérias com módulos, na ordem Português e depois Raciocínio Lógico;
  - `todosOsModulos: readonly Modulo[]`;
  - `materiaDoModulo(id: string): Materia`: um id desconhecido devolve `materias[0]`;
  - `moduloPorId(id: string): Modulo`: busca no catálogo inteiro, e um id desconhecido devolve o 1º módulo de Português.
  - `moduloAoTrocarDeMateria(moduloAtual: string, id: IdMateria, modulos: ProgressoDosModulos): string`: se a matéria pedida é a do módulo atual, devolve `moduloAtual`. Senão, devolve `moduloEmAndamento(materia.modulos, modulos).id`. Uma matéria sem módulos devolve `moduloAtual`.
- Produces (em `src/estado/modulos.ts`): `moduloEmAndamento(trilha: readonly Modulo[], modulos: ProgressoDosModulos): Modulo`. Devolve o primeiro módulo liberado cujo farol não acendeu; se todos acenderam, o último.
- Produces (no contexto de progresso): `escolherMateria: (id: IdMateria) => void`. `escolherModulo(id)` passa a checar a liberação dentro da trilha de `materiaDoModulo(id)`.
- `modulosEmRevisao` continua em `trilha.ts` e vira o conjunto de **todos** os módulos em revisão.

- [ ] **Step 1: Write the failing tests.**
  - `materias.test.ts`:
    - todo id de `todosOsModulos` é único;
    - todo módulo está na matéria cujo `id === modulo.materia`;
    - `materiaDoModulo('pt-crase').id === 'portugues'`;
    - `moduloPorId('nao-existe').id === materias[0].modulos[0].id`;
    - `moduloAoTrocarDeMateria('pt-crase', 'portugues', {})` → `'pt-crase'`, porque é a mesma matéria e nada muda (Review Focus 3);
    - `moduloAoTrocarDeMateria('pt-crase', 'raciocinioLogico', {})` → `'pt-crase'` enquanto Raciocínio Lógico não tiver módulos;
    - para cada matéria, `proximoModulo(m.modulos, último id)` é `null` (Review Focus 4).
  - `modulos.test.ts` (`moduloEmAndamento`), com uma trilha falsa de 3 módulos A, B e C:
    - nenhum progresso → A;
    - farol de A aceso → B;
    - B com progresso e A sem farol → A, porque A é o primeiro liberado ainda sem farol;
    - todos os faróis acesos → C.

- [ ] **Step 2: Run** `npx jest src/conteudo/__tests__/materias.test.ts src/estado/__tests__/modulos.test.ts`. Expected: FAIL, porque o módulo não foi encontrado.

- [ ] **Step 3: Implement** `materias.ts` e `moduloEmAndamento`. Nesta tarefa, Raciocínio Lógico ainda não tem módulos, então `materias` tem só Português. Atualize os imports de `moduloPorId` para `@/conteudo/materias`.

- [ ] **Step 4: Implement no `progresso.tsx`:**
  - `escolherMateria(id)`: `moduloAoTrocarDeMateria(e.moduloAtual, id, e.modulos)`. Se o resultado for igual a `e.moduloAtual`, devolva `e` sem mudança.
  - `escolherModulo`: troque `trilhaDePortugues` pela trilha da matéria do módulo.
  - `moduloAtual` inicial: `materias[0].modulos[0].id`.

- [ ] **Step 5: Run** `npx jest` e `npx tsc --noEmit`. Expected: PASS. Os erros de tipo que sobrarem são todos de telas, e ficam para a Tarefa 3.

- [ ] **Step 6: Commit** com a mensagem `Catálogo de matérias e troca de matéria no estado`.

### Task 3: Telas leem o catálogo

**Files:**

- Modify: `src/app/(abas)/index.tsx`, `src/app/(abas)/revisar.tsx`, `src/app/(abas)/_layout.tsx`, `src/app/(abas)/voce.tsx`, `src/app/conclusao.tsx`, `src/app/licao.tsx`
- Test: `src/licao/__tests__/montar.test.ts`, `src/perfil/__tests__/resumo.test.ts` (crie se não existir)

**Interfaces:**

- Consumes: `materias`, `todosOsModulos`, `materiaDoModulo` (Tarefa 2).
- Produces: nenhuma assinatura nova. `trilhaDePortugues` deixa de ser importada fora de `conteudo/`.

- [ ] **Step 1: Write the failing tests.**
  - `montarRevisaoRapida(todosOsModulos, vencidas)` com uma questão vencida de `pt-virgula`, uma de `pt-crase` e o id `rl-removido-p1-01` → devolve 2 questões, sem lançar erro.
  - `faroisAcesos` com uma lista que mistura módulos de duas matérias falsas conta os faróis das duas.
  - Os dois testes devem passar já com o código atual. Rode-os para confirmar e prender o comportamento. Se algum falhar, corrija `montar.ts` ou `resumo.ts`.

- [ ] **Step 2: Substituições.**
  - **Revisão** (Revisar, Revisão rápida, contador da aba, card "Para você"): usa `todosOsModulos`.
  - **Faróis do Você:** usa `todosOsModulos`.
  - **Trilha, cartão de módulos e conclusão:** usam `materiaDoModulo(modulo.id).modulos`. Isso vale para "Módulo n", `proximoModulo`, `moduloLiberado` e a lista do cartão.
  - **Texto do banner:** `${materia.nomeCurto} · Módulo ${n} · ${carreira}`.

- [ ] **Step 3: Run** `npx tsc --noEmit`, `npx expo lint` e `npx jest`. Expected: tudo passa. `grep -rn trilhaDePortugues src/app src/estado` → nenhum resultado.

- [ ] **Step 4: Commit** com a mensagem `Telas leem o catálogo de matérias`.

### Task 4: "Trocar matéria" no banner da Trilha

**Files:**

- Create: `src/componentes/TrocarMateria.tsx`
- Modify: `src/app/(abas)/index.tsx`
- Modify: `src/perfil/resumo.ts` (helper puro)
- Test: `src/perfil/__tests__/resumo.test.ts`

**Interfaces:**

- Consumes: `materias`, `escolherMateria`, `modulosEmRevisao`, `faroisAcesos`.
- Produces:
  - `resumoDaMateria(m: Materia, modulos: ProgressoDosModulos): { acesos: number; total: number; emRevisao: boolean }`;
  - o componente `TrocarMateria({ visivel, aoFechar }: { visivel: boolean; aoFechar: () => void })`.

- [ ] **Step 1: Write the failing test** de `resumoDaMateria`:
  - Português sem progresso → `{ acesos: 0, total: 2, emRevisao: true }`, porque `pt-virgula` está em revisão;
  - com o farol de Crase aceso → `acesos: 1`.

- [ ] **Step 2: Run** o teste. Expected: FAIL. **Step 3: Implement** o helper. **Step 4: Run** de novo. Expected: PASS.

- [ ] **Step 5: UI.**
  - No banner, uma ação "Trocar matéria", com ícone Lucide `ArrowLeftRight` e alvo de 48 px. Ela só aparece quando `materias.length > 1`.
  - A ação abre um cartão no mesmo estilo do cartão de módulos que já existe na Trilha.
  - Cada linha do cartão mostra:
    - o nome da matéria;
    - a contagem "x de n faróis";
    - o sufixo " · em revisão" quando `emRevisao` for verdadeiro.
  - A matéria atual vem marcada em maré (`selecionadaFundo` e borda `mareClaro`), e o âmbar não entra.
  - Tocar numa linha chama `escolherMateria` e fecha o cartão.
  - O botão âmbar do rodapé some enquanto o cartão está aberto, como já acontece com os outros cartões.

- [ ] **Step 6:** Rode `npx expo lint`, `npx tsc --noEmit` e `npx jest`, e veja o resultado no navegador: com `materias` provisoriamente duplicado num teste local, o cartão abre e fecha. Remova a duplicação antes do commit.

- [ ] **Step 7: Commit** com a mensagem `Trocar matéria pelo banner da Trilha`.

### Task 5: Mapa de Raciocínio Lógico (doc 18)

**Files:**

- Create: `docs/18-mapa-raciocinio-logico.md`

- [ ] **Step 1: Pesquisa.** Use WebSearch nos editais recentes de INSS (técnico), TJs/TRTs/TREs (técnico judiciário), PF/PRF/PC/PM (agente, escrivão, soldado) e prefeituras. Liste os tópicos de Raciocínio Lógico ou Matemática de cada edital. Para a incidência por banca, use contagens publicadas de questões por assunto, quando houver; sem dado, escreva **hipótese**.

- [ ] **Step 2: Escreva o doc** com estas seções:
  1. Fontes, com links e datas.
  2. Tabela tema × carreira × banca, com a incidência estimada e a marca "dado" ou "hipótese".
  3. A ordem dos módulos, com a justificativa.
  4. Para os **dois primeiros** temas: as partes (3 a 8 nuances) e, para cada parte, os tipos de questão e o porquê.
  5. Dúvidas para o fundador.

- [ ] **Step 3: Commit** com a mensagem `Doc 18: mapa de Raciocínio Lógico`.

### Task 6: 1º módulo de Raciocínio Lógico

**Files:**

- Create: `src/conteudo/rascunhos/rl-<id-do-tema-1>.json` (id em minúsculas com hífen, por exemplo `rl-proposicoes`)
- Create: `src/conteudo/raciocinio.ts`
- Modify: `src/conteudo/materias.ts`, `src/conteudo/trilha.ts` (`modulosEmRevisao`)
- Test: `src/conteudo/__tests__/raciocinio.test.ts`

**Interfaces:**

- Consumes: `carregarRascunho` (Tarefa 1), as partes do doc 18 (Tarefa 5).
- Produces: `trilhaDeRaciocinioLogico: readonly Modulo[]`, exportada de `raciocinio.ts` e registrada em `materias` como `{ id: 'raciocinioLogico', nome: 'Raciocínio Lógico', nomeCurto: 'Raciocínio Lógico' }`.

- [ ] **Step 1: Escreva o rascunho.**
  - As partes vêm do doc 18, com cerca de 9 questões cada e o nível subindo dentro da parte.
  - O farol tem cerca de 11 questões, misturando certo ou errado (Cebraspe) e múltipla escolha (FGV, FCC e Vunesp).
  - Cada questão leva `explicacao`, `dica` e, quando couber, `armadilha`.
  - O cabeçalho leva `fontes` e `duvidas`.

- [ ] **Step 2: Write the conferência** em `raciocinio.test.ts`. Para cada questão do módulo:
  - **`tabelaVerdade`:** recalcule `resultado` a partir de `colunas` e `linhas`, interpretando o conectivo da última coluna (`∧`, `∨`, `→`, `↔`, `¬`, `⊻`). Um conectivo não reconhecido faz o teste falhar.
  - **`combinatoria`:** `contarFormas` precisa bater com o valor citado na `explicacao` (o último número inteiro da explicação).
  - **`regua`, `proporcao` e `passoAPasso`:** num mapa `contas: Record<idDaQuestao, () => number>`, escrito à mão no teste, guarde a conta de cada questão numérica. O teste compara com a resposta da questão. Toda questão numérica do módulo precisa ter uma entrada no mapa, e o teste falha se faltar alguma.

- [ ] **Step 3: Run** `npx jest src/conteudo`. Expected: PASS, incluindo `rascunhos.test.ts` com o arquivo novo.

- [ ] **Step 4:** Registre o módulo em `materias` e em `modulosEmRevisao`. Em `materias.test.ts`, acrescente: `moduloAoTrocarDeMateria('pt-crase', 'raciocinioLogico', {})` → o id do módulo novo, e `moduloAoTrocarDeMateria('nao-existe', 'portugues', {})` → `'pt-virgula'` (Review Focus 2). Rode `npx jest src/conteudo/__tests__/materias.test.ts`. Expected: PASS.

- [ ] **Step 5: Commit** com a mensagem `Raciocínio Lógico: módulo <nome do tema 1> (em revisão)`.

### Task 7: 2º módulo de Raciocínio Lógico

Repita a Tarefa 6 para o 2º tema do doc 18, com os mesmos passos: acrescente as contas do módulo no mapa `contas` do mesmo `raciocinio.test.ts` e coloque o módulo depois do primeiro em `trilhaDeRaciocinioLogico`.

- [ ] **Commit** com a mensagem `Raciocínio Lógico: módulo <nome do tema 2> (em revisão)`.

### Task 8: Fluxo de ponta a ponta e registro

**Files:**

- Create: `<scratchpad>/render/materias.js` (Playwright, fora do repositório)
- Modify: `docs/17-registro-de-design-e-questoes.md` (as pendências 3, 4 e 5)

- [ ] **Step 1:** Rode `npx expo export -p web` e `npx expo export -p android`. Expected: os dois sem erro.

- [ ] **Step 2: Playwright** no servidor web reiniciado com `--clear`, a 390×844:
  1. Faça a lição de boas-vindas e a parte 1 de Vírgula.
  2. Abra "Trocar matéria", escolha Raciocínio Lógico e confira se o banner diz "Raciocínio Lógico · Módulo 1".
  3. Faça a parte 1 inteira, com pelo menos um tipo interativo.
  4. Troque de volta para Português e confira se Vírgula mostra a parte 1 feita.
  5. Adiante o relógio 3 dias, abra Revisar e confira se a Revisão rápida tem questões das duas matérias.
  6. Durante tudo isso, zero erros no console.

- [ ] **Step 3:** Atualize o doc 17: as pendências 3, 4 e 5 ficam como "feito na branch `claude/raciocinio-logico`", com o que falta (a conferência do fundador e Constitucional/Administrativo).

- [ ] **Step 4: Commit** com a mensagem `Registro: matérias livres e Raciocínio Lógico` e push com `git push -u origin claude/raciocinio-logico`.
