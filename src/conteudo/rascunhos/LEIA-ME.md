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

Os rascunhos `da-*` (Direito Administrativo) citam mais de uma norma, então cada chave da `base` leva um prefixo: `cf:` para a Constituição, `8112:` para a Lei 8.112/1990, `8429:` para a Lei 8.429/1992, `14133:` para a Lei 14.133/2021, `9784:` para a Lei 9.784/1999 `5172:` para o CTN, Lei 5.172/1966, e `dl200:` para o Decreto-Lei 200/1967 (por exemplo `8112:art5.III`, `8429:art12.p9`, `14133:art6.XLI`, `9784:art54.caput`, `cf:art41.caput`). As leis ficam em `src/conteudo/referencias/lei-<número>.json`, extraídas do texto atualizado da Câmara dos Deputados com `node scripts/extrair-lei.mts <8112|8429|14133|9784|5172|dl200> <chaves>` (artigo com letra vira `art17B`, parágrafo com letra `p6B`, parágrafo único `pu`). O extrator marca como `revogado` ou `decisaoJudicial` o que as notas da página indicam e o que está em `DECISOES_CONHECIDAS` (`referencias/camara.ts`), e esses dispositivos não servem de base. O teste `administrativo.test.ts` confere todas as questões `da-*`. Nas lacunas, o enunciado diz "palavra da Constituição" só quando toda a base é `cf:`; nas outras, "palavra da lei".

Questão de doutrina, sem texto de lei que a sustente, leva na `base` uma chave `doutrina:<tema>` (por exemplo `doutrina:atributos`); questão que se apoia em decisão do STF leva `jurisprudencia:<tema>` (por exemplo `jurisprudencia:tema-532`) e vai para a seção "Jurisprudência" do doc 21. A conferência aceita essa chave, mas a questão não pode citar trecho entre aspas nem ser lacuna de lei. Depois de mudar um rascunho com doutrina, rode `node scripts/listar-doutrina.mts` (e o prettier) para regravar `docs/21-doutrina-para-revisar.md`, a lista que o fundador confere; o teste reprova questão de doutrina ou jurisprudência fora dela.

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
