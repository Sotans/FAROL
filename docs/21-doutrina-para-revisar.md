# Questões de doutrina e jurisprudência para revisar

Gerado por `node scripts/listar-doutrina.mts`; não edite à mão. Estas questões têm na base uma chave `doutrina:<tema>` ou `jurisprudencia:<tema>` e não passam pela conferência contra a letra da lei (cada módulo tem seu desenho em `docs/superpowers/specs/`; a regra das duas camadas vem de `2026-12-10-atos-administrativos-design.md`). Cada uma precisa da conferência do fundador antes de o módulo sair de "em revisão".

## Atos administrativos (`da-atos`)

### Parte 1: Elementos do ato

- [ ] `da-atos p1-1` (elementos): É elemento (requisito) do ato administrativo? Arraste.
  - Resposta: Competência → É elemento; Finalidade → É elemento; Forma → É elemento; Motivo → É elemento; Objeto → É elemento; Imperatividade → Não é elemento
  - Explicação: Os cinco elementos são competência, finalidade, forma, motivo e objeto. Imperatividade é atributo, não elemento.

- [ ] `da-atos p1-2` (elementos): Qual elemento do ato responde à pergunta: por que o ato foi praticado?
  - Resposta: Motivo
  - Explicação: Motivo é a situação de fato e de direito que leva ao ato. Objeto é o efeito que o ato produz; finalidade, o interesse público visado.

- [ ] `da-atos p1-3` (elementos): Para a doutrina majoritária, competência, finalidade e forma são elementos sempre vinculados.
  - Resposta: Certo
  - Explicação: Competência, finalidade e forma são definidas pela lei. O mérito, quando existe, está no motivo e no objeto.

- [ ] `da-atos p1-4` (elementos): Um prefeito desapropria o terreno de um adversário político só para prejudicá-lo, alegando interesse público. Qual elemento do ato está viciado?
  - Resposta: A finalidade: houve desvio de finalidade (desvio de poder)
  - Explicação: Usar a competência para fim diferente do interesse público é desvio de finalidade, também chamado desvio de poder.

- [ ] `da-atos p1-5` (elementos): Um chefe de seção aplica uma suspensão que a lei reserva ao diretor do órgão. Que vício é esse?
  - Resposta: Excesso de poder, vício de competência
  - Explicação: Quem age além da competência que a lei lhe deu comete excesso de poder. Excesso e desvio são as duas espécies de abuso de poder.

- [ ] `da-atos p1-6` (elementos): O mérito do ato administrativo, quando existe, está no motivo e no objeto.
  - Resposta: Certo
  - Explicação: Nos atos discricionários, a lei deixa ao administrador avaliar a conveniência e a oportunidade do motivo e do objeto. Isso é o mérito.

- [ ] `da-atos p1-7` (elementos): O objeto do ato administrativo é:
  - Resposta: O efeito jurídico imediato que o ato produz
  - Explicação: Objeto, ou conteúdo, é o efeito imediato do ato: conceder, punir, nomear. Finalidade é o efeito mediato, o interesse público.

- [ ] `da-atos p1-8` (elementos): Abuso de poder é gênero, do qual excesso de poder e desvio de finalidade são espécies.
  - Resposta: Certo
  - Explicação: Excesso de poder vicia a competência; desvio de finalidade vicia a finalidade. Os dois são abuso de poder.

- [ ] `da-atos p1-9` (elementos): Vinculado ou pode ser discricionário? Arraste.
  - Resposta: Competência → Sempre vinculado; Finalidade → Sempre vinculado; Forma → Sempre vinculado; Motivo → Pode ser discricionário; Objeto → Pode ser discricionário
  - Explicação: Competência, finalidade e forma vêm da lei. Motivo e objeto podem deixar margem de escolha ao administrador.

### Parte 2: Atributos

- [ ] `da-atos p2-1` (atributos): É atributo do ato administrativo? Arraste.
  - Resposta: Presunção de legitimidade → É atributo; Imperatividade → É atributo; Autoexecutoriedade → É atributo; Tipicidade → É atributo; Finalidade → Não é atributo
  - Explicação: Os atributos são presunção de legitimidade, imperatividade, autoexecutoriedade e tipicidade. Finalidade é elemento.

- [ ] `da-atos p2-2` (atributos): A presunção de legitimidade é relativa: admite prova em contrário, que cabe a quem alega o vício.
  - Resposta: Certo
  - Explicação: É presunção relativa (iuris tantum). O ato vale até que se prove o vício, e o ônus da prova é de quem o contesta.

- [ ] `da-atos p2-3` (atributos): Qual atributo permite à Administração impor obrigações ao particular, sem a concordância dele?
  - Resposta: Imperatividade
  - Explicação: Imperatividade é a imposição unilateral de obrigações a terceiros, independentemente da concordância deles.

- [ ] `da-atos p2-4` (atributos): A vigilância sanitária encontra alimento estragado num restaurante e o apreende na hora, sem ordem judicial. Que atributo permite isso?
  - Resposta: Autoexecutoriedade
  - Explicação: Autoexecutoriedade permite à Administração executar seus atos por meios próprios, sem precisar do Judiciário, quando a lei autoriza ou há urgência.

- [ ] `da-atos p2-5` (atributos): Todos os atos administrativos têm imperatividade.
  - Resposta: Errado
  - Explicação: Atos negociais, como licença e autorização, e atos enunciativos, como certidões, não impõem obrigação: não têm imperatividade.

- [ ] `da-atos p2-6` (atributos): A cobrança de multa administrativa não paga é autoexecutória: a Administração pode tomar os bens do devedor por conta própria.
  - Resposta: Errado
  - Explicação: A multa é imposta pela Administração, mas a cobrança forçada depende de execução fiscal no Judiciário. Não é autoexecutória.

- [ ] `da-atos p2-7` (atributos): A presunção de legitimidade alcança:
  - Resposta: Todos os atos administrativos
  - Explicação: É o único atributo presente em todos os atos: decorre de a Administração só poder agir conforme a lei.

- [ ] `da-atos p2-8` (atributos): Tipicidade significa que o ato deve corresponder a uma figura definida previamente pela lei.
  - Resposta: Certo
  - Explicação: É o atributo apontado por Di Pietro: para cada fim, a lei prevê um ato típico, o que impede atos inominados que restrinjam direitos.

- [ ] `da-atos p2-9` (atributos): Um contribuinte diz que o auto de infração que recebeu é falso, mas não apresenta prova. Como fica o auto?
  - Resposta: Continua valendo: o ato se presume legítimo e verdadeiro até prova em contrário
  - Explicação: Pela presunção de legitimidade e veracidade, o ato produz efeitos até que se prove o vício, e a prova cabe a quem contesta.

### Parte 3: Classificações e espécies

- [ ] `da-atos p3-1` (classificacoes): No ato vinculado, a lei define todos os elementos, sem margem de escolha para o administrador.
  - Resposta: Certo
  - Explicação: No ato vinculado, preenchidos os requisitos, a Administração é obrigada a praticá-lo. No discricionário, há margem de conveniência e oportunidade.

- [ ] `da-atos p3-2` (classificacoes): O ato que resulta da manifestação de dois ou mais órgãos, cujas vontades se fundem num ato único, é:
  - Resposta: Complexo
  - Explicação: No ato complexo, as vontades se somam e formam um só ato. No composto, há um ato principal e outro que o aprova ou confirma.

- [ ] `da-atos p3-3` (classificacoes): No ato composto, a vontade de um órgão produz o ato e outro órgão apenas o aprova, ratifica ou dá o visto.
  - Resposta: Certo
  - Explicação: O composto tem um ato principal e um acessório, como a aprovação ou o visto. É diferente do complexo, em que as vontades se fundem.

- [ ] `da-atos p3-4` (especies): Qual é a espécie de cada ato? Arraste.
  - Resposta: Licença para construir → Negocial; Autorização de uso de bem público → Negocial; Certidão → Enunciativo; Parecer → Enunciativo
  - Explicação: Negociais atendem a um pedido do particular, como licença e autorização. Enunciativos certificam ou opinam, como certidão e parecer.

- [ ] `da-atos p3-5` (especies, classificacoes): Um cidadão cumpre todos os requisitos da lei para obter licença para construir, mas a prefeitura nega, dizendo que prefere não liberar obras no bairro. A negativa é válida?
  - Resposta: Não: a licença é ato vinculado; cumpridos os requisitos, ela deve ser concedida
  - Explicação: Licença é ato negocial vinculado e, em regra, definitivo. Diferente da autorização, que é discricionária e precária.

- [ ] `da-atos p3-6` (especies): A autorização é ato discricionário e precário: a Administração pode revogá-la a qualquer tempo, em regra sem indenizar.
  - Resposta: Certo
  - Explicação: Autorização atende a interesse predominante do particular, a critério da Administração, e pode ser desfeita quando deixar de ser conveniente.

- [ ] `da-atos p3-7` (especies): Portarias, circulares e ordens de serviço, que organizam o funcionamento interno, são atos:
  - Resposta: Ordinatórios
  - Explicação: Atos ordinatórios disciplinam o funcionamento da Administração e a conduta dos agentes. Normativos, como decretos e regulamentos, têm comando geral.

- [ ] `da-atos p3-8` (especies): Qual é a espécie de cada ato? Arraste.
  - Resposta: Decreto regulamentar → Normativo; Regimento → Normativo; Multa → Punitivo; Interdição de estabelecimento → Punitivo
  - Explicação: Normativos trazem comandos gerais, como decretos e regimentos. Punitivos aplicam sanções, como multa e interdição.

- [ ] `da-atos p3-9` (classificacoes): O ato discricionário está livre de controle do Judiciário em todos os seus aspectos.
  - Resposta: Errado
  - Explicação: O Judiciário controla a legalidade de qualquer ato, inclusive do discricionário: competência, forma, finalidade e os limites da lei. Só não substitui o mérito.

### Parte 5: Motivação

- [ ] `da-atos p5-5` (motivos-determinantes): Pela teoria dos motivos determinantes, o motivo declarado vincula a validade do ato: se for falso, o ato é nulo.
  - Resposta: Certo
  - Explicação: O administrador fica preso ao motivo que declarou. Se o motivo não existe ou é falso, o ato cai.

- [ ] `da-atos p5-6` (motivos-determinantes): Um servidor ocupante de cargo em comissão é exonerado, e o ato diz que foi por falta de recursos. Uma semana depois, outra pessoa é nomeada para o mesmo cargo. Como fica a exoneração?
  - Resposta: Pode ser anulada: o motivo declarado se mostrou falso
  - Explicação: A exoneração de cargo em comissão dispensa motivo, mas, se o motivo for declarado, ele vincula. Motivo falso torna o ato inválido.

- [ ] `da-atos p5-9` (motivos-determinantes): Motivo e motivação são a mesma coisa.
  - Resposta: Errado
  - Explicação: Motivo é a situação de fato e de direito que leva ao ato. Motivação é a exposição escrita desse motivo.

### Parte 6: Extinção: anulação, revogação e convalidação

- [ ] `da-atos p6-2` (extincao): Anulação ou revogação? Arraste.
  - Resposta: Motivo: ilegalidade → Anulação; Pode ser feita pelo Judiciário → Anulação; Efeitos retroativos (ex tunc) → Anulação; Motivo: conveniência e oportunidade → Revogação; Efeitos daqui para frente (ex nunc) → Revogação
  - Explicação: Anula-se o ato ilegal, com efeito retroativo, pela Administração ou pelo Judiciário. Revoga-se o ato legal inconveniente, sem retroagir, só pela Administração.

- [ ] `da-atos p6-7` (extincao): O vício pode ser convalidado? Arraste.
  - Resposta: Competência não exclusiva → Em regra, sanável; Forma não essencial → Em regra, sanável; Desvio de finalidade → Em regra, insanável; Motivo inexistente → Em regra, insanável
  - Explicação: Para a doutrina, só vícios de competência (não exclusiva) e de forma (não essencial) são sanáveis. Finalidade, motivo e objeto não se convalidam.

- [ ] `da-atos p6-8` (extincao): O Judiciário pode revogar um ato administrativo do Executivo por considerá-lo inconveniente.
  - Resposta: Errado
  - Explicação: Revogação é juízo de mérito, exclusivo da Administração que praticou o ato. O Judiciário anula atos ilegais, mas não revoga atos de outro Poder.

- [ ] `da-atos p6-9` (extincao): Qual destes atos não pode ser revogado?
  - Resposta: Um ato vinculado
  - Explicação: Ato vinculado não tem mérito a reavaliar, então não se revoga. Também não se revogam atos que já geraram direitos adquiridos ou já exauriram seus efeitos.

### Farol

- [ ] `da-atos farol-1` (elementos): Um delegado de polícia remove um subordinado para cidade distante como castigo por uma falta, sem processo disciplinar. Qual é o vício?
  - Resposta: Desvio de finalidade: a remoção foi usada como punição
  - Explicação: A remoção serve ao interesse do serviço. Usá-la para punir desvia a finalidade do ato, mesmo que o delegado tenha competência para remover.

- [ ] `da-atos farol-2` (atributos, especies): Uma licença para construir tem imperatividade, porque obriga o particular a construir.
  - Resposta: Errado
  - Explicação: A licença atende a um pedido do particular e não lhe impõe obrigação: atos negociais não têm imperatividade.

- [ ] `da-atos farol-4` (extincao): Sobre anulação e revogação, é correto afirmar:
  - Resposta: A anulação tem efeitos retroativos; a revogação respeita os direitos adquiridos
  - Explicação: A anulação retroage e, para atos favoráveis, decai em cinco anos sem má-fé. A revogação não retroage, respeita direitos adquiridos e é só da Administração.

- [ ] `da-atos farol-6` (classificacoes): Um decreto precisa da assinatura do Presidente e do referendo de um Ministro para existir. Pela classificação mais citada nas provas, que ato é esse?
  - Resposta: Complexo: as duas vontades formam um ato só
  - Explicação: É o exemplo clássico das bancas de ato complexo: vontades de órgãos diferentes se fundem num único ato.

- [ ] `da-atos farol-7` (atributos): A presunção de legitimidade impede o Judiciário de anular o ato.
  - Resposta: Errado
  - Explicação: A presunção é relativa: transfere a prova a quem contesta, mas não impede o controle judicial da legalidade.

- [ ] `da-atos farol-9` (extincao): Um ato foi assinado por servidor sem competência, numa matéria que não é exclusiva da autoridade competente. Não houve prejuízo a ninguém. O que a autoridade competente pode fazer?
  - Resposta: Convalidar o ato, ratificando-o
  - Explicação: Vício de competência não exclusiva é sanável: a autoridade competente pode ratificar o ato, se não houver lesão ao interesse público nem a terceiros (art. 55).

- [ ] `da-atos farol-10` (motivos-determinantes): Se a lei dispensa a motivação, o motivo que o administrador declarar por escrito não vincula o ato.
  - Resposta: Errado
  - Explicação: Mesmo quando a motivação é dispensada, o motivo declarado vincula: é a teoria dos motivos determinantes.

- [ ] `da-atos farol-11` (especies): Qual destes é ato enunciativo?
  - Resposta: Atestado
  - Explicação: Atos enunciativos certificam ou atestam um fato ou dão uma opinião: certidão, atestado e parecer.

## Controle da administração (`da-controle`)

### Parte 1: Conceito e classificações

- [ ] `da-controle p1-1` (classificacao): O controle exercido por um Poder sobre os atos de outro Poder é:
  - Resposta: Externo
  - Explicação: Controle externo vem de fora da estrutura controlada, como o do Congresso sobre o Executivo. Interno é o de dentro do mesmo Poder.

- [ ] `da-controle p1-2` (classificacao): O controle de legalidade verifica se o ato está conforme a lei; o controle de mérito, se é conveniente e oportuno.
  - Resposta: Certo
  - Explicação: Legalidade é conformidade com o direito. Mérito é a escolha de conveniência e oportunidade, própria de quem tem a competência.

- [ ] `da-controle p1-3` (classificacao): Controle prévio ou posterior? Arraste.
  - Resposta: Autorização do Senado para empréstimo externo de um estado → Prévio; Aprovação de minuta de edital pela assessoria jurídica → Prévio; Julgamento de contas pelo Tribunal de Contas → Posterior; Anulação de ato ilegal já praticado → Posterior
  - Explicação: Prévio vem antes do ato e condiciona sua validade ou eficácia. Posterior revê o que já foi feito, para confirmar, corrigir ou desfazer.

- [ ] `da-controle p1-5` (classificacao): O controle exercido pelo superior hierárquico sobre os atos do subordinado é:
  - Resposta: Interno e hierárquico
  - Explicação: Dentro da mesma pessoa jurídica, o superior controla o subordinado de forma ampla, de ofício, por legalidade e mérito.

- [ ] `da-controle p1-6` (classificacao): O controle finalístico (tutela) sobre as entidades da administração indireta pressupõe hierarquia.
  - Resposta: Errado
  - Explicação: A tutela é controle de vinculação, sem hierarquia, e só nos limites da lei. O controle hierárquico é o que se dá entre órgãos.

- [ ] `da-controle p1-9` (controle-social): O controle exercido pelo cidadão, como na ação popular ou na denúncia ao Tribunal de Contas, é chamado de controle social ou popular.
  - Resposta: Certo
  - Explicação: Além dos Poderes, a sociedade controla a Administração por instrumentos que a Constituição lhe dá.

### Parte 2: Controle administrativo

- [ ] `da-controle p2-7` (recurso-improprio): O recurso dirigido ao ministério contra decisão de uma autarquia vinculada chama-se:
  - Resposta: Recurso hierárquico impróprio
  - Explicação: É impróprio porque não há hierarquia entre autarquia e ministério. Só cabe quando a lei o prevê expressamente.

### Parte 4: Tribunal de Contas

- [ ] `da-controle p4-10` (tc-natureza): O Tribunal de Contas é órgão auxiliar do Legislativo no controle externo, mas não é subordinado a ele.
  - Resposta: Certo
  - Explicação: A doutrina e o STF reconhecem ao Tribunal de Contas autonomia: auxilia o Congresso, com competências próprias, sem hierarquia.

### Parte 6: Controle judicial

- [ ] `da-controle p6-2` (controle-judicial): No Brasil vigora a jurisdição una: as decisões administrativas podem ser revistas pelo Poder Judiciário.
  - Resposta: Certo
  - Explicação: Não há contencioso administrativo com coisa julgada própria, como na França. A última palavra é do Judiciário.

- [ ] `da-controle p6-3` (controle-judicial): O controle judicial do ato administrativo é de legalidade; a escolha de mérito (conveniência e oportunidade) fica com a Administração.
  - Resposta: Certo
  - Explicação: O controle judicial verifica a conformidade com o direito. Substituir a escolha legítima do administrador violaria a separação dos Poderes.

- [ ] `da-controle p6-7` (controle-judicial): Um prefeito escolheu, entre duas opções legais e razoáveis, construir uma praça em vez de uma quadra. Um morador pede na Justiça que se troque a escolha. O pedido:
  - Resposta: Não deve ser acolhido: o controle judicial não substitui escolha legítima de mérito
  - Explicação: Sem ilegalidade, desvio de finalidade ou falta de razoabilidade, o mérito é do administrador.

- [ ] `da-controle p6-8` (mandado-seguranca): Pela Lei 12.016, o direito de impetrar mandado de segurança se extingue em cento e vinte dias, contados da ciência do ato impugnado.
  - Resposta: Certo
  - Explicação: É o prazo decadencial do art. 23 da Lei 12.016/2009. Passado o prazo, resta a via ordinária.

- [ ] `da-controle p6-9` (controle-judicial): O controle judicial alcança o ato discricionário quando há desvio de finalidade ou falta de razoabilidade.
  - Resposta: Certo
  - Explicação: Discricionariedade não é arbítrio. Desvio de finalidade, motivos falsos e desproporção são vícios de legalidade em sentido amplo.

### Farol

- [ ] `da-controle farol-6` (controle-judicial): Em respeito à separação dos Poderes, o Poder Judiciário não pode anular ato administrativo discricionário.
  - Resposta: Errado
  - Explicação: O ato discricionário também se sujeita ao controle de legalidade, inclusive de motivos, finalidade e razoabilidade.

### Jurisprudência

- [ ] `da-controle p2-2` (sumula-473): Pela Súmula 473 do STF, a Administração pode anular seus atos ilegais e revogar os inconvenientes, ressalvada a apreciação judicial.
  - Resposta: Certo
  - Explicação: A Súmula 473 resume a autotutela: anulação por ilegalidade, revogação por conveniência, respeitados os direitos adquiridos.

- [ ] `da-controle p2-9` (sumula-346): Pela Súmula 346 do STF, a Administração Pública pode declarar a nulidade dos seus próprios atos.
  - Resposta: Certo
  - Explicação: A Súmula 346 é a origem da autotutela; a Súmula 473 a completou, com a revogação e a ressalva da via judicial.

- [ ] `da-controle p4-5` (sv-3): Pela Súmula Vinculante 3, o TCU assegura contraditório e ampla defesa quando a decisão puder anular ato que beneficie o interessado, exceto na apreciação inicial de aposentadoria, reforma e pensão.
  - Resposta: Certo
  - Explicação: A SV 3 exige contraditório quando o Tribunal pode desfazer ato favorável, mas dispensa no registro inicial da aposentadoria, ato complexo.

- [ ] `da-controle farol-1` (sumula-473): Pela Súmula 473 do STF, a anulação de ato ilegal pela Administração depende de autorização judicial.
  - Resposta: Errado
  - Explicação: A autotutela dispensa o Judiciário: a Administração anula seus atos ilegais por conta própria, ressalvada a apreciação judicial depois.

- [ ] `da-controle farol-9` (sv-3): Pela Súmula Vinculante 3, o TCU deve garantir contraditório antes de negar registro à aposentadoria, mesmo na apreciação inicial.
  - Resposta: Errado
  - Explicação: A SV 3 excetua justamente a apreciação da legalidade do ato inicial de aposentadoria, reforma e pensão.

## Organização administrativa (`da-organizacao`)

### Parte 1: Centralização, descentralização e desconcentração

- [ ] `da-organizacao p1-1` (descentralizacao): Quando a União cria uma autarquia e lhe transfere a execução de um serviço, ocorre:
  - Resposta: Descentralização
  - Explicação: Descentralizar é distribuir a atividade a outra pessoa jurídica. Desconcentrar é distribuí-la entre órgãos dentro da mesma pessoa.

- [ ] `da-organizacao p1-2` (desconcentracao): Um ministério cria, dentro da sua estrutura, uma secretaria para cuidar de um tema. Isso é:
  - Resposta: Desconcentração
  - Explicação: Na desconcentração a atividade fica na mesma pessoa jurídica e é repartida entre órgãos, com hierarquia entre eles.

- [ ] `da-organizacao p1-3` (desconcentracao): Na desconcentração há hierarquia entre os órgãos; na descentralização, a relação entre o ente e a entidade criada é de vinculação, sem hierarquia.
  - Resposta: Certo
  - Explicação: Órgãos da mesma pessoa se subordinam. Entre o ente político e a entidade da indireta há só controle finalístico, a tutela.

- [ ] `da-organizacao p1-4` (descentralizacao, desconcentracao): Descentralização ou desconcentração? Arraste.
  - Resposta: Criação de uma autarquia → Descentralização; Concessão de serviço a empresa privada → Descentralização; Criação de uma fundação pública → Descentralização; Criação de uma secretaria num ministério → Desconcentração; Divisão de uma autarquia em superintendências regionais → Desconcentração
  - Explicação: Descentralizar envolve outra pessoa: entidade da indireta ou particular. Desconcentrar é repartir entre órgãos, até dentro de uma autarquia.

- [ ] `da-organizacao p1-5` (desconcentracao): Só a Administração direta pode desconcentrar; autarquias e fundações não se dividem em órgãos.
  - Resposta: Errado
  - Explicação: Toda pessoa jurídica pode desconcentrar. Uma autarquia federal, por exemplo, tem órgãos internos e superintendências regionais.

- [ ] `da-organizacao p1-6` (descentralizacao): Na descentralização por outorga (ou por serviços), a lei:
  - Resposta: Cria a entidade e lhe transfere a titularidade e a execução do serviço
  - Explicação: Na outorga, feita por lei, a entidade da indireta recebe titularidade e execução. Na delegação, por contrato ou ato, o particular recebe só a execução.

- [ ] `da-organizacao p1-7` (descentralizacao): O município firma contrato de concessão com uma empresa privada para operar o transporte coletivo. Que forma de descentralização é essa?
  - Resposta: Por delegação (ou por colaboração): o particular recebe só a execução do serviço
  - Explicação: A delegação a particular, por concessão ou permissão, transfere só a execução. A titularidade do serviço continua com o poder público.

- [ ] `da-organizacao p1-8` (tutela): A tutela (controle finalístico) do ente político sobre a autarquia só se exerce nos limites e pelas formas que a lei prevê.
  - Resposta: Certo
  - Explicação: Não há hierarquia entre o ente e a autarquia. O controle é de finalidade e depende de previsão legal: não se presume.

### Parte 2: Órgãos públicos

- [ ] `da-organizacao p2-3` (teoria-do-orgao): Pela teoria do órgão, adotada no Brasil, a atuação do agente é imputada à pessoa jurídica a que ele pertence.
  - Resposta: Certo
  - Explicação: É a teoria de Otto Gierke: a vontade do agente é atribuída à pessoa jurídica. Substituiu as teorias do mandato e da representação.

- [ ] `da-organizacao p2-4` (orgao): Os órgãos públicos têm personalidade jurídica própria e, por isso, respondem em nome próprio pelos danos que causam.
  - Resposta: Errado
  - Explicação: Órgão é centro de competência sem personalidade. Quem responde é a pessoa jurídica a que ele pertence.

- [ ] `da-organizacao p2-5` (teoria-do-orgao): Teoria do órgão ou teoria superada? Arraste.
  - Resposta: O agente atua como parte da pessoa jurídica → Teoria do órgão; A vontade do agente é imputada ao Estado → Teoria do órgão; O agente é mandatário do Estado → Teoria superada; O agente é representante, como um tutor → Teoria superada
  - Explicação: As teorias do mandato e da representação foram superadas: o Estado não outorga mandato nem é incapaz. Vale a imputação.

- [ ] `da-organizacao p2-6` (orgao): Em regra, órgãos não têm capacidade processual. A doutrina e a jurisprudência admitem exceção para:
  - Resposta: Órgãos independentes e autônomos, na defesa das suas prerrogativas
  - Explicação: Mesas das Casas legislativas e tribunais, por exemplo, podem ir a juízo para defender suas competências, por mandado de segurança.

- [ ] `da-organizacao p2-7` (classificacao-orgaos): Classifique o órgão pela posição estatal. Arraste.
  - Resposta: Câmara dos Deputados → Independente; Presidência da República → Independente; Tribunal de Contas → Independente; Ministério da Saúde → Autônomo; Secretaria de Estado da Fazenda → Autônomo
  - Explicação: Independentes vêm da Constituição e não se subordinam a ninguém. Autônomos ficam logo abaixo deles, com autonomia administrativa e financeira.

- [ ] `da-organizacao p2-8` (classificacao-orgaos): Órgão composto é o que reúne na sua estrutura outros órgãos menores; órgão simples não tem outros órgãos dentro de si.
  - Resposta: Certo
  - Explicação: Quanto à estrutura, o órgão é simples (unitário) ou composto. Um ministério, com secretarias e departamentos, é composto.

- [ ] `da-organizacao p2-9` (classificacao-orgaos): Quanto à atuação funcional, um órgão cuja decisão depende da vontade de vários membros, como um conselho, é:
  - Resposta: Colegiado
  - Explicação: Órgão singular decide pela vontade de um agente; colegiado, pela vontade conjunta de vários.

### Parte 3: Administração direta e indireta

- [ ] `da-organizacao p3-9` (administracao-indireta): Toda entidade da Administração indireta está sujeita ao controle externo do Tribunal de Contas.
  - Resposta: Certo
  - Explicação: Autarquias, fundações e estatais gerem recursos públicos e prestam contas. O controle do Tribunal de Contas alcança toda a indireta.

### Parte 4: Autarquias

- [ ] `da-organizacao p4-3` (autarquia): A autarquia é pessoa jurídica de direito público.
  - Resposta: Certo
  - Explicação: Por executar atividade típica de Estado, a autarquia tem personalidade de direito público, com prerrogativas e sujeições desse regime.

- [ ] `da-organizacao p4-4` (autarquia): A autarquia é subordinada hierarquicamente ao ministério a que se vincula.
  - Resposta: Errado
  - Explicação: A autarquia é vinculada, não subordinada: sofre só controle finalístico (supervisão ministerial). Não há hierarquia.

- [ ] `da-organizacao p4-5` (autarquia): Vale para a autarquia? Arraste.
  - Resposta: Bens públicos, impenhoráveis → Vale; Prazos processuais em dobro → Vale; Imunidade de impostos ligados às suas finalidades → Vale; Falência → Não vale; Contratar sem licitação, como empresa privada → Não vale
  - Explicação: A autarquia tem as prerrogativas da Fazenda Pública: bens impenhoráveis, prazos diferenciados, imunidade recíproca. Não se sujeita à falência.

- [ ] `da-organizacao p4-6` (autarquia): A autarquia responde objetivamente pelos danos que seus agentes causarem a terceiros, e o ente que a criou responde só de forma subsidiária.
  - Resposta: Certo
  - Explicação: Pessoa de direito público, a autarquia responde de forma objetiva (CF, art. 37, § 6º). Esgotado o patrimônio dela, responde o ente político.

- [ ] `da-organizacao p4-7` (agencias-reguladoras): As agências reguladoras federais são, em regra, criadas como:
  - Resposta: Autarquias em regime especial
  - Explicação: Agências reguladoras são autarquias especiais: dirigentes com mandato fixo e maior autonomia diante do ministério.

- [ ] `da-organizacao p4-8` (agencias-reguladoras): O Presidente quer exonerar, sem motivo, o diretor de uma agência reguladora no meio do mandato. Isso é possível?
  - Resposta: Em regra, não: o mandato fixo é o que torna a agência uma autarquia especial
  - Explicação: O mandato fixo dos dirigentes dá à agência autonomia reforçada. A perda do cargo antes do fim do mandato só ocorre nos casos que a lei prevê.

- [ ] `da-organizacao p4-9` (autarquia): Os conselhos de fiscalização profissional, como o CREA, têm natureza de autarquia, salvo a OAB, que o STF trata como entidade sui generis.
  - Resposta: Certo
  - Explicação: O STF reconhece natureza autárquica aos conselhos profissionais (ADI 1.717). Para a OAB, decidiu na ADI 3.026 que não integra a indireta.

### Parte 5: Fundações públicas

- [ ] `da-organizacao p5-4` (fundacao-publica): Para o STF e a maioria da doutrina, a fundação pública pode ter personalidade:
  - Resposta: De direito público ou de direito privado, conforme a lei que a institui
  - Explicação: O tema é divergente. Prevalece que o ente escolhe: a fundação de direito público é criada por lei; a de direito privado, autorizada por lei.

- [ ] `da-organizacao p5-5` (fundacao-publica): A fundação pública de direito público é espécie de autarquia, chamada fundação autárquica.
  - Resposta: Certo
  - Explicação: Com personalidade de direito público, a fundação segue o regime das autarquias: criada por lei, com as mesmas prerrogativas.

- [ ] `da-organizacao p5-6` (fundacao-publica): Qual espécie de fundação pública? Arraste.
  - Resposta: Criada diretamente por lei → Direito público; Tem as prerrogativas da autarquia → Direito público; Nasce com o registro da escritura → Direito privado; A lei só autoriza a instituição → Direito privado
  - Explicação: A de direito público nasce da lei, como autarquia. A de direito privado precisa de lei autorizadora e do registro.

- [ ] `da-organizacao p5-7` (fundacao-publica): Uma fundação de direito público estadual deve indenizar um particular e tenta fazer o pagamento fora da ordem de precatórios. Como deve pagar?
  - Resposta: Por precatório, como Fazenda Pública
  - Explicação: Fundação de direito público tem regime de autarquia: bens públicos, impenhoráveis, e pagamento de condenações por precatório.

- [ ] `da-organizacao p5-9` (fundacao-publica): Os empregados de uma fundação pública de direito privado podem ser contratados sem concurso público.
  - Resposta: Errado
  - Explicação: Mesmo de direito privado, a fundação integra a indireta e se sujeita ao art. 37 da Constituição, inclusive ao concurso.

### Parte 6: Empresas públicas e sociedades de economia mista

- [ ] `da-organizacao p6-1` (estatais): Empresa pública ou sociedade de economia mista? Arraste.
  - Resposta: Capital 100% público → Empresa pública; Pode adotar qualquer forma societária → Empresa pública; Capital público e privado, com controle público → Economia mista; Sempre sociedade anônima → Economia mista
  - Explicação: Na empresa pública o capital é todo público e a forma é livre. Na economia mista, há capital privado, a forma é S.A. e a maioria votante é pública.

- [ ] `da-organizacao p6-2` (estatais): Empresas públicas e sociedades de economia mista são pessoas jurídicas de direito privado.
  - Resposta: Certo
  - Explicação: Ambas têm personalidade de direito privado, ainda que sujeitas a regras de direito público, como concurso e licitação: o regime é híbrido.

- [ ] `da-organizacao p6-6` (estatais): As estatais são instituídas por autorização em lei específica e adquirem personalidade com o registro dos atos constitutivos.
  - Resposta: Certo
  - Explicação: A lei autoriza (CF, art. 37, XIX). A pessoa nasce depois, com o registro na Junta Comercial, como as empresas privadas.

- [ ] `da-organizacao p6-7` (estatais): Uma empresa pública federal sofre condenação e o credor pede a penhora de um imóvel dela, usado na atividade econômica que explora em concorrência. A penhora:
  - Resposta: Em regra, é possível: a estatal que explora atividade econômica em concorrência segue o regime privado
  - Explicação: Bens de estatal são privados. O STF afasta a penhora só quando a estatal presta serviço público em regime não concorrencial, como os Correios.

- [ ] `da-organizacao p6-8` (estatais): Pela Lei 11.101/2005, empresas públicas e sociedades de economia mista não se sujeitam à falência.
  - Resposta: Certo
  - Explicação: O art. 2º, I, da Lei 11.101 exclui as estatais da falência. Há debate doutrinário quanto às que exploram atividade econômica.

- [ ] `da-organizacao p6-10` (estatais): Em regra, as licitações e os contratos das estatais seguem a Lei 13.303/2016, e não a Lei 14.133.
  - Resposta: Certo
  - Explicação: A Lei 14.133 exclui de seu âmbito as estatais, que seguem a Lei 13.303 em licitações e contratos.

### Farol

- [ ] `da-organizacao farol-1` (descentralizacao): O Estado cria por lei uma autarquia e lhe transfere um serviço; depois, a autarquia cria superintendências regionais. Há, nessa ordem:
  - Resposta: Descentralização e desconcentração
  - Explicação: Criar a autarquia é descentralizar: nasce outra pessoa. Dividi-la em superintendências é desconcentrar: ficam órgãos da mesma pessoa.

- [ ] `da-organizacao farol-3` (autarquia): Entre a União e uma autarquia federal há hierarquia, o que permite ao ministro rever de ofício qualquer ato da autarquia.
  - Resposta: Errado
  - Explicação: Há só vinculação e tutela. O recurso hierárquico impróprio, ao ministério, só cabe quando a lei o prevê.

- [ ] `da-organizacao farol-4` (orgao): Um servidor de uma secretaria estadual causa um acidente com o carro oficial. A vítima quer processar a secretaria. Quem deve figurar no polo passivo?
  - Resposta: O Estado, pessoa jurídica a que a secretaria pertence
  - Explicação: A secretaria é órgão, sem personalidade. Pela teoria do órgão, a conduta se imputa ao Estado, que responde de forma objetiva.

- [ ] `da-organizacao farol-7` (fundacao-publica): Uma fundação pública de direito privado:
  - Resposta: É instituída por autorização legislativa e nasce com o registro da escritura
  - Explicação: A de direito privado segue o Decreto-Lei 200: autorização legislativa e registro civil. Quem nasce da lei é a de direito público.

- [ ] `da-organizacao farol-12` (administracao-indireta): Regime predominante: direito público ou privado? Arraste.
  - Resposta: Autarquia → Público; Fundação autárquica → Público; Agência reguladora → Público; Empresa pública → Privado; Sociedade de economia mista → Privado; Fundação autorizada por lei e registrada → Privado
  - Explicação: Autarquias, fundações autárquicas e agências são de direito público. Estatais e fundações registradas são de direito privado, com regime híbrido.

### Jurisprudência

- [ ] `da-organizacao p6-9` (sumula-556): A Justiça competente para julgar as causas de uma sociedade de economia mista federal é, em regra:
  - Resposta: A Justiça estadual
  - Explicação: O art. 109, I, da Constituição só leva à Justiça Federal a União, as autarquias e as empresas públicas federais. A economia mista fica na estadual (Súmula 556 do STF).

- [ ] `da-organizacao farol-10` (correios): Os Correios, empresa pública que presta serviço postal em regime de exclusividade, sofrem execução de dívida. Para o STF:
  - Resposta: Têm prerrogativas de Fazenda Pública, como impenhorabilidade dos bens e pagamento por precatório
  - Explicação: O STF estende à estatal que presta serviço público sem concorrência algumas prerrogativas da Fazenda: bens impenhoráveis e precatório.

## Poderes administrativos (`da-poderes`)

### Parte 1: Vinculado, discricionário e abuso de poder

- [ ] `da-poderes p1-1` (vinculado-discricionario): Ato vinculado ou discricionário? Arraste.
  - Resposta: Aposentar compulsoriamente o servidor que atingiu a idade-limite → Vinculado; Dar licença para construir a quem cumpre todas as exigências → Vinculado; Autorizar o uso de uma praça para uma feira → Discricionário; Nomear alguém para cargo em comissão → Discricionário
  - Explicação: No ato vinculado, a lei fixa tudo e não há escolha. No discricionário, a lei deixa ao administrador avaliar conveniência e oportunidade.

- [ ] `da-poderes p1-2` (discricionario): No ato discricionário, a margem de escolha do administrador está em:
  - Resposta: Conveniência e oportunidade, dentro dos limites da lei
  - Explicação: Discricionariedade é liberdade de escolha dentro da lei: o administrador avalia conveniência e oportunidade, mas nunca sai dos limites legais.

- [ ] `da-poderes p1-3` (discricionario): Discricionariedade e arbitrariedade são a mesma coisa: o administrador pode sair da lei se o interesse público pedir.
  - Resposta: Errado
  - Explicação: Discricionariedade é liberdade dentro da lei. Agir fora da lei é arbitrariedade, e o ato é ilegal.

- [ ] `da-poderes p1-4` (controle-judicial): O Judiciário pode anular ato discricionário ilegal, mas não pode trocar a escolha de mérito do administrador pela sua.
  - Resposta: Certo
  - Explicação: O Judiciário controla a legalidade, inclusive razoabilidade e proporcionalidade, mas não substitui o juízo de conveniência e oportunidade.

- [ ] `da-poderes p1-5` (abuso-de-poder): Um chefe remove um servidor para uma cidade distante como castigo por uma crítica feita em reunião. Que vício há na remoção?
  - Resposta: Desvio de finalidade: a remoção foi usada como punição
  - Explicação: A remoção serve ao interesse do serviço, não para punir. Usar um ato para fim diferente do previsto em lei é desvio de finalidade.

- [ ] `da-poderes p1-6` (abuso-de-poder): O abuso de poder pode acontecer:
  - Resposta: Por ação ou por omissão
  - Explicação: O abuso pode ser comissivo ou omissivo: quem tinha o dever de agir e não age também abusa do poder.

- [ ] `da-poderes p1-8` (poder-dever): Para a doutrina, os poderes administrativos são poderes-deveres: a autoridade não pode deixar de usá-los quando a lei exige.
  - Resposta: Certo
  - Explicação: O poder é dado para atender ao interesse público. Por isso é irrenunciável e o seu exercício é obrigatório quando a situação o exige.

### Parte 2: Hierárquico

- [ ] `da-poderes p2-1` (hierarquico): O poder hierárquico permite à autoridade superior:
  - Resposta: Dar ordens, fiscalizar, rever atos, delegar e avocar competências dos subordinados
  - Explicação: O poder hierárquico organiza a estrutura interna: distribui funções, dá ordens, fiscaliza, revê atos, delega e avoca.

- [ ] `da-poderes p2-2` (hierarquico): Não há hierarquia entre a União e uma autarquia federal: entre elas há controle finalístico, não subordinação.
  - Resposta: Certo
  - Explicação: Hierarquia existe dentro da mesma pessoa jurídica. Entre o ente político e a autarquia há vinculação e controle (tutela), não hierarquia.

### Parte 3: Disciplinar

- [ ] `da-poderes p3-1` (disciplinar): O poder disciplinar alcança servidores e também particulares com vínculo especial com a Administração, como empresas contratadas.
  - Resposta: Certo
  - Explicação: O poder disciplinar alcança quem tem vínculo específico com a Administração. Particular sem vínculo responde ao poder de polícia.

- [ ] `da-poderes p3-2` (disciplinar, policia): A vigilância sanitária multa um restaurante. A prefeitura multa a empresa que ela contratou e que atrasou a obra. Que poderes fundamentam as duas multas, nesta ordem?
  - Resposta: Poder de polícia e poder disciplinar
  - Explicação: O restaurante não tem vínculo com a Administração: é poder de polícia. A contratada tem vínculo especial, e a sanção vem do poder disciplinar.

- [ ] `da-poderes p3-6` (disciplinar): A punição disciplinar impede que o servidor seja processado criminalmente pelo mesmo fato.
  - Resposta: Errado
  - Explicação: As esferas administrativa, civil e penal são, em regra, independentes. A mesma conduta pode gerar sanção nas três.

- [ ] `da-poderes p3-7` (disciplinar): A doutrina reconhece certa discricionariedade na escolha e na gradação da pena, mas o dever de apurar a falta é vinculado.
  - Resposta: Certo
  - Explicação: A autoridade não escolhe se apura: é obrigada. Na dosimetria, considera a gravidade, os danos e os antecedentes, dentro do que a lei permite.

- [ ] `da-poderes p3-9` (disciplinar, hierarquico): O poder disciplinar se relaciona com o hierárquico, mas não se confunde com ele: alcança também quem não é subordinado, como contratados.
  - Resposta: Certo
  - Explicação: Para os servidores, o poder disciplinar decorre da hierarquia. Mas ele vai além dela, pois alcança particulares com vínculo especial.

### Parte 4: Regulamentar

- [ ] `da-poderes p4-2` (regulamentar): O decreto regulamentar pode criar obrigações que a lei não prevê, desde que seja para executar a lei.
  - Resposta: Errado
  - Explicação: O regulamento de execução detalha a lei, mas não inova: não cria direitos nem obrigações que ela não prevê.

- [ ] `da-poderes p4-7` (regulamentar): Uma lei cria um benefício e manda o Executivo regulamentá-lo. O decreto detalha o pedido e acrescenta um limite de idade que a lei não prevê. O decreto é:
  - Resposta: Ilegal na parte do limite de idade, porque inova na ordem jurídica
  - Explicação: O regulamento não pode criar requisito que a lei não criou. Nessa parte, o decreto extrapola o poder regulamentar e é ilegal.

- [ ] `da-poderes p4-8` (decreto-autonomo): Para a maioria da doutrina, depois da EC 32/2001, o decreto autônomo no Brasil:
  - Resposta: Existe só nas hipóteses do art. 84, VI, da Constituição
  - Explicação: A EC 32/2001 deu ao art. 84, VI, a redação atual. A maioria da doutrina vê ali os únicos casos de decreto autônomo, que retira força da Constituição.

- [ ] `da-poderes p4-9` (regulamentar): Agências reguladoras exercem poder normativo técnico, mas suas normas ficam abaixo da lei e não podem contrariá-la.
  - Resposta: Certo
  - Explicação: As agências editam normas técnicas no setor que regulam, nos limites da lei que as criou. Não podem contrariar a lei nem inovar fora dela.

### Parte 5: Poder de polícia: conceito e atributos

- [ ] `da-poderes p5-3` (atributos-policia): É atributo do poder de polícia? Arraste.
  - Resposta: Discricionariedade → É atributo; Autoexecutoriedade → É atributo; Coercibilidade → É atributo; Hierarquia → Não é; Gratuidade → Não é
  - Explicação: Os atributos clássicos são discricionariedade, autoexecutoriedade e coercibilidade. Hierarquia é outro poder; e a polícia pode ser cobrada por taxa.

- [ ] `da-poderes p5-4` (atributos-policia): Fiscais da prefeitura interditam na hora um prédio com risco de desabar, sem esperar ordem judicial. Que atributo do poder de polícia aparece aí?
  - Resposta: Autoexecutoriedade
  - Explicação: Autoexecutoriedade permite à Administração executar suas decisões por meios próprios, sem o Judiciário, quando a lei autoriza ou há urgência.

- [ ] `da-poderes p5-5` (atributos-policia): Todo ato de polícia é autoexecutório: se a multa não for paga, a Administração pode tomar o dinheiro à força, sem o Judiciário.
  - Resposta: Errado
  - Explicação: A multa não é autoexecutória. Se o particular não paga, a cobrança forçada depende de execução fiscal no Judiciário.

- [ ] `da-poderes p5-6` (policia-administrativa): Qual é a diferença entre polícia administrativa e polícia judiciária?
  - Resposta: A administrativa recai sobre bens, direitos e atividades; a judiciária prepara a repressão penal de pessoas
  - Explicação: A polícia administrativa age sobre bens, direitos e atividades, sob o Direito Administrativo. A judiciária apura infrações penais para a Justiça.

- [ ] `da-poderes p5-8` (policia-sentido): Em sentido amplo, o poder de polícia inclui as leis que limitam direitos; em sentido estrito, só a atividade da Administração.
  - Resposta: Certo
  - Explicação: Em sentido amplo, abrange a atividade do Legislativo e do Executivo. Em sentido estrito, só os atos da Administração, como licenças, fiscalizações e multas.

- [ ] `da-poderes p5-9` (atributos-policia): No poder de polícia, licença e autorização diferem porque:
  - Resposta: A licença é vinculada; a autorização é discricionária e precária
  - Explicação: Cumpridos os requisitos, a licença tem de ser dada: é vinculada. A autorização depende de conveniência e pode ser revogada a qualquer tempo.

### Parte 6: Poder de polícia: ciclo e delegação

- [ ] `da-poderes p6-1` (ciclo-de-policia): Segundo a doutrina majoritária, quais são as fases do ciclo de polícia?
  - Resposta: Ordem, consentimento, fiscalização e sanção
  - Explicação: O ciclo de polícia tem quatro fases: ordem (a norma), consentimento (licença ou autorização), fiscalização e sanção.

- [ ] `da-poderes p6-2` (ciclo-de-policia): Uma lei municipal proíbe som alto depois das 22h. Em que fase do ciclo de polícia ela está?
  - Resposta: Ordem de polícia
  - Explicação: A ordem de polícia é a norma que limita a atividade. Ela vem da lei e é o ponto de partida do ciclo.

- [ ] `da-poderes p6-3` (ciclo-de-policia): Toda atuação de polícia passa, necessariamente, pelas quatro fases do ciclo.
  - Resposta: Errado
  - Explicação: Ordem e fiscalização estão sempre presentes. Consentimento e sanção nem sempre: há atividades que dispensam licença, e nem toda fiscalização acha infração.

- [ ] `da-poderes p6-7` (delegacao-policia): Particular sem vínculo com a Administração pode fazer atos materiais de apoio à polícia, como operar radares, sem praticar o ato de polícia.
  - Resposta: Certo
  - Explicação: A doutrina admite que particular execute atos materiais preparatórios ou posteriores, como operar radares. Decidir e punir continuam com o Estado.

- [ ] `da-poderes p6-9` (policia-autarquia): Autarquia pode exercer poder de polícia, porque é pessoa jurídica de direito público.
  - Resposta: Certo
  - Explicação: Autarquias, como agências reguladoras e conselhos de fiscalização profissional, são de direito público e podem exercer poder de polícia.

### Farol

- [ ] `da-poderes farol-1` (abuso-de-poder): Um secretário municipal, competente para multar, aplica multa a um vizinho com quem brigou, sem que houvesse infração. Que vício há?
  - Resposta: Desvio de finalidade
  - Explicação: O secretário tinha competência, mas usou o poder para fim pessoal. Isso é desvio de finalidade, espécie de abuso de poder.

- [ ] `da-poderes farol-3` (hierarquico): Sobre a revisão hierárquica, é correto afirmar:
  - Resposta: O superior pode anular atos ilegais e revogar atos inconvenientes do subordinado, nos limites da lei
  - Explicação: Rever atos do subordinado é próprio da hierarquia. Ela não alcança autarquias, que são pessoas jurídicas distintas e só sofrem controle finalístico.

- [ ] `da-poderes farol-4` (disciplinar, policia): Um servidor municipal, de folga, estaciona em local proibido e é multado pela prefeitura onde ele mesmo trabalha. Que poder fundamenta a multa?
  - Resposta: Poder de polícia: ele foi multado como qualquer cidadão
  - Explicação: A infração não tem relação com o cargo. Ele foi multado como particular, pelo poder de polícia, não pelo disciplinar.

- [ ] `da-poderes farol-8` (atributos-policia): Um fiscal multa um comerciante e, como ele não paga, manda a guarda municipal retirar o dinheiro do caixa da loja. A conduta é:
  - Resposta: Ilegal: a multa não é autoexecutória e a cobrança forçada depende de execução fiscal
  - Explicação: A multa é imposta pela Administração, mas não se cobra à força por meios próprios. A cobrança forçada exige execução fiscal.

- [ ] `da-poderes farol-9` (disciplinar): A autoridade que deixa de apurar falta de subordinado de que teve ciência pode ser responsabilizada, porque o poder disciplinar é poder-dever.
  - Resposta: Certo
  - Explicação: O art. 143 da Lei 8.112 obriga a apuração imediata. Omitir-se pode configurar infração administrativa e até condescendência criminosa.

- [ ] `da-poderes farol-10` (vinculado-discricionario): Ato vinculado pode ser revogado por conveniência e oportunidade.
  - Resposta: Errado
  - Explicação: Revogação recai sobre atos discricionários. Ato vinculado, como a licença, não se revoga por conveniência; pode ser anulado ou cassado.

- [ ] `da-poderes farol-11` (ciclo-de-policia): Na fase de consentimento, a licença é ato vinculado e a autorização é ato discricionário.
  - Resposta: Certo
  - Explicação: O consentimento de polícia se dá por licença, vinculada, ou por autorização, discricionária e precária.

### Jurisprudência

- [ ] `da-poderes p6-4` (tema-532): Para o STF, a lei pode delegar poder de polícia a estatal de direito privado que presta só serviço público próprio do Estado, sem concorrência.
  - Resposta: Certo
  - Explicação: É a tese do Tema 532: a delegação, por lei, a estatal de capital majoritariamente público, que presta serviço próprio do Estado em regime não concorrencial.

- [ ] `da-poderes p6-5` (tema-532): Uma lei municipal delega à empresa pública de trânsito, de capital majoritariamente público e sem concorrência, a aplicação de multas. Pela tese do STF no Tema 532, a delegação é:
  - Resposta: Constitucional, pois a estatal presta serviço próprio do Estado em regime não concorrencial
  - Explicação: O STF admite delegar a sanção de polícia a estatal de direito privado da Administração indireta, por lei, se cumpridas as condições do Tema 532.

- [ ] `da-poderes p6-6` (tema-532, ciclo-de-policia): Pela tese do STF no Tema 532, a fase pode ser delegada à estatal? Arraste.
  - Resposta: Consentimento → Pode delegar; Fiscalização → Pode delegar; Sanção → Pode delegar; Ordem de polícia → Não pode delegar
  - Explicação: O STF admitiu delegar consentimento, fiscalização e sanção. A ordem de polícia, que é a própria criação da norma, fica com o legislador.

- [ ] `da-poderes p6-8` (tema-532): Pela tese do Tema 532, a lei pode dar a uma concessionária privada de rodovia o poder de multar motoristas.
  - Resposta: Errado
  - Explicação: A tese exige pessoa jurídica de direito privado da Administração indireta, de capital majoritariamente público. Concessionária privada não é Administração.

- [ ] `da-poderes farol-7` (tema-532): A tese do Tema 532 do STF exige que a delegação do poder de polícia à estatal seja feita por lei.
  - Resposta: Certo
  - Explicação: A tese admite a delegação por meio de lei. Contrato ou ato administrativo sozinho não basta.

## Processo administrativo (Lei 9.784) (`da-processo`)

### Parte 3: Impedimento e suspeição

- [ ] `da-processo p3-9` (impedimento-suspeicao): Para a doutrina, o impedimento gera presunção absoluta de parcialidade; a suspeição, presunção relativa, que depende de arguição.
  - Resposta: Certo
  - Explicação: O impedido deve se afastar de qualquer modo; a suspeição precisa ser alegada e provada. A lei reflete isso: "deve comunicar" no art. 19, "pode ser arguida" no art. 20.

### Jurisprudência

- [ ] `da-processo p6-7` (sv-21): Para o STF, é inconstitucional exigir depósito ou arrolamento prévio de dinheiro ou bens para admitir recurso administrativo.
  - Resposta: Certo
  - Explicação: É a Súmula Vinculante 21. A Lei 9.784 vai no mesmo sentido: recorrer independe de caução, salvo exigência legal.

- [ ] `da-processo farol-1` (sv-5): Segundo súmula vinculante do STF, a falta de defesa técnica por advogado no processo administrativo disciplinar não ofende a Constituição.
  - Resposta: Certo
  - Explicação: É a Súmula Vinculante 5. Coincide com a Lei 9.784, que trata o advogado como faculdade do administrado (art. 3º, IV).

- [ ] `da-processo farol-2` (sv-3): No TCU, contraditório e ampla defesa são assegurados quando a decisão puder anular ato que beneficie o interessado, salvo no registro inicial de aposentadoria, reforma e pensão.
  - Resposta: Certo
  - Explicação: É a Súmula Vinculante 3: a exceção é a apreciação da legalidade do ato de concessão inicial de aposentadoria, reforma e pensão.

## Responsabilidade civil do Estado (`da-responsabilidade`)

### Parte 1: Teorias e evolução

- [ ] `da-responsabilidade p1-1` (teorias): Para danos causados pela ação de seus agentes, a Constituição de 1988 adota, em regra, a teoria:
  - Resposta: Do risco administrativo
  - Explicação: O art. 37, § 6º, traz responsabilidade objetiva na modalidade risco administrativo: dispensa prova de culpa, mas admite excludentes.

- [ ] `da-responsabilidade p1-2` (teorias): Na teoria do risco administrativo, a vítima precisa provar a culpa do agente público.
  - Resposta: Errado
  - Explicação: No risco administrativo basta provar conduta, dano e nexo causal. A culpa do agente só importa no regresso do Estado contra ele.

- [ ] `da-responsabilidade p1-4` (teorias, risco-integral): Risco administrativo ou risco integral? Arraste.
  - Resposta: Admite excludentes, como culpa exclusiva da vítima → Risco administrativo; Aplica-se aos danos causados por agentes no serviço → Risco administrativo; Não admite excludentes → Risco integral; Aceito pela doutrina para o dano nuclear → Risco integral
  - Explicação: As duas dispensam culpa. A diferença está nas excludentes: o risco administrativo as admite; o risco integral, não.

- [ ] `da-responsabilidade p1-5` (teorias): Na teoria da culpa administrativa, a vítima prova a falta do serviço: ele não funcionou, funcionou mal ou atrasou.
  - Resposta: Certo
  - Explicação: É a faute du service: não se exige culpa de um agente identificado, mas a vítima prova a falha do serviço.

- [ ] `da-responsabilidade p1-6` (teorias): Pela teoria da irresponsabilidade, típica dos Estados absolutistas:
  - Resposta: O Estado não respondia pelos danos causados por seus agentes
  - Explicação: O soberano não errava, e o Estado não indenizava. A teoria foi superada pelas da culpa e depois pelas do risco.

- [ ] `da-responsabilidade p1-7` (teorias): A teoria da culpa civil equiparava o Estado ao particular e exigia a prova de culpa do agente.
  - Resposta: Certo
  - Explicação: Foi a fase civilista: o Estado só respondia se a vítima provasse culpa do agente, como entre particulares.

- [ ] `da-responsabilidade p1-9` (teorias): A responsabilidade objetiva do Estado dispensa a prova de culpa, mas não a de nexo causal entre a conduta e o dano.
  - Resposta: Certo
  - Explicação: Sem nexo causal não há dever de indenizar, mesmo na responsabilidade objetiva. As excludentes atuam justamente rompendo esse nexo.

### Parte 2: Quem responde: o art. 37, § 6º

- [ ] `da-responsabilidade p2-7` (agente): Para o art. 37, § 6º, agente é:
  - Resposta: Quem atua em nome do Estado, com ou sem cargo efetivo, como um temporário
  - Explicação: A doutrina lê agente em sentido amplo: servidor, empregado, temporário, particular em colaboração. Basta que atue em nome do Estado.

- [ ] `da-responsabilidade p2-9` (autarquia): Um agente de uma autarquia federal causa dano em serviço. Perante a vítima, responde em primeiro lugar:
  - Resposta: A própria autarquia
  - Explicação: A autarquia tem personalidade própria e responde de forma objetiva. A União só responde de forma subsidiária, se o patrimônio da autarquia não bastar.

### Parte 3: Excludentes e atenuantes

- [ ] `da-responsabilidade p3-1` (excludentes): Exclui ou só atenua a responsabilidade do Estado? Arraste.
  - Resposta: Culpa exclusiva da vítima → Exclui; Força maior → Exclui; Fato exclusivo de terceiro → Exclui; Culpa concorrente da vítima → Atenua
  - Explicação: Culpa exclusiva da vítima, força maior e fato exclusivo de terceiro rompem o nexo causal. A culpa concorrente só reduz a indenização.

- [ ] `da-responsabilidade p3-2` (excludentes): Na culpa concorrente da vítima, a indenização é reduzida, mas não afastada.
  - Resposta: Certo
  - Explicação: Se a vítima e o Estado concorreram para o dano, cada um arca com a sua parte. A indenização cai na proporção da culpa da vítima.

- [ ] `da-responsabilidade p3-3` (excludentes): Uma pessoa se joga na frente de um ônibus de uma concessionária, que trafegava regularmente, para tirar a própria vida. A concessionária responde?
  - Resposta: Não: há culpa exclusiva da vítima, que rompe o nexo causal
  - Explicação: Responsabilidade objetiva não é risco integral: a culpa exclusiva da vítima afasta o nexo entre a conduta do serviço e o dano.

- [ ] `da-responsabilidade p3-4` (excludentes): No risco administrativo, o Estado pode afastar sua responsabilidade provando culpa exclusiva da vítima.
  - Resposta: Certo
  - Explicação: É o que separa o risco administrativo do risco integral: o primeiro admite excludentes.

- [ ] `da-responsabilidade p3-5` (excludentes): Um terremoto imprevisível, sem nenhuma falha do serviço, derruba um prédio público e fere quem passava. Em regra:
  - Resposta: O Estado não responde: a força maior rompe o nexo causal
  - Explicação: Força maior, sem falha do Estado que tenha concorrido, rompe o nexo causal e afasta o dever de indenizar.

- [ ] `da-responsabilidade p3-6` (excludentes): Cabe ao Estado provar a excludente; à vítima basta provar conduta, dano e nexo causal.
  - Resposta: Certo
  - Explicação: O ônus da prova da culpa exclusiva da vítima, da força maior ou do fato de terceiro é de quem a alega: o Estado.

- [ ] `da-responsabilidade p3-7` (excludentes): Uma chuva forte alaga um bairro. Os bueiros estavam entupidos havia meses, e a prefeitura sabia. A prefeitura pode alegar força maior?
  - Resposta: Não: a falha do serviço concorreu para o dano
  - Explicação: A força maior só exclui quando o Estado não concorreu para o dano. Bueiros entupidos são falta do serviço.

- [ ] `da-responsabilidade p3-8` (risco-integral): Na teoria do risco integral, o Estado responde mesmo havendo culpa exclusiva da vítima ou força maior.
  - Resposta: Certo
  - Explicação: É a marca do risco integral: não admite excludentes. Por isso a doutrina só o aceita em casos excepcionais.

- [ ] `da-responsabilidade p3-9` (excludentes): Dano causado por ato de multidão, em regra, não gera responsabilidade do Estado, salvo se ele se omitiu quando podia evitar o dano.
  - Resposta: Certo
  - Explicação: Ato de multidão é fato de terceiro. O Estado responde só se, avisado ou podendo prever, não agiu para evitar o dano.

### Parte 4: Omissão do Estado

- [ ] `da-responsabilidade p4-1` (omissao): Para a doutrina tradicional, na omissão genérica a responsabilidade do Estado é subjetiva: a vítima prova a falta do serviço.
  - Resposta: Certo
  - Explicação: Celso Antônio e a doutrina tradicional aplicam à omissão a culpa administrativa. A tendência recente do STF é tratar como objetiva a omissão específica.

- [ ] `da-responsabilidade p4-3` (omissao): Omissão genérica ou específica? Arraste.
  - Resposta: Assalto em via pública, sem aviso prévio à polícia → Genérica; Falta de policiamento em toda uma cidade → Genérica; Preso morto por outro preso dentro da cela → Específica; Aluno ferido por colega dentro de escola pública → Específica
  - Explicação: Na omissão específica o Estado tinha o dever de evitar aquele dano, como quem guarda presos e alunos. Na genérica, o dever é difuso.

- [ ] `da-responsabilidade p4-6` (omissao): Na omissão, se o Estado não tinha como evitar o dano, ele não responde: o dever de agir pressupõe a possibilidade de agir.
  - Resposta: Certo
  - Explicação: Não se exige do Estado o impossível. Sem possibilidade concreta de evitar o dano, não há omissão juridicamente relevante.

- [ ] `da-responsabilidade p4-7` (omissao): Toda omissão do Estado gera responsabilidade objetiva, mesmo sem dever legal de agir.
  - Resposta: Errado
  - Explicação: Só há responsabilidade por omissão quando o Estado tinha o dever de agir e não agiu. Sem dever, não há omissão relevante.

- [ ] `da-responsabilidade p4-8` (omissao): Na culpa administrativa, aplicada às omissões genéricas, a falta do serviço ocorre quando o serviço:
  - Resposta: Não funcionou, funcionou mal ou funcionou com atraso
  - Explicação: São as três formas da faute du service. A vítima prova uma delas, o dano e o nexo.

### Parte 5: Reparação, regresso e prescrição

- [ ] `da-responsabilidade p5-9` (prescricao): Pelo Decreto 20.910/1932, a pretensão de indenização contra a Fazenda Pública prescreve, em regra, em cinco anos.
  - Resposta: Certo
  - Explicação: O STJ aplica o prazo quinquenal do Decreto 20.910 às ações de indenização contra a Fazenda, e não o prazo do Código Civil.

- [ ] `da-responsabilidade p5-10` (denunciacao): Para o STJ, a denunciação da lide ao servidor não é obrigatória na ação de indenização contra o Estado.
  - Resposta: Certo
  - Explicação: A denunciação traria ao processo a discussão de culpa, estranha à ação objetiva. O Estado pode cobrar o agente depois, em ação própria.

### Parte 6: Casos especiais

- [ ] `da-responsabilidade p6-3` (atos-legislativos): Em regra, o Estado não responde por danos causados por leis gerais e abstratas; a doutrina admite exceções, como lei declarada inconstitucional e lei de efeitos concretos.
  - Resposta: Certo
  - Explicação: Lei geral atinge a todos e não gera dano específico. A exceção vem com lei inconstitucional que causa dano ou lei de efeitos concretos.

- [ ] `da-responsabilidade p6-4` (atos-judiciais): Em regra, o Estado responde por toda decisão judicial reformada em recurso.
  - Resposta: Errado
  - Explicação: Reforma em recurso é parte do sistema. Fora o erro judiciário e a prisão além do tempo, a regra é não indenizar por atos judiciais.

- [ ] `da-responsabilidade p6-5` (risco-integral): A doutrina aceita o risco integral, sem excludentes, em casos como:
  - Resposta: Dano nuclear e dano ambiental
  - Explicação: O risco integral é excepcional. Dano nuclear (CF, art. 21, XXIII) e dano ambiental são os exemplos mais citados.

- [ ] `da-responsabilidade p6-6` (atos-licitos): O Estado pode responder por dano causado por ato lícito, quando o prejuízo é anormal e específico.
  - Resposta: Certo
  - Explicação: A responsabilidade objetiva não exige ilicitude. Se um ato lícito impõe a alguém um ônus anormal e especial, o Estado indeniza.

- [ ] `da-responsabilidade p6-7` (obra-publica): Uma obra pública, bem executada pela empreiteira contratada, provoca rachaduras na casa vizinha só pela sua realização. Quem responde perante o vizinho?
  - Resposta: O Estado, de forma objetiva, pelo só fato da obra
  - Explicação: Dano pelo só fato da obra é imputado ao Estado, de forma objetiva. Se o dano vem de culpa na execução, a empreiteira responde.

### Farol

- [ ] `da-responsabilidade farol-3` (excludentes): A culpa concorrente da vítima exclui a responsabilidade do Estado.
  - Resposta: Errado
  - Explicação: Culpa concorrente só atenua: a indenização é reduzida. Exclui a culpa exclusiva da vítima.

- [ ] `da-responsabilidade farol-4` (teorias): Em que teoria a vítima prova a falta do serviço, mas não a culpa de um agente identificado?
  - Resposta: Culpa administrativa
  - Explicação: Na culpa administrativa (faute du service) a culpa é do serviço, anônima. No risco administrativo, nem isso se prova.

- [ ] `da-responsabilidade farol-9` (risco-integral): Para boa parte da doutrina, o dano nuclear segue o risco integral: nem a força maior afasta a responsabilidade.
  - Resposta: Certo
  - Explicação: A CF diz que a responsabilidade por dano nuclear independe de culpa. Parte da doutrina vai além e afasta também as excludentes.

### Jurisprudência

- [ ] `da-responsabilidade p2-3` (nao-usuario): Para o STF, a concessionária de transporte responde objetivamente também perante quem não é usuário do serviço, como o pedestre atropelado.
  - Resposta: Certo
  - Explicação: No RE 591.874 o STF decidiu que a responsabilidade objetiva da prestadora alcança usuários e não usuários do serviço.

- [ ] `da-responsabilidade p2-8` (cartorios): Para o STF, o Estado responde objetivamente pelos danos que tabeliães e registradores causarem a terceiros no exercício da função.
  - Resposta: Certo
  - Explicação: No Tema 777, o STF fixou a responsabilidade objetiva do Estado pelos atos de notários e registradores, com regresso em caso de dolo ou culpa.

- [ ] `da-responsabilidade p4-2` (tema-592): Para o STF, o Estado responde pela morte de detento:
  - Resposta: Quando descumpre o dever específico de proteção, de forma objetiva
  - Explicação: No Tema 592 (RE 841.526), o STF fixou que o Estado responde pela morte do detento quando falha no dever específico de protegê-lo.

- [ ] `da-responsabilidade p4-4` (tema-592): Para o STF, a responsabilidade objetiva do art. 37, § 6º, também alcança omissões, quando o Estado tinha o dever específico de agir.
  - Resposta: Certo
  - Explicação: No Tema 592 o STF aplicou o art. 37, § 6º, à omissão: descumprido o dever específico de proteção, o Estado responde de forma objetiva.

- [ ] `da-responsabilidade p4-5` (tema-362): Um preso foge e, três anos depois, em outra cidade, comete um roubo. Para o STF, o Estado responde pelo roubo?
  - Resposta: Não, se não houver nexo causal direto entre a fuga e o crime
  - Explicação: No Tema 362 o STF exige nexo causal direto entre a fuga e o dano. Crime muito tempo depois, sem ligação com a fuga, não gera responsabilidade.

- [ ] `da-responsabilidade p4-9` (escola): O Estado responde objetivamente por aluno ferido por colega dentro de escola pública, porque tem dever de guarda.
  - Resposta: Certo
  - Explicação: O STF reconhece o dever de guarda e vigilância sobre alunos de escola pública (RE 109.615). O dano ali dentro é omissão específica.

- [ ] `da-responsabilidade p5-2` (tema-940): Pela tese do STF, a vítima pode escolher processar diretamente o servidor que causou o dano no serviço.
  - Resposta: Errado
  - Explicação: No Tema 940 o STF fixou a dupla garantia: a vítima aciona o Estado ou a prestadora; o agente só responde a eles, em regresso.

- [ ] `da-responsabilidade p5-3` (tema-940): Pelo Tema 940 do STF, a ação por dano causado por agente público no serviço deve ser proposta contra:
  - Resposta: O Estado ou a pessoa jurídica prestadora de serviço público
  - Explicação: A dupla garantia protege a vítima, que tem um devedor solvente, e o agente, que só responde ao Estado se agiu com dolo ou culpa.

- [ ] `da-responsabilidade farol-1` (tema-940): A vítima de agressão por um policial em serviço processa o policial e o Estado na mesma ação. Pelo STF:
  - Resposta: Só o Estado é parte legítima; o policial responde a ele, em regresso
  - Explicação: É a dupla garantia do Tema 940: o agente não responde diretamente à vítima, só ao Estado, em regresso, se agiu com dolo ou culpa.

- [ ] `da-responsabilidade farol-7` (tema-592): Para o STF, o Estado responde pela morte de detento, salvo se provar que não tinha como evitá-la.
  - Resposta: Certo
  - Explicação: No Tema 592, a responsabilidade decorre do dever específico de proteção. Se o Estado prova que não podia agir, rompe-se o nexo.

- [ ] `da-responsabilidade farol-8` (tema-362): Crime cometido por foragido do sistema prisional gera sempre responsabilidade do Estado, pela falha na custódia.
  - Resposta: Errado
  - Explicação: O Tema 362 exige nexo causal direto entre a fuga e o dano.

- [ ] `da-responsabilidade farol-11` (tema-897): Para o STF, é imprescritível a ação de ressarcimento ao erário fundada em ato doloso de improbidade.
  - Resposta: Certo
  - Explicação: No Tema 897 o STF separou: o ressarcimento por ato doloso de improbidade é imprescritível; por ilícito civil comum, prescreve.
