# Rascunhos de módulos

Rascunhos de conteúdo em JSON, gerados com IA, antes da conferência humana.

- Um arquivo por módulo: `<id-do-modulo>.json`.
- Para conferir a estrutura e as regras do modelo pedagógico, rode `npm run rascunho`.
- O formato é lido por `src/conteudo/rascunho.ts` e as regras ficam em `src/conteudo/validar.ts`.

Um rascunho validado ainda não foi revisado: a correção do conteúdo é conferida por uma pessoa antes de o módulo entrar na trilha.

## Tipos novos

Além dos 6 tipos clássicos, os rascunhos aceitam os 12 tipos novos. Todos usam confirmação, e cada um leva `nivel`, `enunciado`, `explicacao` e `dica`, além dos campos abaixo. Os exemplos completos estão em `src/conteudo/demonstracao.ts` (sem `id` e sem `modo`, que o leitor gera).

| Tipo                 | Campos próprios                                                                                                  |
| -------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `regua`              | `min`, `max`, `passo`, `correta` (num ponto da régua); opcionais `inicial`, `prefixo`, `sufixo`                  |
| `proporcao`          | `fichas` (3 números), `relacao` (`"direta"` ou `"inversa"`), `montagens` ([a, b, c] aceitas); opcional `legenda` |
| `combinatoria`       | `n`, `p` (1 ≤ p ≤ n ≤ 12), `ordemImporta`                                                                        |
| `tabelaVerdade`      | `colunas` (proposições e, por último, a expressão), `linhas` (valores "V"/"F"), `resultado`                      |
| `venn`               | `conjuntos` (2 nomes), `correta` (`"soA"`, `"ambos"` ou `"soB"`)                                                 |
| `montarFrase`        | `pecas` (com as que sobram), `correta` (a frase como lista de peças)                                             |
| `associacao`         | `linhas`, `colunas`, `pistas`, `correta` (a coluna de cada linha)                                                |
| `certoErradoCorrige` | `trechos`, `errado` (posição ou `null`), `correcoes`, `correcao`                                                 |
| `classificar`        | `colunas` (2 nomes), `itens` (`{ "texto", "coluna": 0 ou 1 }`)                                                   |
| `casoConcreto`       | `contexto`, `opcoes`, `correta`                                                                                  |
| `lacunaLei`          | `texto` (com `___`), `opcoes`, `correta`                                                                         |
| `passoAPasso`        | `passos` (um deles com `___`), `opcoes`, `correta`; opcional `resultados`                                        |

## Letra de lei (Direito Constitucional)

Os rascunhos `dc-*` são conferidos contra o texto oficial em `src/conteudo/referencias/constituicao.json`, extraído da API do Senado com `node scripts/extrair-constituicao.mts <chaves>` (chaves como `art5.XI`, `art37.p6`, `art41.p1.II`). O teste `constitucional.test.ts` roda a conferência (`src/conteudo/conferencia.ts`) em todas as questões.

- **`base`** (obrigatório em `dc-*`): lista das chaves dos dispositivos em que a questão se apoia. Cada chave tem de existir na referência e estar vigente; dispositivo com decisão do STF ou revogado não serve de base.
- **`literal: true`** (em `certoErradoCorrige`): diz que a frase, com a correção no lugar do trecho errado, reproduz a Constituição. A conferência confere isso.
- **Aspas são só para letra de lei.** Trecho entre aspas com 4 palavras ou mais, em qualquer campo de texto, tem de estar no dispositivo citado. Fala de personagem usa travessão, não aspas.
- Em `lacunaLei`, a opção certa tem de reproduzir a lei e nenhuma errada pode reproduzi-la.

Exemplo mínimo (régua):

```json
{
  "tipo": "regua",
  "nivel": 2,
  "enunciado": "Um curso custa R$ 80 e está com 25% de desconto. Arraste o marcador até o preço final.",
  "min": 0,
  "max": 100,
  "passo": 5,
  "correta": 60,
  "prefixo": "R$ ",
  "explicacao": "25% de 80 são 20. O preço final é 80 − 20 = R$ 60.",
  "dica": "25% é um quarto. Quanto é um quarto de 80?"
}
```
