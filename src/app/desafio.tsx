import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Animated, { FadeInDown, useReducedMotion } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { NumeroQueConta } from '@/componentes/animados/IconesAnimados';
import { BarraProgresso } from '@/componentes/BarraProgresso';
import { Botao } from '@/componentes/Botao';
import { CelebracaoDeSequencia } from '@/componentes/CelebracaoDeSequencia';
import { Chip } from '@/componentes/Chip';
import { Farol } from '@/componentes/Farol';
import { GuiaIlustrado, temGuiaIlustrado } from '@/componentes/Ilustracoes';
import { carreiraPorId } from '@/carreiras/dados';
import { FolhaFeedback } from '@/componentes/FolhaFeedback';
import { Luzes } from '@/componentes/Luzes';
import { Exercicio, type Situacao } from '@/componentes/Exercicio';
import type { EstadoOpcao } from '@/componentes/Opcao';
import { alvoDoDesafio } from '@/desafio/alvo';
import { useDesafio } from '@/desafio/useDesafio';
import { useProgresso } from '@/estado/progresso';
import { quebrarEnunciado } from '@/licao/enunciado';
import { montarDesafio } from '@/licao/montar';
import { alinhamentoDaResposta, ehDeEscolha, ehInterativa, rotuloTipo } from '@/licao/tipos';
import { haptico } from '@/servicos/haptico';
import { IconeFaisca, IconeFechar } from '@/icones';
import { entradaComMola } from '@/tema/movimento';
import { alvoMinimo, cor, fonte, limites, tamanho } from '@/tema/tokens';

/** T11f. O desafio "Pular pra cá?": 5 luzes, e passar marca as partes puladas como dominadas. */
export default function Desafio() {
  const { ate } = useLocalSearchParams<{ ate?: string }>();
  const { modulo, concluidas, indiceDoFarol, dominarAte, registrarRevisoes, celebracaoDeSequencia, carreira } =
    useProgresso();
  const c = carreiraPorId(carreira);
  // Fixado na abertura: um link com alvo inválido (não numérico, para trás ou além do farol) volta à trilha.
  const [alvoValido] = useState(() => alvoDoDesafio(ate, concluidas, indiceDoFarol));
  const alvo = alvoValido ?? 0;
  const nomeDoModulo = modulo.nome;
  // O conteúdo das partes que serão puladas.
  const [questoes] = useState(() =>
    alvoValido === null ? [] : montarDesafio(modulo, concluidas, alvoValido, Date.now()),
  );
  const desafio = useDesafio(questoes);
  const reduzir = useReducedMotion();
  const { questao: q, fase, selecionada } = desafio;
  if (alvoValido === null || !q) return <Redirect href="/" />;

  const primeiraPulada = concluidas + 1;
  const ultimaPulada = alvo;
  const descricaoDasPartes =
    primeiraPulada === ultimaPulada ? `a Parte ${primeiraPulada}` : `as Partes ${primeiraPulada} a ${ultimaPulada}`;

  const deEscolha = ehDeEscolha(q);
  const correta = deEscolha ? q.correta : -1;
  // No desafio não há nova tentativa: depois de um erro, a solução aparece.
  const situacao: Situacao = fase === 'acerto' ? 'acerto' : fase === 'respondendo' ? 'respondendo' : 'revelada';
  // Toda questão confere no Confirmar (apagado até haver resposta), menos ligar pares, que confere par a par.
  const pedeConfirmacao = q.tipo !== 'ligarPares';
  const podeConfirmar = ehInterativa(q)
    ? desafio.respostaPronta
    : q.tipo === 'ordenar'
      ? desafio.ordem.length === q.itens.length
      : selecionada !== null;

  function estadoDaOpcao(i: number): EstadoOpcao {
    if (fase === 'acerto') return i === correta ? 'correta' : 'normal';
    if (fase === 'erro' || fase === 'apagou')
      return i === correta ? 'correta' : i === selecionada ? 'errada' : 'removida';
    return i === selecionada ? 'selecionada' : 'normal';
  }

  function vencer() {
    registrarRevisoes(desafio.notas);
    dominarAte(alvo);
    router.dismissTo('/');
  }

  if (fase === 'venceu') {
    return (
      <SafeAreaView style={estilos.tela} edges={['top', 'bottom']}>
        <View style={estilos.centro}>
          {temGuiaIlustrado(c) ? <GuiaIlustrado carreira={c} pose="comemorando" altura={240} /> : <Farol />}
          <Text style={estilos.titulo}>Dominado!</Text>
          <Text
            style={
              estilos.detalhe
            }>{`Você acertou ${desafio.acertos} de ${desafio.total}. Em ${nomeDoModulo}, ${descricaoDasPartes} ${primeiraPulada === ultimaPulada ? 'fica marcada' : 'ficam marcadas'} como dominada${primeiraPulada === ultimaPulada ? '' : 's'}.`}</Text>
          <View style={estilos.linhaXp}>
            <Animated.View entering={entradaComMola(reduzir)}>
              <IconeFaisca tamanho={30} />
            </Animated.View>
            <NumeroQueConta valor={limites.xpDoDesafio} formatar={(n) => `+${n} XP`} style={estilos.xp} />
          </View>
          <Text style={estilos.detalhe}>
            Vamos te perguntar sobre isso de novo daqui a alguns dias, só para garantir.
          </Text>
        </View>
        <View style={estilos.rodape}>
          <Botao rotulo="Seguir na trilha" onPress={vencer} />
        </View>
      </SafeAreaView>
    );
  }

  if (fase === 'apagou') {
    return (
      <SafeAreaView style={estilos.tela} edges={['top', 'bottom']}>
        <View style={estilos.centro}>
          <Luzes acesas={0} />
          <Text style={[estilos.titulo, { marginTop: 18 }]}>As luzes se apagaram.</Text>
          <Text style={estilos.detalhe}>
            Sem pressão: a lição continua te esperando, e você pode tentar de novo quando quiser.
          </Text>
        </View>
        <View style={estilos.rodape}>
          <Botao
            rotulo="Fazer as lições"
            onPress={() => {
              registrarRevisoes(desafio.notas);
              router.dismissTo('/');
            }}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={estilos.tela} edges={['top', 'bottom']}>
      <View style={estilos.topo}>
        <Pressable
          onPress={() => {
            haptico.selecao();
            router.dismissTo('/');
          }}
          accessibilityRole="button"
          accessibilityLabel="Sair do desafio"
          style={estilos.sair}>
          <IconeFechar tamanho={26} />
        </Pressable>
        <BarraProgresso valor={desafio.progresso} />
      </View>

      <View style={estilos.luzes}>
        <Luzes acesas={desafio.luzes} />
      </View>

      <ScrollView contentContainerStyle={estilos.corpo} showsVerticalScrollIndicator={false}>
        <Chip
          texto={`Desafio · questão ${desafio.indice + 1} de ${desafio.total} · ${rotuloTipo[q.tipo]}`}
          tom="mare"
        />
        <Text style={estilos.enunciado}>{quebrarEnunciado(q.enunciado)}</Text>
        {/* Escolha: respostas no meio do espaço livre. Arrastar e montar: logo abaixo do enunciado. */}
        <View style={[estilos.areaDeResposta, alinhamentoDaResposta(q) === 'topo' ? estilos.respostaNoTopo : null]}>
          <Exercicio
            key={q.id}
            questao={q}
            situacao={situacao}
            estadoDaOpcao={estadoDaOpcao}
            opcaoDesabilitada={() => fase !== 'respondendo'}
            onEscolher={(i) => {
              haptico.selecao();
              desafio.escolher(i);
            }}
            ordem={desafio.ordem}
            onAdicionar={desafio.adicionarAOrdem}
            onRemover={desafio.removerDaOrdem}
            onErrarPar={desafio.errarPar}
            onConcluirPares={desafio.concluirPares}
            resposta={desafio.resposta}
            onMudarResposta={desafio.mudarResposta}
          />
        </View>
      </ScrollView>

      <View style={estilos.rodapeFixo}>
        {fase === 'respondendo' && pedeConfirmacao ? (
          <View style={estilos.rodape}>
            <Botao rotulo="Confirmar" desabilitado={!podeConfirmar} onPress={desafio.confirmar} />
          </View>
        ) : null}
        {/* Sem "Toque na resposta": as opções já dizem o que fazer. O gesto de ligar pares é o único que precisa de instrução. */}
        {fase === 'respondendo' && q.tipo === 'ligarPares' ? (
          <Text style={estilos.toque}>Ligue cada item ao seu par</Text>
        ) : null}
        {fase === 'acerto' ? (
          <FolhaFeedback
            tipo="acerto"
            titulo="Correto!"
            texto={q.explicacao}
            rotuloBotao="Continuar"
            onPress={desafio.proxima}
          />
        ) : null}
        {fase === 'erro' ? (
          <Animated.View entering={FadeInDown.duration(220)}>
            <FolhaFeedback
              tipo="erro"
              titulo="Uma luz se apagou."
              texto={`${q.explicacao} Ainda restam ${desafio.luzes}.`}
              rotuloBotao="Continuar"
              onPress={desafio.proxima}
            />
          </Animated.View>
        ) : null}
      </View>

      <CelebracaoDeSequencia valor={celebracaoDeSequencia} />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cor.fundo },
  topo: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingTop: 8, paddingBottom: 6 },
  sair: { width: alvoMinimo, height: alvoMinimo, alignItems: 'center', justifyContent: 'center' },
  luzes: { paddingVertical: 6 },
  corpo: { flexGrow: 1, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24, gap: 22 },
  areaDeResposta: { flexGrow: 1, justifyContent: 'center', paddingVertical: 8 },
  respostaNoTopo: { justifyContent: 'flex-start' },
  enunciado: { fontFamily: fonte.textoSemi, fontSize: tamanho.lg + 1, lineHeight: 31, color: cor.texto },
  rodapeFixo: { justifyContent: 'flex-end' },
  rodape: { paddingHorizontal: 16, paddingBottom: 16, paddingTop: 8 },
  toque: {
    textAlign: 'center',
    fontFamily: fonte.texto,
    fontSize: tamanho.sm,
    color: cor.textoSuave,
    paddingBottom: 24,
    paddingTop: 8,
  },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 24 },
  titulo: { fontFamily: fonte.titulo, fontSize: tamanho.xl, color: cor.texto, textAlign: 'center' },
  linhaXp: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  xp: { fontFamily: fonte.titulo, fontSize: tamanho.xxl, color: cor.acerto },
  detalhe: {
    fontFamily: fonte.texto,
    fontSize: tamanho.sm,
    lineHeight: 21,
    color: cor.textoSuave,
    textAlign: 'center',
  },
});
