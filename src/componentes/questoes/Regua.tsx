import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { arredondar } from '@/licao/interativas';
import type { QuestaoDeRegua } from '@/licao/tipos';
import { haptico } from '@/servicos/haptico';
import { molaDeGesto } from '@/tema/movimento';
import { cor, fonte, raio, tamanho } from '@/tema/tokens';
import type { PropsDaQuestao } from './comum';
import { valorNoX, xDoValor } from './gestos';

const MARCADOR = 34;

/**
 * Arrastar na régua: a pessoa leva o marcador até o valor (ou toca direto no ponto da régua).
 * O marcador segue o dedo; o número e a vibração mudam a cada passo, e ao soltar o marcador
 * encaixa no passo com uma mola. O gesto roda no worklet: a tela só é chamada quando o passo muda.
 * Para leitor de tela, a régua é "ajustável" (mais e menos).
 */
export function Regua({ questao: q, resposta, tom, travada, onMudar }: PropsDaQuestao<QuestaoDeRegua>) {
  const valor = resposta.tipo === 'regua' ? resposta.valor : q.min;
  const texto = `${q.prefixo ?? ''}${valor.toLocaleString('pt-BR')}${q.sufixo ?? ''}`;
  const limites = { min: q.min, max: q.max, passo: q.passo };
  const reduzir = useReducedMotion();

  const largura = useSharedValue(0);
  const posicao = useSharedValue(0);
  const arrastando = useSharedValue(false);
  const ultimo = useSharedValue(valor);
  const velocidade = useSharedValue(0);

  // A resposta mudou por fora (leitor de tela, nova questão): o marcador vai até ela.
  useEffect(() => {
    ultimo.set(valor);
    if (!arrastando.get()) posicao.set(xDoValor(limites, valor, largura.get()));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valor, q.min, q.max]);

  /**
   * Registra o valor na tela. `vibrar` é falso no primeiro toque sem mudança: ele conta como
   * "mexeu" (ou o Confirmar nunca acenderia quando a resposta certa é o ponto de partida).
   */
  function registrar(novo: number, vibrar: boolean) {
    if (vibrar) haptico.selecao();
    onMudar({ tipo: 'regua', valor: novo });
  }

  const arraste = usePanGesture({
    enabled: !travada,
    minDistance: 0,
    onBegin: (e) => {
      const w = largura.get();
      const novo = valorNoX(limites, e.x, w);
      if (novo === null) return;
      arrastando.set(true);
      velocidade.set(0);
      posicao.set(Math.min(Math.max(e.x, 0), w));
      const mudou = novo !== ultimo.get();
      ultimo.set(novo);
      scheduleOnRN(registrar, novo, mudou);
    },
    onUpdate: (e) => {
      const w = largura.get();
      const novo = valorNoX(limites, e.x, w);
      if (novo === null) return;
      velocidade.set(e.velocityX);
      posicao.set(Math.min(Math.max(e.x, 0), w));
      if (novo !== ultimo.get()) {
        ultimo.set(novo);
        scheduleOnRN(registrar, novo, true);
      }
    },
    onFinalize: () => {
      if (!arrastando.get()) return;
      arrastando.set(false);
      const alvo = xDoValor(limites, ultimo.get(), largura.get());
      posicao.set(reduzir ? alvo : withSpring(alvo, { ...molaDeGesto, velocity: velocidade.get() }));
    },
  });

  const corDoMarcador = tom === 'certo' ? cor.acerto : tom === 'errado' ? cor.atencao : cor.luz;
  // Sem repetidas: numa régua curta, duas marcas podem cair no mesmo número.
  const marcas = [...new Set([0, 0.25, 0.5, 0.75, 1].map((f) => arredondar(q, q.min + f * (q.max - q.min))))];

  const estiloMarcador = useAnimatedStyle(() => ({
    opacity: largura.get() > 0 ? 1 : 0,
    transform: [{ translateX: posicao.get() }],
  }));
  // O preenchido é absoluto e sem filhos: animar a largura não recalcula o resto da tela.
  const estiloPreenchido = useAnimatedStyle(() => ({ width: posicao.get() }));

  return (
    <View style={estilos.raiz}>
      <Text style={[estilos.valor, { color: tom === 'neutro' ? cor.texto : corDoMarcador }]}>{texto}</Text>
      <GestureDetector gesture={arraste}>
        <View
          style={estilos.areaDeToque}
          onLayout={(e) => {
            const w = e.nativeEvent.layout.width;
            largura.set(w);
            posicao.set(xDoValor(limites, valor, w));
          }}
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel="Régua"
          accessibilityValue={{ min: q.min, max: q.max, now: valor, text: texto }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={(e) => {
            if (travada) return;
            const delta = e.nativeEvent.actionName === 'increment' ? q.passo : -q.passo;
            onMudar({ tipo: 'regua', valor: arredondar(q, valor + delta) });
          }}>
          <View style={estilos.trilho}>
            <Animated.View style={[estilos.preenchido, { backgroundColor: corDoMarcador }, estiloPreenchido]} />
          </View>
          <Animated.View
            pointerEvents="none"
            style={[estilos.marcador, { borderColor: corDoMarcador }, estiloMarcador]}
          />
        </View>
      </GestureDetector>
      <View style={estilos.marcas}>
        {marcas.map((m) => (
          <Text key={m} style={estilos.marca}>
            {m.toLocaleString('pt-BR')}
          </Text>
        ))}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  raiz: { gap: 6, paddingHorizontal: 6 },
  valor: { fontFamily: fonte.titulo, fontSize: tamanho.xxl + 2, textAlign: 'center', fontVariant: ['tabular-nums'] },
  areaDeToque: { height: 56, justifyContent: 'center' },
  trilho: { height: 10, borderRadius: raio.circulo, backgroundColor: cor.linha, overflow: 'hidden' },
  preenchido: { position: 'absolute', left: 0, top: 0, bottom: 0 },
  marcador: {
    position: 'absolute',
    top: (56 - MARCADOR) / 2,
    left: -MARCADOR / 2,
    width: MARCADOR,
    height: MARCADOR,
    borderRadius: raio.circulo,
    borderWidth: 5,
    backgroundColor: cor.texto,
  },
  marcas: { flexDirection: 'row', justifyContent: 'space-between' },
  marca: { fontFamily: fonte.texto, fontSize: tamanho.xs, color: cor.textoSuave, fontVariant: ['tabular-nums'] },
});
