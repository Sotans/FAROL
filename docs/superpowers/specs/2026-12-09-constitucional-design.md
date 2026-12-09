# Direito Constitucional: design

> Data: 2026-12-09 · Branch: `claude/constitucional`, a partir da `main`.
> Aprovado pelo fundador na conversa: uma matéria por vez, Constitucional primeiro (opção A); trechos oficiais da lei no repositório, conferidos por teste; módulos "Direitos e garantias individuais (art. 5º)" e "Administração Pública (arts. 37 a 41)".

## 1. Intenção

Continuar a expansão de matérias **com qualidade**. Constitucional entra como Raciocínio Lógico entrou: um mapa da matéria e dois módulos em revisão, com os tipos novos de questão. O catálogo, a troca de matéria e o ícone (balança) já existem, então a matéria é só conteúdo.

Em Raciocínio Lógico, a garantia de qualidade foi um teste que refaz cada conta. Em Direito, o erro típico é outro: um artigo citado com uma palavra trocada, ou uma regra que já mudou por emenda. A garantia aqui é **guardar o texto oficial de cada dispositivo usado e conferir as questões contra ele**.

## 2. Objetivos, o que fica de fora, o que seria fracasso

**Objetivos**

1. **Mapa de Direito Constitucional** (doc 19), no formato do doc 18: fontes, temas por carreira com a marca "dado" ou "hipótese", ordem dos módulos, partes e tipos dos dois primeiros, dúvidas para o fundador.
2. **Referência oficial** em `src/conteudo/referencias/constituicao.json`: o texto exato de cada dispositivo usado nos módulos, extraído da API pública do Senado (normas.leg.br), com a data da extração e a última emenda presente no texto.
3. **Script de extração** que refaz esse arquivo a partir da API. Rodar de novo depois de uma emenda mostra, pelo diff e pelo teste, o que ficou desatualizado.
4. **Dois módulos em JSON validado e marcados "em revisão"**:
   - `dc-direitos-individuais`: Direitos e garantias individuais (art. 5º);
   - `dc-administracao-publica`: Administração Pública (arts. 37 a 41).
5. **Teste de conferência** que liga cada questão à referência oficial (seção 5.3).
6. **Constitucional no catálogo**, depois de Raciocínio Lógico: nome "Direito Constitucional", nome curto "Constitucional".

**Fora deste trabalho**

- Direito Administrativo: é a próxima rodada, com o mesmo método.
- Jurisprudência do STF como base de questão. Quando uma questão depender de entendimento do STF, ela entra no campo `duvidas` do rascunho para o fundador decidir, e não no texto conferido.
- Novas questões no diagnóstico. Ele já tem 3 de Constitucional; com módulos, o convite "Descobrir meu ponto de partida" passa a aparecer nessa trilha (regra `diagnosticoCobre`, já pronta).
- Buscar a lei na internet durante os testes. O teste lê só o arquivo do repositório.

**Seria fracasso, mesmo funcionando**

- **Um gabarito contra a letra da lei.** Uma questão que diz que o texto é X quando a Constituição diz Y.
- **Citação "quase igual".** Uma lacuna de lei que, preenchida, não reproduz o texto oficial palavra por palavra.
- **Questões que não soam como a prova:** certo ou errado no estilo Cebraspe, letra de lei no estilo FCC, caso concreto curto.
- **Usar tipo novo só porque existe.** Lacuna de lei, caso concreto e "certo ou errado com correção" são os naturais desta matéria; régua, proporção e tabela-verdade não entram.

## 3. Restrições

- Tudo o que vale para os módulos de hoje: 3 a 8 partes, 8 a 12 questões por parte, pelo menos 3 de nível ≤ 2 e pelo menos 3 tipos por parte, farol de 10 a 14 questões de nível ≥ 3, explicações de até 240 caracteres, e `carregarRascunho` sem problemas.
- O progresso é salvo por id de módulo; os ids novos começam com `dc-`.
- A fonte oficial é o Senado (normas.leg.br). O site do Planalto não responde a partir do ambiente de trabalho.
- O conteúdo escrito pela IA só sai de "em revisão" depois da conferência do fundador.

## 4. Caminhos considerados

| Caminho                                                         | Prós                                                                 | Contras                                                                     |
| --------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **A. Trechos oficiais no repositório, conferidos por teste** ✅ | Erro de transcrição vira teste vermelho; emenda nova aparece no diff | Um arquivo a mais por matéria; não confere interpretação nem jurisprudência |
| B. Só a referência ("CF, art. 5º, XI") no campo de fontes       | Rápido                                                               | Toda a conferência fica com o fundador; erro de transcrição passa           |
| C. O teste busca a lei na internet                              | Sempre atual                                                         | A verificação dos PRs dependeria do site do Senado estar no ar              |

**Escolhido pelo fundador: A.**

## 5. Como fica

### 5.1 Referência oficial

`src/conteudo/referencias/constituicao.json`:

```json
{
  "fonte": "https://normas.leg.br/?urn=urn:lex:br:federal:constituicao:1988-10-05;1988",
  "extraidoEm": "2026-12-09",
  "ultimaEmenda": 142,
  "dispositivos": {
    "art5.caput": "Todos são iguais perante a lei, ...",
    "art5.XI": "a casa é asilo inviolável do indivíduo, ...",
    "art37.caput": "A administração pública direta e indireta ..."
  }
}
```

- A chave é `art<n>.<parte>`: `caput`, inciso em romanos (`XI`), parágrafo (`p1`, `p2`…), alínea (`II.a`).
- O texto é o do dispositivo sem as notas de redação ("Redação dada por…") e sem os enfeites da página ("Proposições em tramitação").
- Só entram os dispositivos que alguma questão usa, mais os que o mapa cita.

### 5.2 Script de extração

`scripts/extrair-constituicao.mjs`, rodado à mão, fora do app e dos testes:

- Lê da API do Senado (`https://normas.leg.br/api/public/normas?urn=…&tipo_documento=maior-detalhe`) a Constituição atual.
- Recebe a lista de chaves (as que já estão no JSON, mais as pedidas na linha de comando) e regrava o arquivo com o texto atual, a data e a última emenda.
- Não entra no bundle do app.

### 5.3 Ligação questão → lei e o teste de conferência

- Cada questão dos rascunhos `dc-*` ganha o campo `base`: lista de chaves da referência (ex.: `["art5.XI"]`). O leitor de rascunhos ignora o campo; quem o lê é o teste.
- `src/conteudo/__tests__/constitucional.test.ts` confere:
  1. **Toda questão de `dc-*` tem `base`**, e toda chave existe em `constituicao.json`.
  2. **Lacuna de lei:** o `texto` com o `___` preenchido pela opção correta aparece, palavra por palavra (ignorando maiúsculas, espaços e aspas tipográficas), dentro de um dos dispositivos da `base`. Preenchido com qualquer outra opção, **não** aparece.
  3. **Citação entre aspas:** todo trecho entre aspas (“…” ou "…") com 4 palavras ou mais, em enunciado, contexto, trechos, explicação ou armadilha, aparece num dos dispositivos da `base`. Citação que não é da lei (uma fala num caso concreto, por exemplo) usa outro sinal: travessão ou itálico no texto, nunca aspas.
  4. **Certo ou errado com correção:** os `trechos` juntos, com a correção aplicada, aparecem num dispositivo da `base` quando a questão é de letra de lei (`base` não vazia e `literal: true` no rascunho).
- O teste falha com o id da questão e o trecho que não bateu.

### 5.4 Catálogo

- `src/conteudo/constitucional.ts` carrega os dois rascunhos com `carregarRascunho`, como `raciocinio.ts`.
- `materias.ts` ganha a entrada `constitucional` depois de Raciocínio Lógico.
- `modulosEmRevisao` ganha os dois ids novos.

### 5.5 Mapa (doc 19)

`docs/19-mapa-direito-constitucional.md`, com o mesmo esqueleto do doc 18:

1. Fontes consultadas (análises públicas de cursinhos e editais), numeradas F1, F2…
2. Temas por carreira (Administrativo, Tribunais, Policial), cada célula com a marca "dado" ou "hipótese".
3. Ordem dos módulos (de 6 a 8), com o critério.
4. Partes e tipos de questão dos dois primeiros módulos, cada parte com os dispositivos que cobre.
5. Dúvidas para o fundador.

Se o mapa mostrar que os dois módulos escolhidos não são os dois primeiros, a ordem do mapa vale para a trilha, e os dois módulos continuam sendo estes (decisão do fundador); a diferença vai para as dúvidas.

## 6. O que fica com quem constrói

- A divisão em partes de cada módulo, desde que cada parte tenha dispositivos próprios e o mapa registre essa divisão.
- A escolha de tipos por parte, dentro das restrições da seção 3.
- O nível de cada questão e a incidência (`incidencia`) dos módulos, marcada como hipótese no mapa.
- O formato exato do JSON da API do Senado, que se descobre ao escrever o script.
- Se uma parte precisa de jurisprudência para fazer sentido, ela é refeita só com a letra da lei, e a ideia vai para `duvidas`.

## 7. Verificação

- Testes, checagem de tipos e lint limpos; o teste de conferência cobre 100% das questões `dc-*`.
- `carregarRascunho` sem problemas nos dois rascunhos.
- No navegador: trocar para Constitucional, ver o banner "Constitucional ▾ · Módulo 1", o convite do diagnóstico, e fazer a parte 1 respondendo pelo gabarito.
- Doc 17 atualizado: pendência 3 com Constitucional feito e Administrativo como próximo.
