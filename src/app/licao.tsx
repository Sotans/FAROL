import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LanternaQueAcende } from '@/componentes/animados/IconesAnimados';
import { BarraProgresso } from '@/componentes/BarraProgresso';
import { Botao } from '@/componentes/Botao';
import { CelebracaoDeSequencia } from '@/componentes/CelebracaoDeSequencia';
import { Chip } from '@/componentes/Chip';
import { FolhaFeedback } from '@/componentes/FolhaFeedback';
import { Exercicio, type Situacao } from '@/componentes/Exercicio';
import type { EstadoOpcao } from '@/componentes/Opcao';
import { AvatarDoGuia, Personagem } from '@/componentes/Personagem';
import { carreiraPorId, carreiras } from '@/carreiras/dados';
import { useProgresso } from '@/estado/progresso';
import { quebrarEnunciado } from '@/licao/enunciado';
import { questoesDeDemonstracao } from '@/conteudo/demonstracao';
import { todosOsModulos } from '@/conteudo/materias';
import { montarBoasVindas, montarFarol, montarLicao, montarRevisaoRapida } from '@/licao/montar';
import { alinhamentoDaResposta, ehDeEscolha, ehInterativa, rotuloTipo, type Questao } from '@/licao/tipos';
import { useLicao } from '@/licao/useLicao';
import { vencidas } from '@/revisao/agenda';
import { haptico } from '@/servicos/haptico';
import { IconeFechar, IconeLanterna } from '@/icones';
import { alvoMinimo, cor, fonte, limites, raio, tamanho } from '@/tema/tokens';

export default function Licao() {
  const { modo, de } = useLocalSearchParams<{ modo?: string; de?: string }>();
  const boasVindas = modo === 'boas-vindas';
  const revisaoRapida = modo === 'revisao';
  // Laboratório: os tipos novos de questão, sem contar para a trilha, a meta ou a revisão.
  const demonstracao = modo === 'demonstracao';
  const {
    modulo,
    indiceDoFarol,
    concluir,
    concluirRevisao,
    registrarRevisoes,
    concluidas,
    revisoes,
    modoDeErro,
    celebracaoDeSequencia,
    carreira,
    tomDoGuia,
    cabeloDoGuia,
    corDoCabeloDoGuia,
  } = useProgresso();
  // PROVA (descartável): o guia ao lado do enunciado.
  const c = carreiraPorId(carreira) ?? carreiras[0];
  const aparencia = { carreira: c, tom: tomDoGuia, cabelo: cabeloDoGuia, corDoCabelo: corDoCabeloDoGuia };
  // Fixados na abertura: `concluidas` muda ao concluir, antes de a tela sair.
  const [farol] = useState(() => !boasVindas && !revisaoRapida && !demonstracao && concluidas === indiceDoFarol);
  const [questoes] = useState(() => pularAte(montar(), Number(de ?? 0)));
  function montar() {
    const agora = new Date();
    if (demonstracao) return questoesDeDemonstracao;
    if (boasVindas) return montarBoasVindas(modulo);
    if (revisaoRapida) return montarRevisaoRapida(todosOsModulos, vencidas(revisoes, agora));
    if (farol) return montarFarol(modulo, agora.getTime());
    return montarLicao(modulo, concluidas, agora.getTime(), vencidas(revisoes, agora));
  }
  const licao = useLicao(questoes, modoDeErro, { isolada: demonstracao });
  const { questao: q, fase, selecionada, removidas } = licao;
  const deEscolha = ehDeEscolha(q);
  const correta = deEscolha ? q.correta : -1;
  const situacao: Situacao =
    fase === 'guiada' || fase === 'seguir' ? 'revelada' : fase === 'acerto' || fase === 'erro' ? fase : 'respondendo';
  // Toda questão confere no Confirmar (apagado até haver resposta), menos ligar pares, que confere par a par.
  const pedeConfirmacao = q.tipo !== 'ligarPares';
  const podeConfirmar = ehInterativa(q)
    ? licao.respostaPronta
    : q.tipo === 'ordenar'
      ? licao.ordem.length === q.itens.length
      : selecionada !== null;

  function estadoDaOpcao(i: number): EstadoOpcao {
    if (fase === 'acerto') return i === correta ? 'correta' : removidas.includes(i) ? 'removida' : 'normal';
    if (fase === 'erro') return i === selecionada ? 'errada' : removidas.includes(i) ? 'removida' : 'normal';
    if (fase === 'seguir') return i === correta ? 'correta' : i === selecionada ? 'errada' : 'removida';
    if (fase === 'guiada') return i === correta ? 'correta' : 'removida';
    if (removidas.includes(i)) return 'removida';
    return i === selecionada ? 'selecionada' : 'normal';
  }

  function opcaoDesabilitada(i: number): boolean {
    if (fase === 'acerto' || fase === 'erro' || fase === 'seguir') return true;
    if (fase === 'guiada') return i !== correta;
    return removidas.includes(i);
  }

  function continuar() {
    if (licao.proxima()) {
      if (demonstracao) {
        voltar();
        return;
      }
      registrarRevisoes(licao.notas);
      if (revisaoRapida) concluirRevisao(limites.xpDaRevisao);
      else concluir(farol ? limites.xpDoFarol : limites.xpDaLicao);
      router.replace({
        pathname: '/conclusao',
        params: {
          acertos: String(licao.acertosDePrimeira),
          total: String(licao.totalOriginal),
          primeira: boasVindas ? '1' : '0',
          farol: farol ? '1' : '0',
          revisao: revisaoRapida ? '1' : '0',
        },
      });
    }
  }

  /** A demonstração volta para onde foi aberta (o Laboratório); a lição volta para a trilha. */
  function voltar() {
    if (demonstracao && router.canGoBack()) router.back();
    else router.dismissTo('/');
  }

  function sair() {
    haptico.selecao();
    if (Platform.OS === 'web') {
      // Alert.alert não funciona no navegador.
      if (window.confirm('Sair da lição? Guardamos onde você parou.')) voltar();
      return;
    }
    Alert.alert('Sair da lição?', 'Guardamos onde você parou.', [
      { text: 'Continuar a lição', style: 'cancel' },
      { text: 'Sair', onPress: voltar },
    ]);
  }

  return (
    <SafeAreaView style={estilos.tela} edges={['top', 'bottom']}>
      <View style={estilos.topo}>
        <Pressable onPress={sair} accessibilityRole="button" accessibilityLabel="Sair da lição" style={estilos.sair}>
          <IconeFechar tamanho={26} />
        </Pressable>
        <BarraProgresso valor={licao.progresso} />
      </View>

      <ScrollView contentContainerStyle={estilos.corpo} showsVerticalScrollIndicator={false}>
        {/* A dica fica na linha do tipo de questão: sempre no mesmo lugar e longe das respostas. */}
        <View style={estilos.linhaDoTipo}>
          <View style={estilos.chip}>
            <Chip texto={boasVindas ? 'Lição de boas-vindas' : (q.origem ?? rotuloTipo[q.tipo])} tom="mare" />
          </View>
          <Pressable
            onPress={licao.usarDica}
            accessibilityRole="button"
            accessibilityLabel={
              licao.dicasRestantes > 0
                ? `Ver uma dica. ${licao.dicasRestantes} restantes hoje`
                : 'Dicas de hoje acabaram. Ver como ganhar mais'
            }
            hitSlop={6}
            style={estilos.dica}>
            <LanternaQueAcende tamanho={18} acesa={licao.dicasRestantes > 0} gatilho={licao.dicasRestantes} />
            <Text style={[estilos.dicaTexto, licao.dicasRestantes > 0 ? null : estilos.dicaSemSaldo]}>
              {`Dica · ${licao.dicasRestantes}`}
            </Text>
          </Pressable>
        </View>
        <View style={estilos.linhaDoGuia}>
          {questaoCheia(q) ? (
            <AvatarDoGuia {...aparencia} tamanho={52} expressao={expressaoDoGuia(fase)} />
          ) : (
            <Personagem {...aparencia} tamanho={84} expressao={expressaoDoGuia(fase)} />
          )}
          <View style={[estilos.balao, questaoCheia(q) ? estilos.balaoCheio : null]}>
            <View style={estilos.rabicho} />
            <Text style={[estilos.enunciado, questaoCheia(q) ? estilos.enunciadoCheio : null]}>
              {quebrarEnunciado(q.enunciado)}
            </Text>
          </View>
        </View>

        {licao.dicaAberta ? (
          <Animated.View entering={FadeInDown} style={estilos.caixaDica}>
            <IconeLanterna tamanho={20} />
            <Text style={estilos.caixaDicaTexto}>{q.dica}</Text>
          </Animated.View>
        ) : null}

        {/* Escolha: respostas no meio do espaço livre. Arrastar e montar: logo abaixo do enunciado. */}
        <View style={[estilos.areaDeResposta, alinhamentoDaResposta(q) === 'topo' ? estilos.respostaNoTopo : null]}>
          <Exercicio
            key={q.id}
            questao={q}
            situacao={situacao}
            estadoDaOpcao={estadoDaOpcao}
            opcaoDesabilitada={opcaoDesabilitada}
            onEscolher={(i) => {
              haptico.selecao();
              licao.escolher(i);
            }}
            ordem={licao.ordem}
            onAdicionar={licao.adicionarAOrdem}
            onRemover={licao.removerDaOrdem}
            onErrarPar={licao.errarPar}
            onConcluirPares={licao.concluirPares}
            resposta={licao.resposta}
            onMudarResposta={licao.mudarResposta}
          />
        </View>

        {licao.avisoDeLimite ? (
          <Animated.View entering={FadeInDown} style={estilos.aviso}>
            <Text style={estilos.avisoTexto}>
              <Text style={{ fontFamily: fonte.textoSemi, color: cor.luz }}>Suas dicas de hoje acabaram. </Text>
              Quer mais 3? Assista a um vídeo curto ou conheça o Pro. (Simulado no protótipo.)
            </Text>
            <View style={estilos.avisoBotoes}>
              <Botao rotulo="Assistir vídeo" sub="+3 dicas" variante="secundario" onPress={licao.ganharDicas} />
              <Botao rotulo="Agora não" variante="terciario" onPress={licao.fecharAvisoDeLimite} />
            </View>
          </Animated.View>
        ) : null}
      </ScrollView>

      <View style={estilos.rodape}>
        {fase === 'respondendo' && pedeConfirmacao ? (
          <View style={estilos.rodapeBotao}>
            <Botao rotulo="Confirmar" desabilitado={!podeConfirmar} onPress={licao.confirmar} />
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
            armadilha={q.armadilha}
            rotuloBotao="Continuar"
            onPress={continuar}
          />
        ) : null}
        {fase === 'erro' ? (
          <FolhaFeedback
            tipo="erro"
            titulo="Quase."
            texto="Vamos olhar com calma. Tente de novo, e a dica continua disponível."
            rotuloBotao="Tentar de novo"
            onPress={licao.tentarDeNovo}
          />
        ) : null}
        {fase === 'seguir' ? (
          <FolhaFeedback
            tipo="erro"
            titulo="Quase."
            texto={
              q.repetida ? `${q.explicacao} Vamos seguir.` : `${q.explicacao} Essa questão volta no final da lição.`
            }
            armadilha={q.armadilha}
            rotuloBotao="Continuar"
            onPress={continuar}
          />
        ) : null}
        {fase === 'guiada' && !deEscolha ? (
          <FolhaFeedback
            tipo="guiada"
            titulo="Esta é a resposta."
            texto={q.explicacao}
            armadilha={q.armadilha}
            rotuloBotao="Entendi"
            onPress={licao.aceitarGuiada}
          />
        ) : null}
        {fase === 'guiada' && deEscolha ? (
          <FolhaFeedback
            tipo="guiada"
            titulo="Esta é a resposta."
            texto={`${q.explicacao} Agora é com você: toque nela para continuar.`}
            armadilha={q.armadilha}
            rotuloBotao=""
            onPress={() => {}}
            semBotao
          />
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
  linhaDoTipo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  chip: { flexShrink: 1 },
  dica: {
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: raio.circulo,
    borderWidth: 1,
    borderColor: cor.linhaForte,
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Só a lanterna é âmbar: o texto da dica é informação, não o próximo passo.
  dicaTexto: { fontFamily: fonte.textoSemi, fontSize: tamanho.sm, color: cor.texto },
  dicaSemSaldo: { color: cor.textoSuave },
  corpo: { flexGrow: 1, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 24, gap: 22 },
  areaDeResposta: { flexGrow: 1, justifyContent: 'center', paddingVertical: 8 },
  respostaNoTopo: { justifyContent: 'flex-start' },
  linhaDoGuia: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  balao: {
    flex: 1,
    backgroundColor: cor.superficie,
    borderColor: cor.linhaForte,
    borderWidth: 2,
    borderRadius: raio.lg,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 8,
  },
  balaoCheio: { marginTop: 0, paddingVertical: 10 },
  rabicho: {
    position: 'absolute',
    left: -9,
    top: 18,
    width: 14,
    height: 14,
    backgroundColor: cor.superficie,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: cor.linhaForte,
    transform: [{ rotate: '45deg' }],
  },
  enunciadoCheio: { fontSize: tamanho.md, lineHeight: 24 },
  enunciado: { fontFamily: fonte.textoSemi, fontSize: tamanho.lg + 1, lineHeight: 31, color: cor.texto },
  caixaDica: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: cor.luzVeu,
    borderColor: cor.luzContorno,
    borderWidth: 1,
    borderRadius: raio.md,
    padding: 12,
  },
  caixaDicaTexto: { flex: 1, fontFamily: fonte.texto, fontSize: tamanho.sm, lineHeight: 21, color: cor.luz },
  aviso: {
    backgroundColor: cor.superficie,
    borderColor: cor.luz,
    borderWidth: 1,
    borderRadius: raio.md,
    padding: 14,
    gap: 10,
  },
  avisoTexto: { fontFamily: fonte.texto, fontSize: tamanho.sm, lineHeight: 21, color: cor.texto },
  avisoBotoes: { gap: 4 },
  rodape: { justifyContent: 'flex-end' },
  rodapeBotao: { paddingHorizontal: 16, paddingBottom: 16, paddingTop: 8 },
  toque: {
    textAlign: 'center',
    fontFamily: fonte.texto,
    fontSize: tamanho.sm,
    color: cor.textoSuave,
    paddingBottom: 24,
    paddingTop: 8,
  },
});

// ---------- PROVA (descartável) ----------

function pularAte<T>(lista: T[], de: number): T[] {
  return de > 0 && de < lista.length ? lista.slice(de) : lista;
}

/** Cheia: arrastar, montar, régua e as de escolha com quadro (caso, lei, passos). */
function questaoCheia(q: Questao): boolean {
  if (!ehDeEscolha(q)) return true;
  const comQuadro = q as { contexto?: unknown; texto?: unknown; passos?: unknown };
  return Boolean(comQuadro.contexto || comQuadro.texto || comQuadro.passos);
}

function expressaoDoGuia(fase: string) {
  if (fase === 'acerto') return 'comemorando' as const;
  if (fase === 'erro') return 'incentivando' as const;
  return 'feliz' as const;
}
