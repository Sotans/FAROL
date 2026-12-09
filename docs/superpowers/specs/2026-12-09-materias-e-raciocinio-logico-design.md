# Matérias livres e Raciocínio Lógico: design

> Data: 2026-12-09 · Branch: `claude/raciocinio-logico`, criada a partir de `claude/novos-tipos-de-questao` (os tipos novos ainda não estão na `main`).
> Aprovação: caminho 1 ("matéria como peça central") e "mapa antes dos módulos", escolhidos pelo fundador na conversa.

## 1. Intenção

O fundador quer **expandir com qualidade o número de matérias e módulos**. Este é o primeiro passo dessa expansão. Os 12 tipos novos de questão saem da lição de demonstração e entram em módulos de verdade, começando por Raciocínio Lógico. Até aqui, o app tinha uma trilha só, a de Português.

Duas decisões de produto já tomadas valem aqui (doc 17, seção 8):

- **Matérias livres:** a pessoa escolhe a matéria do dia. O padrão é a última matéria estudada, e ela troca quando quiser, pelo banner da Trilha.
- **"Matemática" entra como Raciocínio Lógico**, como nos editais das três carreiras.

## 2. Objetivos, o que fica de fora, o que seria fracasso

**Objetivos**

1. **Catálogo de matérias.** O app deixa de ler uma lista fixa de Português e passa a ler um catálogo: matéria → módulos. Uma matéria nova vira só conteúdo, sem mexer nas telas.
2. **Trocar de matéria pelo banner da Trilha.**
3. **Revisar, Você e a conclusão funcionam com todas as matérias.**
4. **O leitor de rascunhos em JSON aceita os 12 tipos novos.** São 9 interativos, mais caso concreto, lacuna na lei e passo a passo.
5. **Mapa de Raciocínio Lógico** (doc 18): os temas por incidência nas provas das três carreiras, a ordem dos módulos e os tipos de questão que servem a cada tema.
6. **Dois módulos completos de Raciocínio Lógico**, os dois primeiros do mapa, em JSON validado e marcados "em revisão".

**Fora deste trabalho**

- Trocar de carreira, e estudar para dois concursos ao mesmo tempo.
- Conteúdo vindo do servidor (Supabase). Os módulos continuam dentro do app.
- Módulos de Constitucional e Administrativo. Ficam para a próxima rodada, usando o mesmo catálogo.
- Diagnóstico ("Seu ponto de partida") de Raciocínio Lógico. O diagnóstico continua como está.
- Trilhas diferentes por carreira. A trilha de Raciocínio Lógico é a mesma para as três carreiras por enquanto.

**Seria fracasso, mesmo funcionando**

- **Uma resposta errada no conteúdo.** Em Raciocínio Lógico, uma conta errada derruba a confiança no app inteiro.
- **Questões que não lembram a prova.** O farol precisa soar como a banca: certo ou errado no estilo Cebraspe, múltipla escolha no estilo FGV, FCC e Vunesp.
- **Perder o progresso de quem já estuda Português.** O progresso salvo, no aparelho e na nuvem, tem de continuar valendo sem migração manual.
- **Usar tipo novo só porque existe.** Cada tipo entra onde treina melhor a nuance da parte.

## 3. Restrições

- Expo SDK 58, Expo Router, a regra de cores só nos tokens e a regra do âmbar (só no próximo passo e nas conquistas).
- O progresso é salvo por id de módulo (`ProgressoDosModulos`), e `moduloAtual` é global. Os ids existentes (`pt-virgula`, `pt-crase`) não mudam.
- Cada módulo tem de 3 a 8 partes e um farol, e o conteúdo passa por `validarModulo`. Como referência de tamanho, Vírgula tem 7 partes com 9 a 10 questões cada e 11 questões no farol.
- O conteúdo escrito pela IA só sai de "em revisão" depois da conferência do fundador.

## 4. Caminhos considerados

| Caminho                                 | Prós                                                           | Contras                                                             |
| --------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------- |
| **1. Matéria como peça central** ✅     | Matérias livres de verdade; a próxima matéria vira só conteúdo | Mexe de uma vez nos cerca de 20 pontos que leem `trilhaDePortugues` |
| 2. Encaixe no fim da lista de Português | Rápido                                                         | Fura a decisão de matérias livres e teria de ser desfeito           |
| 3. Conteúdo vindo do servidor           | Já pensa no futuro                                             | Muito trabalho antes de existir conteúdo para servir                |

**Escolhido pelo fundador: caminho 1**, com o mapa de Raciocínio Lógico feito antes dos módulos.

## 5. Como fica

### 5.1 Dados

- `Modulo['materia']` passa a ser `'portugues' | 'raciocinioLogico' | 'constitucional' | 'administrativo'`. O leitor de rascunhos aceita os mesmos valores.
- Novo `src/conteudo/materias.ts`:
  - `type Materia = { id; nome; nomeCurto; modulos: readonly Modulo[] }`;
  - `materias`, o catálogo, na ordem Português e depois Raciocínio Lógico;
  - `todosOsModulos`;
  - `materiaDoModulo(id)`;
  - `moduloPorId(id)`, que passa a buscar no catálogo inteiro.
- `trilha.ts` continua montando os módulos de Português, e um arquivo irmão monta os de Raciocínio Lógico. `modulosEmRevisao` passa a valer para todos os módulos.
- **Desbloqueio por matéria:** o 1º módulo de cada matéria já vem aberto, e os seguintes abrem quando o farol do anterior **da mesma matéria** acende. É a regra de hoje, aplicada dentro de cada matéria (`moduloLiberado(trilhaDaMateria, …)`).

### 5.2 Progresso

- `moduloAtual` continua global e passa a significar "onde a pessoa estudou por último". É isso que deixa a última matéria estudada como padrão.
- **Trocar de matéria** coloca em `moduloAtual` o módulo em andamento daquela matéria. É o primeiro módulo aberto cujo farol ainda não acendeu; se todos acenderam, é o último.
- O estado salvo não ganha campo novo, então não há migração. Um `moduloAtual` desconhecido continua caindo no primeiro módulo, como hoje.

### 5.3 Telas

- **Trilha.** O banner já mostra "Português · Módulo 1 · Tribunais". Ele ganha uma ação "Trocar matéria", com alvo de 48 px, que abre um cartão com as matérias. Cada linha mostra o nome da matéria, quantos faróis estão acesos (x de n) e o marcador "em revisão" quando houver. O cartão de módulos que já existe mostra só os módulos da matéria atual. A numeração "Módulo n" passa a contar dentro da matéria.
- **Revisar e Revisão rápida.** Juntam as questões vencidas de **todas** as matérias (`vencidasDosModulos(todosOsModulos, …)`).
- **Você.** Os faróis acesos contam em todas as matérias.
- **Conclusão.** O próximo módulo é o próximo **da mesma matéria**.
- **Meta diária, sequência e XP.** Contam lições de qualquer matéria, como se fossem uma só.
- **Laboratório.** A demonstração dos tipos novos continua lá.

### 5.4 Rascunhos com os tipos novos

- `lerRascunho` aceita os 12 tipos novos. O JSON usa os mesmos campos dos tipos do app, sem `id` nem `modo`, que são gerados pelo leitor: por exemplo, `regua` com `min`, `max`, `passo`, `inicial` e `correta`.
- O leitor aproveita as regras que já existem em `validar.ts` (`problemasDaInterativa`). Toda resposta é conferida por código:
  - régua: a resposta cai num valor do passo;
  - proporção: as montagens batem com a relação escolhida;
  - combinatória: `contarFormas` calcula o resultado;
  - tabela-verdade: o número de linhas e de casas do resultado bate com as colunas;
  - montar a frase e associação: há uma única resposta certa.
- O `LEIA-ME.md` dos rascunhos ganha um exemplo de cada tipo novo.

### 5.5 Mapa de Raciocínio Lógico (doc 18)

`docs/18-mapa-raciocinio-logico.md`, no estilo do doc 15:

- os temas de Raciocínio Lógico que aparecem nos editais de Administrativo (INSS, prefeituras), Tribunais e Policial;
- uma estimativa de incidência por tema e por banca (Cebraspe, FGV, FCC, Vunesp), com as fontes consultadas. Onde não houver dado, a incidência é marcada como **hipótese**, como já acontece com `incidencia` em `tipos.ts`;
- a ordem dos módulos;
- para cada tema, as nuances (que viram as partes) e os tipos de questão que melhor as treinam;
- as dúvidas que o fundador precisa conferir.

### 5.6 Dois módulos de Raciocínio Lógico

- Os dois primeiros temas do mapa. A hipótese inicial é "Proposições, conectivos e tabela-verdade" e "Razão, proporção e regra de três"; a escolha final sai do mapa.
- Cada módulo terá de 3 a 8 partes, com cerca de 9 questões cada, e um farol de cerca de 11 questões, como em Vírgula.
- Cada parte mistura os tipos novos com os clássicos, e o nível sobe dentro da parte.
- O farol segue o estilo das bancas: certo ou errado e múltipla escolha.
- Cada questão leva explicação, dica e, quando houver, armadilha. As dúvidas do autor vão no campo `duvidas` do rascunho.
- Os dois módulos entram em `modulosEmRevisao`.
- **Conferência das contas:** um teste refaz, por código, a conta de toda questão numérica dos dois módulos (porcentagens, regras de três, contagens) e compara com a resposta do rascunho. Para as tabelas-verdade, o teste refaz cada linha a partir dos conectivos.

## 6. Verificação

- **Testes novos:**
  - catálogo (ids únicos, todo módulo pertence a uma matéria);
  - desbloqueio por matéria;
  - troca de matéria escolhendo o módulo certo;
  - revisão juntando as matérias;
  - leitor de rascunhos com cada tipo novo, nos casos válidos e inválidos;
  - os dois rascunhos de Raciocínio Lógico passando em `validarModulo`.
- **Antes de dar como pronto:** `npx expo lint`, `npx tsc --noEmit`, `npx jest` e o export para web.
- **Fluxo no navegador (Playwright):**
  - trocar para Raciocínio Lógico e fazer uma lição com tipos novos;
  - voltar para Português e conferir que o progresso continua lá;
  - conferir a Revisão rápida juntando as duas matérias.

## 7. Decisões tomadas por quem implementa (o fundador pode mudar)

- O 1º módulo de cada matéria já vem aberto.
- A ordem do catálogo é Português e depois Raciocínio Lógico.
- A trilha de Raciocínio Lógico é a mesma para as três carreiras.
- O trabalho vai numa branch nova, `claude/raciocinio-logico`, empilhada sobre `claude/novos-tipos-de-questao`. O PR dela só faz sentido depois do PR dos tipos novos.
- O visual do cartão "Trocar matéria" segue os cartões que já existem na Trilha.

## 8. O que fica para quem implementar

- Como dividir cada tema em partes (sai do mapa).
- O texto exato das questões, das explicações e das dicas.
- Os nomes curtos das matérias no banner.
