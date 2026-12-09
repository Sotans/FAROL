import { Redirect, router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  FadeInDown,
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Polygon, Rect, Stop } from 'react-native-svg';

import { carreiraPorId } from '@/carreiras/dados';
import { diagnosticoCobre } from '@/diagnostico/dados';
import { materiaDoModulo, materias, todosOsModulos } from '@/conteudo/materias';
import { modulosEmRevisao } from '@/conteudo/trilha';
import { AnelDaMetaQueEnche, LuzDaSequenciaQueAcende } from '@/componentes/animados/IconesAnimados';
import { Aviso, useAviso } from '@/componentes/Aviso';
import { Botao } from '@/componentes/Botao';
import { TrocarMateria } from '@/componentes/TrocarMateria';
import {
  ALTURA_DA_LINHA,
  ALTURA_DO_FAROL,
  COLUNA_DOS_NOS,
  ALTURA_DA_IMAGEM_DO_FAROL,
  LAMPADA_DO_FAROL,
  LARGURA_DA_IMAGEM_DO_FAROL,
  NoTrilha,
  type EstadoNo,
  type Ligacao,
} from '@/componentes/NoTrilha';
import { farolAceso as farolDoModuloAceso, moduloLiberado, progressoDe, proximoModulo } from '@/estado/modulos';
import { hoje, textoDeDias, useProgresso } from '@/estado/progresso';
import {
  LIMIAR_DA_REVISAO_RAPIDA,
  QUESTOES_DA_REVISAO_RAPIDA,
  QUESTOES_DO_FAROL,
  vencidasDosModulos,
} from '@/licao/montar';
import { vencidas } from '@/revisao/agenda';
import { haptico } from '@/servicos/haptico';
import { acaoPrincipal } from '@/trilha/acoes';
import {
  IconeAbrirEscolha,
  IconeBussola,
  IconeCadeado,
  IconeEscudo,
  IconeFarol,
  IconeModulos,
  IconeRevisao,
  IconeSeta,
} from '@/icones';
import { duracao } from '@/tema/movimento';
import { alvoMinimo, cor, fonte, limites, movimento, raio, tamanho } from '@/tema/tokens';

/** Espaço acima do farol, dentro da rolagem. O feixe usa a mesma medida. */
const TOPO_DA_TRILHA = 8;
const MARGEM_DO_FAROL = 8;
/** Altura do esmaecimento no topo da rolagem: a trilha some suave sob o banner, sem corte seco. */
const ESMAECIMENTO = 28;

/**
 * Onde o feixe apontou da última vez, em cada módulo. Fica fora do componente para sobreviver à troca
 * de tela: ao voltar de uma lição concluída, o feixe sai do nó antigo e desce até o novo. Guardado por
 * módulo para que, ao trocar de módulo, o feixe não venha da posição do outro.
 */
const ultimoAlvoDoFeixe = new Map<string, number>();

const PoligonoAnimado = Animated.createAnimatedComponent(Polygon);

/**
 * O feixe do farol: sai da lâmpada e ilumina o nó de hoje. É o único movimento da trilha,
 * e acontece uma vez, quando a pessoa conclui uma parte.
 */
function FeixeDoFarol({
  moduloId,
  largura,
  altura,
  alvoY,
}: {
  moduloId: string;
  largura: number;
  altura: number;
  alvoY: number;
}) {
  const reduzir = useReducedMotion();
  const y = useSharedValue(ultimoAlvoDoFeixe.get(moduloId) ?? alvoY);
  const lx = largura - MARGEM_DO_FAROL - LARGURA_DA_IMAGEM_DO_FAROL + LAMPADA_DO_FAROL.x;
  const ly = TOPO_DA_TRILHA + (ALTURA_DO_FAROL - ALTURA_DA_IMAGEM_DO_FAROL) / 2 + LAMPADA_DO_FAROL.y;
  const cx = COLUNA_DOS_NOS / 2;

  useEffect(() => {
    const anterior = ultimoAlvoDoFeixe.get(moduloId);
    if (reduzir || anterior === undefined || anterior === alvoY) {
      y.value = alvoY;
    } else {
      y.value = withTiming(alvoY, { duration: movimento.celebracaoMs, easing: Easing.inOut(Easing.cubic) });
    }
    ultimoAlvoDoFeixe.set(moduloId, alvoY);
  }, [moduloId, alvoY, reduzir, y]);

  const props = useAnimatedProps(() => {
    const dx = cx - lx;
    const dy = y.value - ly;
    const comprimento = Math.sqrt(dx * dx + dy * dy) || 1;
    const ux = dx / comprimento;
    const uy = dy / comprimento;
    // A ponta do feixe passa um pouco do nó e abre 38 pontos para cada lado.
    const px = cx + ux * 18;
    const py = y.value + uy * 18;
    const meia = 38;
    return {
      points: `${lx},${ly} ${px - uy * meia},${py + ux * meia} ${px + uy * meia},${py - ux * meia}`,
    };
  });

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width={largura} height={altura}>
        <Defs>
          <LinearGradient id="feixe" gradientUnits="userSpaceOnUse" x1={lx} y1={ly} x2={cx} y2={alvoY}>
            <Stop offset="0" stopColor={cor.luz} stopOpacity={0.5} />
            <Stop offset="1" stopColor={cor.luz} stopOpacity={0.06} />
          </LinearGradient>
        </Defs>
        <PoligonoAnimado animatedProps={props} fill="url(#feixe)" />
      </Svg>
    </View>
  );
}

type ParaVoce = { chave: string; icone: ReactNode; titulo: string; sub: string; onPress: () => void };

export default function Trilha() {
  const {
    onboardingConcluido,
    carreira,
    metaDiaria,
    mapa,
    concluidas,
    dominadas,
    sequencia,
    licoesHoje,
    desafiosHoje,
    dia,
    atualizarDia,
    registrarDesafio,
    ganharDesafio,
    revisoes,
    nuvem,
    conta,
    modulo,
    modulos,
    escolherModulo,
    totalDePartes,
    totalDeNos,
    indiceDoFarol,
  } = useProgresso();
  const nomeDoModulo = modulo.nome;
  const partes = modulo.partes.map((p) => p.nome);
  const [cartaoAberto, setCartaoAberto] = useState(false);
  const [alvoDoPulo, setAlvoDoPulo] = useState<number | null>(null);
  const [limiteDeDesafio, setLimiteDeDesafio] = useState(false);
  const [listaAberta, setListaAberta] = useState(false);
  const [materiasAbertas, setMateriasAbertas] = useState(false);
  const [largura, setLargura] = useState(0);
  const [alturaVisivel, setAlturaVisivel] = useState(0);
  const rolagem = useRef<ScrollViewInstance>(null);
  // Em qual módulo a trilha já foi centrada: trocar de módulo centra de novo.
  const centrouNoModulo = useRef<string | null>(null);
  const { aviso, mostrarAviso } = useAviso();
  // A hora de revisar depende do relógio: recalcula sempre que a trilha volta a aparecer.
  const [agora, setAgora] = useState(() => Date.now());
  // Ao voltar à trilha, também aplica a virada do dia (o app pode estar aberto desde ontem).
  useFocusEffect(
    useCallback(() => {
      setAgora(Date.now());
      atualizarDia();
    }, [atualizarDia]),
  );

  const farolAceso = concluidas >= totalDeNos;
  // Com um cartão aberto, o botão do rodapé some: dois âmbares disputavam o mesmo lugar.
  const algumCartaoAberto = (cartaoAberto && !farolAceso) || listaAberta || materiasAbertas || alvoDoPulo !== null;
  const vezDoFarol = concluidas === indiceDoFarol;
  // Centro do nó atual, contado do topo da rolagem (o farol fica no alto e as partes descem da última à primeira).
  const linhaDoAtual = partes.length - 1 - Math.min(concluidas, partes.length - 1);
  const centroDoAtual = TOPO_DA_TRILHA + ALTURA_DO_FAROL + linhaDoAtual * ALTURA_DA_LINHA + ALTURA_DA_LINHA / 2;
  const alturaDaTrilha = TOPO_DA_TRILHA + ALTURA_DO_FAROL + partes.length * ALTURA_DA_LINHA;

  // A trilha abre centrada no nó atual, e não no topo cheio de cadeados.
  useEffect(() => {
    if (centrouNoModulo.current === modulo.id || alturaVisivel === 0) return;
    centrouNoModulo.current = modulo.id;
    const alvo = vezDoFarol || farolAceso ? 0 : centroDoAtual - alturaVisivel * 0.55;
    rolagem.current?.scrollTo({ y: Math.max(0, alvo), animated: false });
  }, [modulo.id, alturaVisivel, centroDoAtual, vezDoFarol, farolAceso]);

  // Primeiro acesso: valor antes de qualquer pedido (jornada, etapa 2).
  if (!onboardingConcluido) return <Redirect href="/boas-vindas" />;

  const c = carreiraPorId(carreira);
  const materia = materiaDoModulo(modulo.id);
  const trilha = materia.modulos;
  const numeroDoModulo = trilha.findIndex((m) => m.id === modulo.id) + 1;
  // A Revisão rápida junta o que venceu em todos os módulos, não só no aberto.
  const paraRevisar = vencidasDosModulos(todosOsModulos, vencidas(revisoes, new Date(agora)));
  const questoesDaRevisao = Math.min(paraRevisar.length, QUESTOES_DA_REVISAO_RAPIDA);
  // Convite para guardar o progresso: só depois de a pessoa ter recebido valor (2 partes) e só para conta anônima.
  const convidarParaGuardar = nuvem === 'conectada' && conta?.anonima === true && concluidas >= 2;
  const feitasHoje = Math.min(licoesHoje, metaDiaria);
  const metaCumprida = licoesHoje >= metaDiaria;
  // Convite "Pular pra cá?" no nó dois à frente, quando existir.
  const noComConvite = concluidas + 2 < totalDePartes ? concluidas + 2 : null;
  // O botão da base: a lição de hoje, o farol ou, com o farol aceso, o próximo módulo.
  const proximo = proximoModulo(trilha, modulo.id);
  const proximoLiberado = proximo !== null && moduloLiberado(trilha, modulos, trilha.indexOf(proximo));
  const acao = acaoPrincipal({
    concluidas,
    totalDePartes,
    xpDaLicao: limites.xpDaLicao,
    xpDoFarol: limites.xpDoFarol,
    proximoModulo: proximoLiberado ? proximo : null,
  });

  // "Para você": um assunto por vez, nesta ordem: revisão vencida, mapa não feito, guardar o progresso.
  const paraVoce: ParaVoce | null =
    paraRevisar.length >= LIMIAR_DA_REVISAO_RAPIDA
      ? {
          chave: 'revisao',
          icone: <IconeRevisao tamanho={26} />,
          titulo: 'Revisão rápida',
          sub: `${questoesDaRevisao} questões no ponto de revisar · +${limites.xpDaRevisao} XP`,
          onPress: () => router.push({ pathname: '/licao', params: { modo: 'revisao' } }),
        }
      : !mapa && diagnosticoCobre(materia.id)
        ? {
            chave: 'mapa',
            icone: <IconeBussola tamanho={26} />,
            titulo: 'Descobrir meu ponto de partida',
            sub: '6 perguntas, 2 minutos, sem nota',
            onPress: () => router.push('/diagnostico'),
          }
        : convidarParaGuardar
          ? {
              chave: 'guardar',
              icone: <IconeEscudo tamanho={26} />,
              titulo: 'Guardar meu progresso',
              sub: 'Hoje ele está só neste aparelho.',
              onPress: () => router.push({ pathname: '/conta', params: { modo: 'salvar' } }),
            }
          : null;

  function estadoDaParte(indice: number): EstadoNo {
    if (indice < concluidas) return dominadas.includes(indice) ? 'dominada' : 'feita';
    return indice === concluidas ? 'atual' : 'bloqueada';
  }

  /** Trecho entre a parte `indice` e a `vizinha`: aceso se as duas já foram alcançadas. */
  function ligacao(indice: number, vizinha: number): Ligacao | undefined {
    if (vizinha < 0 || vizinha >= totalDePartes) return undefined;
    return Math.max(indice, vizinha) <= concluidas ? 'acesa' : 'apagada';
  }

  function tocarFarol() {
    if (farolAceso) {
      haptico.selecao();
      mostrarAviso(`Farol aceso. Você concluiu ${nomeDoModulo}.`);
    } else if (vezDoFarol) {
      haptico.leve();
      setCartaoAberto(true);
    } else {
      haptico.leve();
      setAlvoDoPulo(indiceDoFarol);
    }
  }

  function tocarParte(indice: number) {
    if (indice < concluidas) {
      haptico.selecao();
      mostrarAviso(dominadas.includes(indice) ? 'Parte dominada pelo desafio.' : 'Lição concluída. Que bom!');
    } else if (indice === concluidas) {
      haptico.leve();
      setCartaoAberto(true);
    } else {
      haptico.leve();
      setAlvoDoPulo(indice);
    }
  }

  function comecarDesafio() {
    if (alvoDoPulo === null) return;
    // Se a meia-noite passou com a tela aberta, o contador guardado ainda é o de ontem.
    const usadosHoje = dia === hoje() ? desafiosHoje : 0;
    if (usadosHoje >= limites.desafiosPorDia) {
      haptico.aviso();
      setLimiteDeDesafio(true);
      return;
    }
    registrarDesafio();
    const alvo = alvoDoPulo;
    setAlvoDoPulo(null);
    router.push({ pathname: '/desafio', params: { ate: String(alvo) } });
  }

  return (
    <SafeAreaView style={estilos.tela} edges={['top']}>
      <View style={estilos.cabeca}>
        {/* A sequência aparece quando passa de zero: a conversa não começa pelo zero. */}
        {/* Montada mesmo no zero (invisível), para a luz acender quando o 1º dia chega. */}
        <View
          style={[estilos.indicador, sequencia > 0 ? null : estilos.oculto]}
          importantForAccessibility={sequencia > 0 ? 'auto' : 'no-hide-descendants'}
          accessibilityElementsHidden={sequencia === 0}>
          <LuzDaSequenciaQueAcende tamanho={22} dias={sequencia} />
          {sequencia > 0 ? <Text style={estilos.sequencia}>{textoDeDias(sequencia)}</Text> : null}
        </View>
        <View style={estilos.indicador}>
          <AnelDaMetaQueEnche tamanho={20} progresso={feitasHoje / metaDiaria} />
          <Text style={[estilos.meta, metaCumprida ? { color: cor.luz } : null]}>
            {metaCumprida ? 'Meta de hoje cumprida' : `Meta de hoje: ${feitasHoje} de ${metaDiaria}`}
          </Text>
        </View>
      </View>

      {/* Toque longo no banner abre o Laboratório (ferramentas de teste, fora da trilha). */}
      <Pressable
        onLongPress={() => {
          haptico.selecao();
          router.push('/laboratorio');
        }}
        delayLongPress={700}
        accessible={false}
        style={estilos.banner}>
        <View style={estilos.bannerTextos}>
          {/* A matéria é o seletor: "Português ▾" abre o cartão "Trocar matéria". */}
          <View style={estilos.bannerLinhaDaMateria}>
            {materias.length > 1 ? (
              <Pressable
                onPress={() => {
                  haptico.leve();
                  setMateriasAbertas(true);
                }}
                hitSlop={{ top: 12, bottom: 12, left: 8, right: 8 }}
                accessibilityRole="button"
                accessibilityLabel={`Matéria: ${materia.nome}. Trocar matéria`}
                style={({ pressed }) => [estilos.seletorDeMateria, pressed ? { opacity: 0.7 } : null]}>
                <Text style={estilos.bannerPequeno}>{materia.nomeCurto}</Text>
                <IconeAbrirEscolha tamanho={16} />
              </Pressable>
            ) : (
              <Text style={estilos.bannerPequeno}>{materia.nomeCurto}</Text>
            )}
            <Text style={[estilos.bannerPequeno, estilos.bannerPequenoResto]} numberOfLines={1}>
              {` · Módulo ${numeroDoModulo}${c ? ` · ${c.nome}` : ''}`}
            </Text>
          </View>
          <Text style={estilos.bannerTitulo}>{nomeDoModulo}</Text>
          {/* Sempre uma linha, para o banner (e a trilha abaixo dele) ter a mesma altura. Diz o quanto falta
              para o farol, que fica no alto da trilha e nem sempre aparece na tela. */}
          <Text style={estilos.bannerLinha} numberOfLines={1}>
            {`${
              farolAceso
                ? 'Farol aceso'
                : vezDoFarol
                  ? 'Hoje: acender o farol'
                  : `${totalDePartes - concluidas} ${totalDePartes - concluidas === 1 ? 'parte' : 'partes'} até o farol`
            }${modulosEmRevisao.has(modulo.id) ? ' · conteúdo em revisão' : ''}`}
          </Text>
        </View>
        <Pressable
          onPress={() => {
            haptico.leve();
            setListaAberta(true);
          }}
          accessibilityRole="button"
          accessibilityLabel={`Ver os módulos de ${materia.nomeCurto}`}
          style={estilos.bannerBotao}>
          <IconeModulos tamanho={26} />
        </Pressable>
      </Pressable>

      {paraVoce ? (
        <Animated.View key={paraVoce.chave} entering={FadeInDown.duration(250)}>
          <Pressable
            onPress={() => {
              haptico.leve();
              paraVoce.onPress();
            }}
            accessibilityRole="button"
            accessibilityLabel={`Para você: ${paraVoce.titulo}, ${paraVoce.sub}`}
            style={estilos.paraVoce}>
            {paraVoce.icone}
            <View style={estilos.paraVoceTextos}>
              <Text style={estilos.paraVoceRotulo}>Para você</Text>
              <Text style={estilos.paraVoceTitulo}>{paraVoce.titulo}</Text>
              <Text style={estilos.paraVoceSub}>{paraVoce.sub}</Text>
            </View>
            <IconeSeta tamanho={20} cor={cor.textoSuave} />
          </Pressable>
        </Animated.View>
      ) : null}

      <View style={estilos.areaDaTrilha}>
        <ScrollView
          ref={rolagem}
          onLayout={(e) => setAlturaVisivel(e.nativeEvent.layout.height)}
          contentContainerStyle={estilos.rolagem}
          showsVerticalScrollIndicator={false}>
          <View style={estilos.trilha} onLayout={(e) => setLargura(e.nativeEvent.layout.width)}>
            {largura > 0 && !farolAceso && !vezDoFarol ? (
              <FeixeDoFarol
                key={`feixe-${modulo.id}`}
                moduloId={modulo.id}
                largura={largura}
                altura={alturaDaTrilha}
                alvoY={centroDoAtual}
              />
            ) : null}
            {/* As chaves com o id do módulo fazem cada módulo montar a trilha do zero. */}
            <NoTrilha
              key={`farol-${modulo.id}`}
              farol
              estado={farolAceso ? 'feita' : vezDoFarol ? 'atual' : 'bloqueada'}
              rotulo={`Farol de ${nomeDoModulo}`}
              sub={farolAceso ? 'Aceso' : vezDoFarol ? 'Hoje' : 'Estilo de prova'}
              onPress={tocarFarol}
            />
            {[...partes]
              .map((_, i) => partes.length - 1 - i)
              .map((indice) => (
                <NoTrilha
                  key={`${modulo.id}-${indice}`}
                  estado={estadoDaParte(indice)}
                  rotulo={indice === concluidas ? `Parte ${indice + 1}, hoje` : `Parte ${indice + 1}`}
                  sub={partes[indice]}
                  convite={indice === noComConvite ? 'Pular pra cá?' : undefined}
                  acima={ligacao(indice, indice + 1)}
                  abaixo={ligacao(indice, indice - 1)}
                  onPress={() => tocarParte(indice)}
                />
              ))}
          </View>
        </ScrollView>
        <Svg pointerEvents="none" width="100%" height={ESMAECIMENTO} style={estilos.esmaecimento}>
          <Defs>
            <LinearGradient id="esmaecer-topo" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={cor.fundo} stopOpacity={1} />
              <Stop offset="1" stopColor={cor.fundo} stopOpacity={0} />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="100%" height={ESMAECIMENTO} fill="url(#esmaecer-topo)" />
        </Svg>
      </View>

      {/* O botão grande da jornada (etapa 5): um toque começa a lição de hoje. */}
      {acao ? (
        <View
          style={[estilos.rodape, algumCartaoAberto ? estilos.oculto : null]}
          pointerEvents={algumCartaoAberto ? 'none' : 'auto'}
          importantForAccessibility={algumCartaoAberto ? 'no-hide-descendants' : 'auto'}>
          <Botao
            rotulo={acao.rotulo}
            sub={acao.tipo === 'proximoModulo' ? undefined : `+${acao.xp} XP`}
            onPress={() => {
              if (acao.tipo === 'proximoModulo') escolherModulo(acao.moduloId);
              else router.push('/licao');
            }}
          />
        </View>
      ) : null}

      <Aviso texto={aviso} />

      {/* Os cartões só entram esmaecendo; saem na hora, para o fundo não segurar toques enquanto some. */}
      {cartaoAberto && !farolAceso ? (
        <Animated.View entering={FadeIn.duration(duracao.transicao)} style={StyleSheet.absoluteFill}>
          <Pressable style={estilos.fundoCartao} onPress={() => setCartaoAberto(false)} accessibilityLabel="Fechar" />
          <Animated.View entering={FadeInDown.duration(220)} style={estilos.cartao}>
            <Text style={estilos.cartaoTitulo}>{vezDoFarol ? `Farol de ${nomeDoModulo}` : partes[concluidas]}</Text>
            <Text style={estilos.cartaoSub}>
              {vezDoFarol
                ? `${QUESTOES_DO_FAROL} questões no estilo da prova, com tudo o que você viu no módulo. Acenda o farol.`
                : `Lição ${concluidas + 1} de ${totalDePartes} · cerca de 10 questões`}
            </Text>
            <View style={estilos.cartaoBotao}>
              <Botao
                rotulo={vezDoFarol ? 'Acender o farol' : 'Começar'}
                sub={`+${vezDoFarol ? limites.xpDoFarol : limites.xpDaLicao} XP`}
                onPress={() => {
                  setCartaoAberto(false);
                  router.push('/licao');
                }}
              />
            </View>
          </Animated.View>
        </Animated.View>
      ) : null}

      {listaAberta ? (
        <Animated.View entering={FadeIn.duration(duracao.transicao)} style={StyleSheet.absoluteFill}>
          <Pressable style={estilos.fundoCartao} onPress={() => setListaAberta(false)} accessibilityLabel="Fechar" />
          <Animated.View entering={FadeInDown.duration(220)} style={estilos.cartao}>
            <Text style={estilos.cartaoTitulo}>{`Módulos de ${materia.nomeCurto}`}</Text>
            <Text style={estilos.cartaoSub}>Na ordem do que mais cai nas provas.</Text>
            <View style={estilos.lista}>
              {trilha.map((m, i) => {
                const liberado = moduloLiberado(trilha, modulos, i);
                const aceso = farolDoModuloAceso(modulos, m);
                const feitos = progressoDe(modulos, m.id).concluidas;
                const situacao = aceso
                  ? 'Farol aceso'
                  : !liberado
                    ? `Abre quando o farol de ${trilha[i - 1].nome} acender`
                    : feitos > 0
                      ? `${Math.min(feitos, m.partes.length)} de ${m.partes.length} partes`
                      : 'Pronto para começar';
                const emUso = m.id === modulo.id;
                return (
                  <Pressable
                    key={m.id}
                    onPress={() => {
                      if (!liberado) {
                        haptico.aviso();
                        mostrarAviso(`Acenda o farol de ${trilha[i - 1].nome} para abrir este módulo.`);
                        return;
                      }
                      haptico.selecao();
                      escolherModulo(m.id);
                      setListaAberta(false);
                    }}
                    accessibilityRole="button"
                    accessibilityState={{ disabled: !liberado, selected: emUso }}
                    accessibilityLabel={`Módulo ${i + 1}, ${m.nome}, ${situacao}`}
                    style={[estilos.itemDaLista, emUso ? estilos.itemEmUso : null]}>
                    <View style={estilos.itemIcone}>
                      {aceso ? (
                        <IconeFarol tamanho={28} estado="aceso" />
                      ) : liberado ? (
                        <IconeFarol tamanho={28} estado="atual" />
                      ) : (
                        <IconeCadeado tamanho={22} />
                      )}
                    </View>
                    <View style={estilos.itemTextos}>
                      <Text style={estilos.itemNome}>{`${i + 1}. ${m.nome}`}</Text>
                      <Text style={estilos.itemSituacao}>
                        {modulosEmRevisao.has(m.id) ? `${situacao} · em revisão` : situacao}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </Animated.View>
        </Animated.View>
      ) : null}

      {materiasAbertas ? (
        <Animated.View entering={FadeIn.duration(duracao.transicao)} style={StyleSheet.absoluteFill}>
          <Pressable
            style={estilos.fundoCartao}
            onPress={() => setMateriasAbertas(false)}
            accessibilityLabel="Fechar troca de matéria"
          />
          <Animated.View entering={FadeInDown.duration(220)} style={estilos.cartao}>
            <Text style={estilos.cartaoTitulo}>Trocar matéria</Text>
            <Text style={estilos.cartaoSub}>Escolha o que estudar hoje. Cada matéria guarda onde você parou.</Text>
            <TrocarMateria aoEscolher={() => setMateriasAbertas(false)} />
          </Animated.View>
        </Animated.View>
      ) : null}

      {alvoDoPulo !== null ? (
        <Animated.View entering={FadeIn.duration(duracao.transicao)} style={StyleSheet.absoluteFill}>
          <Pressable
            style={estilos.fundoCartao}
            onPress={() => {
              setAlvoDoPulo(null);
              setLimiteDeDesafio(false);
            }}
            accessibilityLabel="Fechar"
          />
          <Animated.View entering={FadeInDown.duration(220)} style={estilos.cartao}>
            <Text style={estilos.cartaoTitulo}>Pular pra cá?</Text>
            <Text style={estilos.cartaoSub}>
              {`Já sabe isso? Prove e avance. ${limites.luzesDoDesafio} luzes, ${concluidas + 1 === alvoDoPulo ? `e a Parte ${alvoDoPulo}` : `e as Partes ${concluidas + 1} a ${alvoDoPulo}`} ficam dominadas.`}
            </Text>
            {limiteDeDesafio ? (
              <View style={estilos.limite}>
                <Text style={estilos.limiteTexto}>
                  <Text style={{ fontFamily: fonte.textoSemi, color: cor.luz }}>
                    Seu desafio de hoje já foi usado.{' '}
                  </Text>
                  Quer mais um? Assista a um vídeo curto ou conheça o Pro. (Simulado no protótipo.)
                </Text>
                <Botao
                  rotulo="Assistir vídeo"
                  sub="+1 desafio"
                  variante="secundario"
                  onPress={() => {
                    ganharDesafio();
                    setLimiteDeDesafio(false);
                    haptico.sucesso();
                  }}
                />
              </View>
            ) : null}
            <View style={estilos.cartaoBotao}>
              <Botao rotulo="Começar desafio" sub={`+${limites.xpDoDesafio} XP`} onPress={comecarDesafio} />
              <Botao
                rotulo="Prefiro fazer as lições"
                variante="terciario"
                onPress={() => {
                  setAlvoDoPulo(null);
                  setLimiteDeDesafio(false);
                }}
              />
            </View>
          </Animated.View>
        </Animated.View>
      ) : null}
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cor.fundo, paddingHorizontal: 16 },
  oculto: { opacity: 0 },
  cabeca: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 40,
    paddingVertical: 6,
  },
  indicador: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  sequencia: { fontFamily: fonte.tituloMedio, fontSize: tamanho.md, color: cor.luz },
  meta: { fontFamily: fonte.texto, fontSize: tamanho.sm, color: cor.textoSuave },
  banner: {
    backgroundColor: cor.mare,
    borderRadius: raio.lg,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerTextos: { flex: 1 },
  bannerLinhaDaMateria: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', maxWidth: '100%' },
  seletorDeMateria: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginLeft: -6,
    paddingLeft: 6,
    paddingRight: 4,
    paddingVertical: 2,
    borderRadius: raio.circulo,
    backgroundColor: cor.mareSombra,
  },
  bannerPequenoResto: { flexShrink: 1 },
  bannerPequeno: { fontFamily: fonte.textoSemi, fontSize: tamanho.xs, color: cor.textoSobreMare },
  bannerTitulo: { fontFamily: fonte.titulo, fontSize: tamanho.lg, color: cor.textoSobreMare },
  bannerLinha: { fontFamily: fonte.textoSemi, fontSize: tamanho.xs, color: cor.textoSobreMare, marginTop: 2 },
  bannerBotao: {
    width: alvoMinimo,
    height: alvoMinimo,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -8,
  },
  lista: { marginTop: 14, gap: 8 },
  itemDaLista: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 64,
    paddingHorizontal: 12,
    borderRadius: raio.md,
    borderWidth: 1,
    borderColor: cor.linhaForte,
    backgroundColor: cor.fundo,
  },
  // Seleção em maré, como no resto do app: o âmbar fica para o próximo passo.
  itemEmUso: { borderColor: cor.mare, backgroundColor: cor.selecionadaFundo },
  itemIcone: { width: 44, alignItems: 'center' },
  itemTextos: { flex: 1 },
  itemNome: { fontFamily: fonte.tituloMedio, fontSize: tamanho.md, color: cor.texto },
  itemSituacao: { fontFamily: fonte.texto, fontSize: tamanho.sm, color: cor.textoSuave },
  paraVoce: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 10,
    minHeight: 64,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: cor.superficie,
    borderColor: cor.linhaForte,
    borderWidth: 1,
    borderRadius: raio.lg,
  },
  paraVoceTextos: { flex: 1 },
  paraVoceRotulo: { fontFamily: fonte.textoSemi, fontSize: tamanho.xs, color: cor.mareClaro },
  paraVoceTitulo: { fontFamily: fonte.tituloMedio, fontSize: tamanho.md, color: cor.texto },
  paraVoceSub: { fontFamily: fonte.texto, fontSize: tamanho.xs, color: cor.textoSuave },
  areaDaTrilha: { flex: 1 },
  esmaecimento: { position: 'absolute', top: 0, left: 0 },
  rolagem: { paddingBottom: 24 },
  trilha: { paddingTop: TOPO_DA_TRILHA },
  rodape: { paddingTop: 10, paddingBottom: 12 },
  fundoCartao: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: cor.sobreposicao },
  cartao: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 32,
    backgroundColor: cor.superficie,
    borderColor: cor.linha,
    borderWidth: 1,
    borderRadius: raio.lg + 4,
    padding: 18,
  },
  cartaoTitulo: { fontFamily: fonte.titulo, fontSize: tamanho.lg, color: cor.texto },
  cartaoSub: {
    fontFamily: fonte.texto,
    fontSize: tamanho.sm,
    lineHeight: 21,
    color: cor.textoSuave,
    marginTop: 2,
  },
  cartaoBotao: { marginTop: 16, gap: 8 },
  limite: {
    marginTop: 12,
    backgroundColor: cor.fundo,
    borderColor: cor.luz,
    borderWidth: 1,
    borderRadius: raio.md,
    padding: 12,
    gap: 10,
  },
  limiteTexto: { fontFamily: fonte.texto, fontSize: tamanho.sm, lineHeight: 21, color: cor.texto },
});
