# 20. Mapa de Direito Administrativo

> Que temas de Direito Administrativo entram na trilha, em que ordem e com que tipos de questão.
> Mesmo papel dos docs 18 e 19. Feito com pesquisa da IA em 2026-12-09; **a incidência é estimativa** e precisa da conferência do fundador.
> O texto das leis usado nas questões vem das páginas "norma atualizada" da Câmara dos Deputados ([Lei 8.112](https://www2.camara.leg.br/legin/fed/lei/1990/lei-8112-11-dezembro-1990-322161-normaatualizada-pl.html), atualizada até a Lei nº 14.509/2022; [Lei 8.429](https://www2.camara.leg.br/legin/fed/lei/1992/lei-8429-2-junho-1992-357452-normaatualizada-pl.html), até a Lei nº 15.269/2025) e fica em `src/conteudo/referencias/lei-8112.json` e `lei-8429.json`. A API do Senado só tem a ficha dessas leis.
> Última atualização: 2026-12-09

## 1. Fontes consultadas

Como em Constitucional, não há ranking oficial: as análises vêm de cursinhos, cada uma cobre um cargo ou uma banca, e o que não tem fonte está marcado como **hipótese**.

| #   | Fonte                                                                                                                                                           | O que traz                                                                                                                                                            |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F1  | [Gran: Quebrando a banca, FCC, Direito Administrativo](https://blog.grancursosonline.com.br/?p=65050)                                                           | Nas provas da FCC, as normas básicas (Leis 8.112, 8.666, 9.784 e 8.429 e arts. 37 a 41 da CF) somam 51,37% das questões; jurisprudência recente quase não aparece     |
| F2  | [Qconcursos: Direito Administrativo em concursos de tribunais](https://folha.qconcursos.com/n/direito-administrativo-pra-concursos-de-tribunais-o-que-mais-cai) | Nos tribunais: regime disciplinar da 8.112 (deveres, proibições, acumulação, penalidades) e processo disciplinar no edital típico; a 8.112 é o tema mais imprevisível |
| F3  | [Estratégia: assuntos que mais aparecem em Direito Administrativo](https://cj.estrategia.com/portal/assuntos-mais-cobrados-direito-administrativo/)             | Licitações e contratos lideram; improbidade é "questão praticamente certa"                                                                                            |
| F4  | [Estratégia: análise estatística, área judiciária](https://www.estrategiaconcursos.com.br/blog/analise-estatistica-area-judiciaria-servidores/amp/)             | Cebraspe em tribunais: responsabilidade civil do Estado (7,17%) e atos de improbidade, arts. 9º a 11 da Lei 8.429 (4,93%), entre os primeiros                         |
| F5  | [Direção: 13 conteúdos mais cobrados em 2020](https://www.direcaoconcursos.com.br/artigos/direito-administrativo-13-conteudos-mais-cobrados-em-2020/)           | Licitações e atos administrativos no topo, com divisão por banca                                                                                                      |
| F6  | [Qconcursos: concurso PF administrativo, disciplina mais cobrada](https://folha.qconcursos.com/n/concurso-pf-administrativo-disciplina-mais-cobrada)            | Na PF administrativa de 2021, Direito Administrativo foi a disciplina com mais questões; a Lei 8.112 aparece como o tópico com mais chance de cair                    |
| F7  | [Estratégia: análise do edital da PRF, Direito Administrativo](https://www.estrategiaconcursos.com.br/blog/analise-do-edital-direito-administrativo-prf/amp/)   | Cebraspe na PRF 2018: licitação e organização administrativa foram os mais cobrados                                                                                   |
| F8  | [Direção: Direito Administrativo para Técnico do INSS](https://www.direcaoconcursos.com.br/modulos/curso-administrativo-para-tecnico-inss)                      | O conteúdo usual do INSS inclui as Leis 8.112, 8.429 e 9.784; o programa oficial mais recente precisa ser conferido no edital                                         |

## 2. Temas por carreira

| Tema                                | Administrativo (INSS, ministérios) | Tribunais (TJs, TRTs, TREs) | Policial (PF, PRF, PC)  | Marca                                   |
| ----------------------------------- | ---------------------------------- | --------------------------- | ----------------------- | --------------------------------------- |
| Lei 8.112 (servidor federal)        | alta (F8)                          | alta (F1, F2)               | alta na PF (F6)         | dado; nos estados vale o estatuto local |
| Improbidade (Lei 8.429)             | alta (F8)                          | alta (F1, F4)               | média                   | dado (tribunais), hipótese nas demais   |
| Licitações e contratos (Lei 14.133) | alta                               | alta                        | alta (F7)               | dado (F3, F5, F7)                       |
| Atos administrativos                | alta                               | alta                        | média                   | dado (F5), hipótese por carreira        |
| Poderes administrativos             | média                              | média                       | alta (poder de polícia) | hipótese                                |
| Processo administrativo (Lei 9.784) | alta (F8)                          | média (F1)                  | baixa                   | dado (INSS, FCC)                        |
| Organização administrativa          | média                              | média                       | alta (F7)               | dado (PRF), hipótese nas demais         |
| Responsabilidade civil do Estado    | média                              | alta (F4)                   | média                   | dado (Cebraspe, tribunais)              |
| Controle da administração           | baixa                              | média                       | baixa                   | hipótese                                |

## 3. Ordem dos módulos

Critério: o que mais cai nas três carreiras e **pode ser conferido contra a letra da lei** vem primeiro (decisão do fundador, opção A). A doutrina vem depois, com uma regra de conferência própria.

1. **Servidor público (Lei 8.112):** alto nas três carreiras, todo em letra de lei, e continua o módulo de Administração Pública de Constitucional.
2. **Improbidade administrativa (Lei 8.429):** "questão certa" (F3), refeita pela Lei 14.230/2021: é onde a letra da lei mais pega quem estudou pelo texto antigo.
3. **Licitações e contratos (Lei 14.133):** o tema mais cobrado no geral (F3, F5, F7). Feito, em revisão (`da-licitacoes`, seção 4.1); o texto vem da Câmara, como o das outras leis.
4. **Atos administrativos:** feito, em revisão (`da-atos`, seção 4.2), em duas camadas: o que tem base na Lei 9.784 passa pela conferência; o que é doutrina fica marcado e vai para a lista do doc 21.
5. **Poderes administrativos:** feito, em revisão (`da-poderes`, seção 4.3), em duas camadas como Atos, com uma marca própria para jurisprudência do STF.
6. **Processo administrativo (Lei 9.784):** feito, em revisão (`da-processo`, seção 4.4), quase todo conferido contra a lei; o que Atos e Poderes já cobram aparece só no farol.
7. **Organização administrativa:** feito, em revisão (`da-organizacao`, seção 4.5), com base no Decreto-Lei 200 (só o que segue válido), na Constituição e na doutrina; a Lei 13.303 entra como doutrina.
8. **Responsabilidade civil do Estado:** feito, em revisão (`da-responsabilidade`, seção 4.6), com base na Constituição e na Lei 8.112; Código Civil, prescrição e teses do STF entram como doutrina e jurisprudência.
9. **Controle da administração:** feito, em revisão (`da-controle`, seção 4.7), com base na Constituição e na Lei 9.784; Leis 12.016 e 4.717 e súmulas entram como doutrina e jurisprudência.

Pela incidência pura, licitações viria antes de improbidade. A ordem acima segue a escolha do fundador; a diferença está nas dúvidas.

## 4. Os dois primeiros módulos

As chaves têm o prefixo da lei (`8112:`, `8429:`, `cf:`), no formato de `src/conteudo/referencias/*.json`. Tipos: **lacuna de lei** para a letra exata (prazos, números), **certo ou errado** no estilo Cebraspe, **certo ou errado com correção** para a palavra trocada, **caso concreto** para aplicar a regra, **classificar** para separar listas parecidas. A grade de associação não entra: ela treina dedução a partir de pistas, e aqui não há o que deduzir.

### Módulo 1: Servidor público (Lei 8.112), id `da-lei-8112`

| Parte                                        | O que cobre                                                                                     | Dispositivos                                                                                                                            | Tipos principais                                           |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 1. Requisitos e provimento                   | Requisitos de investidura, reserva para pessoas com deficiência, formas de provimento, nomeação | `8112:art5.caput` a `art5.VI`, `art5.p2`, `art8.caput`, `art8.I`, `II`, `V` a `IX`, `art9.I`, `art9.II`                                 | classificar, lacuna de lei, certo ou errado                |
| 2. Posse e exercício                         | Termo de posse, prazos de 30 e 15 dias, procuração, declaração de bens, ato sem efeito          | `8112:art13.caput`, `art13.p1`, `p3` a `p6`, `art15.caput`, `art15.p1`, `art15.p2`                                                      | lacuna de lei, caso concreto, certo ou errado com correção |
| 3. Estágio, vacância e exoneração            | Fatores do estágio, reprovação, formas de vacância, exoneração de efetivo e de comissão         | `8112:art20.I` a `V`, `art20.p2`, `art33.caput` a `IX` (vigentes), `art34.caput`, `art34.pu.I`, `II`, `art35.I`, `II`; `cf:art41.caput` | classificar, caso concreto, certo ou errado                |
| 4. Remuneração, vantagens, férias e licenças | Remuneração, irredutibilidade, vantagens e indenizações, férias, licenças                       | `8112:art41.caput`, `p3`, `p5`, `art49.I` a `III`, `p1`, `p2`, `art51.I` a `IV`, `art77.caput`, `p1`, `p3`, `art81.I` a `VII`           | classificar, lacuna de lei, certo ou errado                |
| 5. Deveres, proibições e acumulação          | Deveres do art. 116, proibições do art. 117, acumulação                                         | `8112:art116.I` a `XII`, `art117.I` a `XIX`, `art118.caput`, `art118.p2`                                                                | classificar, certo ou errado com correção, caso concreto   |
| 6. Penalidades                               | As seis penalidades, advertência, suspensão (90 dias), casos de demissão, cassação, destituição | `8112:art127.I` a `VI`, `art129.caput`, `art130.caput`, `art132.I` a `XIII`, `art134.caput`, `art135.caput`, `art137.caput`             | classificar, caso concreto, lacuna de lei                  |
| 7. Sindicância, PAD e prescrição             | Dever de apurar, resultados da sindicância, comissão, prazos, afastamento cautelar, prescrição  | `8112:art142.I` a `III`, `p1`, `p3`, `art143.caput`, `art145.I` a `III`, `art145.pu`, `art147.caput`, `art149.caput`, `art152.caput`    | lacuna de lei, caso concreto, certo ou errado              |
| Farol                                        | Mistura das sete partes, nível ≥ 3                                                              | as mesmas                                                                                                                               | todos                                                      |

### Módulo 2: Improbidade administrativa (Lei 8.429), id `da-improbidade`

| Parte                               | O que cobre                                                                     | Dispositivos                                                                                               | Tipos principais                                             |
| ----------------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| 1. O que é improbidade e o dolo     | Só condutas dolosas, o que é dolo, quem é agente público, o terceiro            | `8429:art1.caput`, `art1.p1` a `p3`, `art2.caput`, `art3.caput`                                            | certo ou errado com correção, lacuna de lei, certo ou errado |
| 2. Enriquecimento ilícito (art. 9º) | O caput e as condutas típicas                                                   | `8429:art9.caput`, `art9.I` a `XII`                                                                        | caso concreto, classificar, lacuna de lei                    |
| 3. Lesão ao erário (art. 10)        | Perda patrimonial efetiva e comprovada, condutas, formalidade sem perda         | `8429:art10.caput`, `art10.I` a `XX`, `art10.p1`, `art10.p2`                                               | caso concreto, classificar, certo ou errado                  |
| 4. Princípios (art. 11)             | Rol de condutas, nepotismo, publicidade com promoção pessoal, lesividade        | `8429:art11.caput`, `art11.III` a `VIII`, `XI`, `XII`, `art11.p4`, `art11.p5`; `cf:art37.p1`               | classificar, caso concreto, certo ou errado com correção     |
| 5. Sanções (art. 12)                | Sanções de cada espécie, prazos de suspensão, multa, execução só após trânsito  | `8429:art12.caput`, `art12.I` a `III`, `art12.p2`, `p5`, `p9`; `cf:art37.p4`                               | classificar, lacuna de lei, caso concreto                    |
| 6. Independência e prescrição       | Sanção sem dano, contas aprovadas, prescrição de 8 anos, suspensão, interrupção | `8429:art21.caput`, `art21.I`, `II`, `art21.p3`, `art23.caput`, `art23.p1`, `art23.p4.I` a `V`, `art23.p5` | lacuna de lei, certo ou errado, caso concreto                |
| Farol                               | Mistura das seis partes, nível ≥ 3                                              | as mesmas                                                                                                  | todos                                                        |

## 4.1. Módulo 3: Licitações e contratos (Lei 14.133)

Desenho em `docs/superpowers/specs/2026-12-09-licitacoes-design.md`. Sete partes e o farol, 74 questões, chaves com prefixo `14133:`.

| Parte                                  | O que cobra                                                                                 | Base principal                                     |
| -------------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| 1. Princípios e agentes de contratação | Princípios do art. 5º, segregação de funções, agente de contratação, quem não pode disputar | `art5.caput`, `art7`, `art8`, `art14`              |
| 2. Modalidades                         | As cinco modalidades, o que cada uma contrata, proibição de criar ou combinar               | `art6.XXXVIII` a `XLII`, `art28`, `art29`          |
| 3. Critérios de julgamento e fases     | Seis critérios, sete fases em sequência, inversão da habilitação, anular e revogar          | `art33`, `art17`, `art71`                          |
| 4. Contratação direta                  | Inexigibilidade (competição inviável) e dispensa; a regra dos limites de valor              | `art74`, `art75.I`, `II`, `III`, `VII`, `art75.p2` |
| 5. Habilitação                         | As quatro espécies, documentos só do vencedor, regularidade fiscal depois                   | `art62`, `art63.II`, `III`, `art66`, `art69`       |
| 6. Contratos: duração e alterações     | Até 5 anos, prorrogação até 10, alteração unilateral, 25% e 50%                             | `art105` a `art107`, `art124`, `art125`            |
| 7. Infrações e sanções                 | Quatro sanções, impedimento até 3 anos, inidoneidade de 3 a 6, multa                        | `art155`, `art156`                                 |

## 4.2. Módulo 4: Atos administrativos

Desenho em `docs/superpowers/specs/2026-12-10-atos-administrativos-design.md`. Seis partes e o farol, 65 questões: 23 só com base na Lei 9.784 (prefixo `9784:`) e 42 com doutrina (prefixo `doutrina:<tema>`; algumas também citam a lei, e essa parte é conferida), listadas no doc 21 para a conferência do fundador.

| Parte                                | O que cobra                                                                            | Base                                           |
| ------------------------------------ | -------------------------------------------------------------------------------------- | ---------------------------------------------- |
| 1. Elementos do ato                  | Os cinco elementos, o que é vinculado, mérito, desvio de finalidade e excesso de poder | `doutrina:elementos`                           |
| 2. Atributos                         | Presunção de legitimidade, imperatividade, autoexecutoriedade, tipicidade              | `doutrina:atributos`                           |
| 3. Classificações e espécies         | Vinculado e discricionário; simples, complexo e composto; as cinco espécies            | `doutrina:classificacoes`, `doutrina:especies` |
| 4. Competência: delegação e avocação | Competência irrenunciável, o que não se delega, avocação excepcional                   | `9784:art11` a `art17`                         |
| 5. Motivação                         | Quando a lei exige motivação, como deve ser, motivos determinantes                     | `9784:art50`; `doutrina:motivos-determinantes` |
| 6. Extinção                          | Anulação, revogação, decadência de cinco anos, convalidação                            | `9784:art53` a `art55`; `doutrina:extincao`    |

## 4.3. Módulo 5: Poderes administrativos

Desenho em `docs/superpowers/specs/2026-12-10-poderes-administrativos-design.md`. Seis partes e o farol, 66 questões: 25 só com base em lei (Constituição, CTN, Lei 9.784 e Lei 8.112), 36 com doutrina e 5 com jurisprudência (`jurisprudencia:tema-532`), essas duas listadas no doc 21.

| Parte                                         | O que cobra                                                                 | Base                                                     |
| --------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------- |
| 1. Vinculado, discricionário e abuso de poder | Margem de escolha, controle judicial, poder-dever, excesso e desvio         | `doutrina:*`; `8112:art116.XII`; `5172:art78.pu`         |
| 2. Hierárquico                                | Ordens, revisão, delegação e avocação; hierarquia só dentro da mesma pessoa | `9784:art11` a `art17`; `8112:art116.IV`                 |
| 3. Disciplinar                                | Quem está sujeito, dever de apurar, penalidades e quem as aplica            | `8112:art127` a `art143`; `doutrina:disciplinar`         |
| 4. Regulamentar                               | Decreto de execução, decreto autônomo, sustação pelo Congresso              | `cf:art84.IV`, `cf:art84.VI`, `cf:art49.V`; `doutrina:*` |
| 5. Poder de polícia: conceito e atributos     | Conceito do CTN, taxa, atributos, polícia administrativa e judiciária       | `5172:art77`, `5172:art78`; `doutrina:atributos-policia` |
| 6. Poder de polícia: ciclo e delegação        | Quatro fases do ciclo; delegação a estatal (STF, Tema 532)                  | `doutrina:ciclo-de-policia`; `jurisprudencia:tema-532`   |

## 4.4. Módulo 6: Processo administrativo (Lei 9.784)

Desenho em `docs/superpowers/specs/2026-12-10-processo-administrativo-design.md`. Sete partes e o farol, 78 questões: 74 com base só na Lei 9.784 (prefixo `9784:`), 3 com súmula vinculante (`jurisprudencia:sv-3`, `sv-5`, `sv-21`) e 1 de doutrina (impedimento × suspeição), essas quatro listadas no doc 21. Delegação, motivação e anulação (arts. 11 a 17, 50 e 53 a 55) ficam só no farol. O gerador reprova questão cujo prazo ou número não esteja no texto da lei da base.

| Parte                                   | O que cobra                                                                | Base                                |
| --------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------- |
| 1. Abrangência e princípios             | Âmbito da lei, órgão, entidade e autoridade, princípios e critérios        | `art1`, `art2`                      |
| 2. Administrados, início e interessados | Direitos e deveres, início de ofício ou a pedido, interessados, capacidade | `art3` a `art10`                    |
| 3. Impedimento e suspeição              | Hipóteses, dever de comunicar, falta grave, recurso sem efeito suspensivo  | `art18` a `art21`                   |
| 4. Forma, tempo, lugar e comunicação    | Informalismo, dias úteis, prazo geral de cinco dias, intimação             | `art22` a `art28`                   |
| 5. Instrução e dever de decidir         | Provas, pareceres, alegações em dez dias, decisão em trinta                | `art29` a `art49`                   |
| 6. Desistência, recurso e revisão       | Dez dias, três instâncias, efeito suspensivo, agravamento, revisão; SV 21  | `art51`, `art52`, `art56` a `art65` |
| 7. Prazos, sanções e prioridade         | Contagem, sem suspensão, sanções, lei própria, prioridade aos 60 anos      | `art66` a `art69A`                  |

## 4.5. Módulo 7: Organização administrativa

Desenho em `docs/superpowers/specs/2026-12-10-organizacao-administrativa-design.md`. Seis partes e o farol, 67 questões. Com texto de lei na base: Decreto-Lei 200, arts. 4º e 5º, I e IV (prefixo `dl200:`); Constituição, arts. 37, II, XVII, XIX e XX, e 173, §§ 1º e 2º; Lei 9.784, art. 1º, § 2º. O art. 5º, II e III, do Decreto-Lei 200 (estatal "criada por lei") está em `DECISOES_CONHECIDAS`, superado pela CF, art. 37, XIX, e pela Lei 13.303, e um teste reprova questão que diga que empresa pública ou economia mista é criada por lei, salvo afirmação falsa. O resto é doutrina (inclusive a Lei 13.303, marcada `doutrina:estatais`) ou jurisprudência (Súmula 556 do STF; Correios), listado no doc 21.

| Parte                                                | O que cobra                                                                 | Base                                 |
| ---------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------ |
| 1. Centralização, descentralização e desconcentração | Outorga e delegação, órgãos × pessoas, vinculação × hierarquia, tutela      | doutrina; `dl200:art4.pu`            |
| 2. Órgãos públicos                                   | Teoria do órgão, imputação, capacidade processual, classificações           | `9784:art1.p2`; doutrina             |
| 3. Administração direta e indireta                   | Quem é quem, lei que cria ou autoriza, subsidiárias, concurso e acumulação  | `dl200:art4`; `cf:art37`             |
| 4. Autarquias                                        | Conceito, direito público, vinculação, prerrogativas, agências e conselhos  | `dl200:art5.I`; doutrina             |
| 5. Fundações públicas                                | Direito privado (registro) × direito público (fundação autárquica)          | `dl200:art5.IV`, `art5.p3`; doutrina |
| 6. Empresas públicas e sociedades de economia mista  | Capital e forma, regime privado, privilégios fiscais vedados, penhora, foro | `cf:art173`; doutrina                |

## 4.6. Módulo 8: Responsabilidade civil do Estado

Desenho em `docs/superpowers/specs/2026-12-10-responsabilidade-civil-design.md`. Seis partes e o farol, 66 questões. Com texto de lei na base: Constituição, arts. 37, § 6º, 5º, LXXV, e 21, XXIII, "d"; Lei 8.112, arts. 121 a 126. O Código Civil (art. 43) e o Decreto 20.910/1932 não se extraem neste ambiente e entram como doutrina; as teses do STF (Temas 362, 592, 777, 897 e 940; RE 591.874; RE 109.615) como jurisprudência, tudo no doc 21. Um teste reprova questão que ensine risco integral como regra geral, e o gerador reprova prazo que não esteja no texto da lei da base.

| Parte                               | O que cobra                                                              | Base                               |
| ----------------------------------- | ------------------------------------------------------------------------ | ---------------------------------- |
| 1. Teorias e evolução               | Irresponsabilidade, culpa civil, culpa administrativa, risco             | doutrina; `cf:art37.p6`            |
| 2. Quem responde: o art. 37, § 6º   | Pessoas de direito público e prestadoras, "nessa qualidade", não usuário | `cf:art37.p6`; jurisprudência      |
| 3. Excludentes e atenuantes         | Culpa exclusiva e concorrente, força maior, fato de terceiro             | doutrina                           |
| 4. Omissão do Estado                | Genérica × específica, detentos (Tema 592), foragidos (Tema 362)         | doutrina; jurisprudência           |
| 5. Reparação, regresso e prescrição | Dupla garantia (Tema 940), regresso com dolo ou culpa, cinco anos        | `8112:art122` a `art126`; doutrina |
| 6. Casos especiais                  | Atos legislativos e judiciais, erro judiciário, dano nuclear, obra       | `cf:art5.LXXV`, `cf:art21.XXIII.d` |

## 4.7. Módulo 9: Controle da administração

Desenho em `docs/superpowers/specs/2026-12-10-controle-administracao-design.md`. Seis partes e o farol, 67 questões. Com texto de lei na base: Constituição, arts. 5º (XXXV, LXIX e LXXIII), 31, 49 (V, IX e X), 58, § 3º, e 70 a 75; Lei 9.784, arts. 53 a 56, 64 e 65. As Leis 12.016 e 4.717 não se extraem neste ambiente e entram como doutrina; as Súmulas 346 e 473 do STF e a Súmula Vinculante 3 como jurisprudência, tudo no doc 21. Um teste reprova questão que diga que o Judiciário revoga ato administrativo, e o gerador reprova questão que diga que o Tribunal de Contas julga as contas do Presidente.

| Parte                        | O que cobra                                                                 | Base                                   |
| ---------------------------- | --------------------------------------------------------------------------- | -------------------------------------- |
| 1. Conceito e classificações | Interno × externo, prévio × posterior, legalidade × mérito, controle social | doutrina; `cf:art70`, `cf:art74.p2`    |
| 2. Controle administrativo   | Anulação, revogação, convalidação, recursos, Súmulas 346 e 473              | `9784:art53` a `art65`; jurisprudência |
| 3. Controle legislativo      | Sustação de atos normativos, CPI, fiscalização da indireta                  | `cf:art49`, `cf:art58.p3`, `cf:art71`  |
| 4. Tribunal de Contas        | Parecer prévio × julgamento, registro, título executivo, SV 3               | `cf:art71`, `cf:art73`, `cf:art31`     |
| 5. Controle interno          | Sistema integrado dos três Poderes, finalidades, responsabilidade solidária | `cf:art74`, `cf:art31`                 |
| 6. Controle judicial         | Jurisdição una, limites do mérito, mandado de segurança, ação popular       | `cf:art5`; doutrina                    |

## 5. Dúvidas para o fundador

1. **Incidência:** os números da seção 2 são estimativas; vale conferir com provas recentes, como no doc 15.
2. **Prazos superados na Lei 8.112:** o art. 20 ainda diz "24 (vinte e quatro) meses" de estágio, e o art. 21, estabilidade "ao completar 2 (dois) anos". Desde a EC 19/1998 a estabilidade é de três anos (CF, art. 41), e STF e STJ alinham o estágio a esse prazo. Os dois dispositivos ficam marcados como não usáveis em `DECISOES_CONHECIDAS`, e um teste reprova questão que ligue estabilidade a 24 meses ou a dois anos. Os incisos do art. 20 (fatores de avaliação) continuam usáveis.
3. **Decisões do STF que a página da Câmara não marca** (lista escrita à mão em `src/conteudo/referencias/camara.ts`, a conferir e completar): na 8.429, ADI 7236 sobre o art. 1º, § 8º; o art. 12, §§ 1º e 10; o art. 17-B, § 3º; o art. 21, § 4º; o art. 23-C. Dispositivos com "Vide ADI" ou "declarado inconstitucional" na página (por exemplo o art. 17-B, caput, e o art. 137, parágrafo único, da 8.112) já saem marcados.
4. **Retroatividade da Lei 14.230/2021** (STF, Tema 1199): o módulo segue o texto atual e não trata de casos anteriores à lei. Conferir se vale uma questão sobre isso.
5. **Ordem:** licitações tem mais incidência que improbidade (seção 3). A ordem segue a escolha do fundador; trocar é mudar só o catálogo.
6. **Estatutos estaduais e municipais:** a Lei 8.112 vale para servidores federais. Em concursos estaduais e municipais cai o estatuto local; o módulo diz isso no nome.
7. ~~**Diagnóstico:**~~ resolvido: o diagnóstico tem 3 questões de Administrativo (docs/superpowers/specs/2026-12-09-diagnostico-administrativo-design.md). Conferir se os três assuntos (agente público, requisitos da Lei 8.112, improbidade só com dolo) medem bem o ponto de partida.
8. **Valores da dispensa (Lei 14.133, art. 75, I e II):** um decreto atualiza os valores todo ano. O módulo de Licitações cobra só a regra (obras e engenharia com o dobro do limite de compras; duplicação para consórcio e agência executiva), e um teste reprova questão `da-*` com "100.000" ou "50.000". Conferir se vale cobrar o valor do decreto do ano.
9. **Emergência e calamidade (Lei 14.133, art. 75, VIII):** a página da Câmara marca o inciso com decisão judicial, e ele ficou fora do módulo. Conferir a decisão.
10. **Doutrina em Atos administrativos:** 42 questões não têm texto de lei para conferir. Cada uma está no doc 21 com resposta e explicação; o módulo só sai de "em revisão" depois dessa conferência. Pontos com divergência: o exemplo de ato complexo (decreto com referendo de Ministro) e quais vícios se convalidam.
11. **Poderes administrativos:** 41 questões com doutrina ou jurisprudência estão no doc 21. Pontos a conferir: sanção a empresa contratada como poder disciplinar (Di Pietro; há quem a ligue ao contrato); a ordem de polícia como fase que não se delega no Tema 532; decreto autônomo só no art. 84, VI. Incidência 0,12 é hipótese.
12. **Processo administrativo:** conferir no doc 21 as Súmulas Vinculantes 3, 5 e 21 e a questão de doutrina sobre impedimento e suspeição. Os arts. 49-A a 49-G (decisão coordenada, Lei 14.210/2021) ficaram fora; conferir se vale cobrar. Incidência 0,12 é hipótese.
13. **Organização administrativa:** a natureza da fundação pública é divergente; o módulo segue o STF (direito público ou privado, conforme a lei). A Lei 13.303 entrou como doutrina, sem texto de lei na base: conferir no doc 21 essas questões, as de autarquia e as de órgãos. Incidência 0,12 é hipótese.
14. **Responsabilidade civil do Estado:** Código Civil, art. 43, e prescrição em cinco anos (Decreto 20.910) entraram como doutrina, porque as páginas não se extraem aqui. Conferir no doc 21 as teses do STF e a leitura da omissão (subjetiva na genérica, objetiva na específica). Incidência 0,12 é hipótese; o doc 20 sugere alta em tribunais.
15. **Controle da administração:** Leis 12.016 e 4.717 entraram como doutrina, porque as páginas não foram achadas na Câmara. Conferir no doc 21 as Súmulas 346 e 473, a SV 3 e o prazo do mandado de segurança. Incidência 0,12 é hipótese.
