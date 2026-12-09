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
