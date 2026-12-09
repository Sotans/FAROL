# Direito Administrativo: design

> Data: 2026-12-09 · Branch: `claude/administrativo`, a partir da `main`.
> Aprovado pelo fundador na conversa: mesmo caminho de Constitucional; opção A, com os dois módulos apoiados em lei: **Lei 8.112/1990 (servidor público)** e **Improbidade administrativa (Lei 8.429/1992)**. Atos administrativos e outros temas de doutrina ficam para depois, com uma regra de conferência própria.

## 1. Intenção

Continuar a expansão de matérias com qualidade. Administrativo entra como Constitucional entrou: um mapa da matéria e dois módulos em revisão, com as questões conferidas por teste contra o texto oficial da lei.

A diferença é a fonte. Constitucional vem da Constituição. Administrativo vem de leis ordinárias, e a API do Senado não entrega essas leis dispositivo por dispositivo (só a 14.133). O texto atualizado sai do site da Câmara (`www2.camara.leg.br/legin/...normaatualizada-pl.html`), que é oficial, traz as notas de alteração e responde a partir do ambiente de trabalho.

## 2. Objetivos, o que fica de fora, o que seria fracasso

**Objetivos**

1. **Mapa de Direito Administrativo** (doc 20), no esqueleto dos docs 18 e 19: fontes, temas por carreira com a marca "dado" ou "hipótese", ordem dos módulos, partes e dispositivos dos dois primeiros, dúvidas.
2. **Referências oficiais** `src/conteudo/referencias/lei-8112.json` e `lei-8429.json`, no mesmo formato de `constituicao.json` (`fonte`, `extraidoEm`, `ultimaEmenda` → aqui `atualizadoAte`, `dispositivos`).
3. **Script de extração** `scripts/extrair-lei.mts <lei> <chaves>` que lê a página da Câmara e regrava a referência.
4. **Conferência com várias leis:** a `base` de uma questão pode citar a 8.112, a 8.429 e a Constituição.
5. **Dois módulos em JSON validado, "em revisão"**:
   - `da-lei-8112`: Servidor público (Lei 8.112);
   - `da-improbidade`: Improbidade administrativa (Lei 8.429).
6. **Administrativo no catálogo**, depois de Constitucional: nome "Direito Administrativo", nome curto "Administrativo". O tipo de matéria `administrativo` e o ícone já existem.

**Fora deste trabalho**

- Doutrina sem lei (atos administrativos, poderes, organização). Próxima rodada, com regra própria.
- Lei 14.133 (licitações) e Lei 9.784 (processo administrativo): entram no mapa, não nestes dois módulos.
- Jurisprudência do STF como base. Vai para `duvidas`, como em Constitucional.
- Questões de Administrativo no diagnóstico. Sem elas, o convite "Descobrir meu ponto de partida" não aparece nessa trilha (regra `diagnosticoCobre`, já pronta). Registrar no doc 17 como pendência.

**Seria fracasso, mesmo funcionando**

- Gabarito contra a letra da lei, ou citação "quase igual" (como em Constitucional).
- **Ensinar texto revogado ou suspenso.** A 8.429 foi refeita pela Lei 14.230/2021, e o STF suspendeu trechos dela (ADI 7236). Questão apoiada em dispositivo revogado ou com decisão do STF não pode passar no teste.
- **Ensinar 24 meses como prazo da estabilidade.** O art. 20 da 8.112 ainda diz "24 (vinte e quatro) meses" de estágio probatório, mas a estabilidade é de três anos (CF, art. 41, EC 19). Nenhuma questão pode dar a entender que o servidor fica estável em 24 meses; se o módulo usar o art. 20, a explicação diz a diferença e o caso vai para `duvidas`.

## 3. Restrições

- As mesmas regras de módulo de Constitucional: 3 a 8 partes, 8 a 12 questões por parte, pelo menos 3 de nível ≤ 2 e 3 tipos por parte, farol de 10 a 14 questões de nível ≥ 3, explicações de até 240 caracteres, `carregarRascunho` sem problemas.
- Ids novos começam com `da-`. O progresso é salvo por id.
- Aspas só para letra de lei; fala de personagem com travessão.
- O teste lê só os arquivos do repositório, nunca a internet.
- Conteúdo da IA fica "em revisão" até a conferência do fundador.

## 4. Caminhos considerados

| Caminho                                                     | Prós                                             | Contras                                                       |
| ----------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------- |
| **A. 8.112 e Improbidade, os dois conferidos por teste** ✅ | Mesma garantia de Constitucional; muito cobrados | Atos administrativos, muito cobrado, fica para depois         |
| B. 8.112 e Atos administrativos                             | Cobre o tema doutrinário mais cobrado            | O segundo módulo não tem lei para conferir; só revisão humana |

**Escolhido pelo fundador: A.**

Sobre a fonte: a API do Senado só tem a ficha dessas leis (os links do texto dão 404); o Planalto não responde daqui. A Câmara é a fonte oficial que funciona.

## 5. Como fica

### 5.1 Referências

- Um arquivo por lei, no formato `Referencia` de `src/conteudo/referencias/lei.ts`. O campo de atualização é a lei mais recente citada nas notas do texto (ex.: "Lei nº 15.269, de 24/11/2025"), para o fundador saber até onde o texto vai.
- Chaves no formato de `constituicao.json`: `art132.IV`, `art142.p1`, `art9.caput`, `art12.I`, `art11.V`. Alínea: `art9.I.a` (a 8.429 quase não usa).
- **Situação de cada dispositivo**, lida das notas da Câmara:
  - "(Revogado…)" ou "(Revogada…)" → `revogado`;
  - nota de suspensão ou referência a ADI/ADC ("Vide ADI nº 7236", "suspenso") → `decisaoJudicial`;
  - o resto → `vigente`.
- **A Câmara não marca tudo.** A página da 8.429 só anota as ADIs 7.042 e 7.043; as suspensões da ADI 7236 (pelo que a IA sabe: art. 1º, § 8º; art. 12, §§ 1º e 10; art. 17-B, § 3º; art. 21, § 4º; art. 23-C) não aparecem. Por isso o script tem uma **lista de decisões conhecidas**, escrita à mão, com o dispositivo, a decisão e a fonte, que força `decisaoJudicial`. A lista vai para as dúvidas do doc 20, para o fundador conferir e completar; enquanto isso, esses dispositivos não servem de base.
- O texto guardado não leva as notas de redação, como em Constitucional.

### 5.2 Script

`scripts/extrair-lei.mts <8112|8429> <chaves…>`, rodado à mão. Sabe a URL da Câmara de cada lei, quebra a página em dispositivos (artigo, caput, parágrafo, inciso, alínea), mescla com as chaves já guardadas e avisa sobre dispositivos que não estão vigentes. As funções puras (quebrar o texto em dispositivos, ler a situação das notas) ficam em `lei.ts` ou num arquivo vizinho, com testes.

### 5.3 Base com várias leis

- Nos rascunhos `da-*`, toda chave da `base` tem prefixo da lei: `8112:art132.IV`, `8429:art12.I`, `cf:art37.p4`.
- A conferência recebe as referências por prefixo (`cf`, `8112`, `8429`). Chave sem prefixo continua valendo como Constituição, para os rascunhos `dc-*` não mudarem.
- Prefixo desconhecido é problema, como chave que não existe.
- As regras da conferência são as mesmas: lacuna, citação entre aspas, certo ou errado com correção (inclusive correção errada que também reproduz a lei).
- `administrativo.test.ts` roda a conferência em todas as questões de `da-*`, como `constitucional.test.ts`.

### 5.4 Catálogo

`src/conteudo/administrativo.ts` carrega os dois rascunhos; `materias.ts` ganha a entrada depois de Constitucional; `modulosEmRevisao` ganha os dois ids.

### 5.5 Mapa (doc 20)

`docs/20-mapa-direito-administrativo.md`, no esqueleto do doc 19, com a ordem dos módulos da matéria inteira (8.112, improbidade, atos, poderes, organização, licitações, processo administrativo, responsabilidade civil, controle) e as dúvidas.

## 6. O que fica com quem constrói

- A divisão em partes e os tipos por parte, dentro da seção 3. Sugestão para a 8.112: provimento e posse; estágio, estabilidade e vacância; direitos e vantagens; deveres e proibições; penalidades; processo disciplinar e prescrição. Para a 8.429: o que é improbidade e o dolo; enriquecimento ilícito (art. 9º); dano ao erário (art. 10); princípios (art. 11); sanções (art. 12); ação, acordo e prescrição.
- O nível de cada questão e a incidência, marcada como hipótese.
- Como quebrar o HTML da Câmara em dispositivos.

## 7. Verificação

- Testes, tipos e lint limpos; a conferência cobre 100% das questões `da-*` e continua cobrindo as `dc-*`.
- No navegador, a 390 px: trocar para Administrativo, ver "Administrativo ▾ · Módulo 1", fazer a parte 1 pelo gabarito, voltar a Português sem perder o progresso, sem erros no console.
- Doc 17: pendência 3 com Administrativo feito em revisão; nova pendência para as questões de Administrativo no diagnóstico.
