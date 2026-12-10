# Módulo Atos administrativos (desenho curto)

Aprovado pelo fundador em 2026-12-10 (opção 1: duas camadas). Quarto módulo de Direito Administrativo, na ordem do doc 20.

**Por quê:** atos administrativos está entre os assuntos mais cobrados (F5) e é o primeiro módulo de doutrina do mapa.

**Abordagens consideradas**

- Duas camadas (escolhida): o que tem base na Lei 9.784 passa pela conferência de sempre; o que é só doutrina fica marcado e vai para uma lista que o fundador confere.
- Pular para Processo administrativo (Lei 9.784): todo em lei, sem regra nova; adia Atos.
- Atos só com base em lei: mais seguro, mas deixa de fora atributos e classificações, que caem muito.

**Desenho**

1. **Lei 9.784 pela Câmara**, com o mesmo leitor e `scripts/extrair-lei.mts 9784 <chaves>`. Chaves com prefixo `9784:`.
2. **Marca de doutrina:** uma questão de doutrina tem na `base` uma chave `doutrina:<tema>` (por exemplo `doutrina:atributos`). A conferência aceita essas chaves sem texto de lei: por isso a questão não pode citar trecho de lei entre aspas nem ser lacuna de lei. Uma questão pode misturar chaves de lei e de doutrina.
3. **Lista para o fundador:** o gerador escreve `docs/21-atos-doutrina-para-revisar.md` com cada questão de doutrina, a resposta e a explicação. Um teste reprova se alguma questão de doutrina dos rascunhos `da-*` não estiver nessa lista.
4. **Partes:** elementos do ato; atributos; classificações e espécies; competência (delegação e avocação); motivação; extinção (anulação, revogação, convalidação, decadência). Mais o farol.
5. Incidência 0,15 (hipótese), módulo em revisão, dúvidas no doc 20.
