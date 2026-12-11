import { Pressable, StyleSheet, Text } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

import { haptico } from '@/servicos/haptico';
import { tocar } from '@/servicos/som';
import { curva, toque } from '@/tema/movimento';
import { alvoMinimo, brilho, cor, fonte, raio, tamanho } from '@/tema/tokens';

export type VarianteBotao = 'primario' | 'secundario' | 'terciario';

type Props = {
  rotulo: string;
  sub?: string;
  onPress?: () => void;
  variante?: VarianteBotao;
  desabilitado?: boolean;
};

/**
 * Botão do FAROL. O primário é a luz do próximo passo: em vez de uma sola que afunda,
 * ele tem um halo âmbar que se acende ao toque. Rótulos em caixa normal ("Continuar").
 */
const paleta = {
  primario: { fundo: cor.luz, texto: cor.textoSobreLuz, borda: 'transparent' },
  secundario: { fundo: 'transparent', texto: cor.luz, borda: cor.luz },
  terciario: { fundo: 'transparent', texto: cor.textoSuave, borda: 'transparent' },
  desabilitado: { fundo: cor.linha, texto: cor.textoSuave, borda: 'transparent' },
} as const;

export function Botao({ rotulo, sub, onPress, variante = 'primario', desabilitado = false }: Props) {
  const p = paleta[desabilitado ? 'desabilitado' : variante];
  const acende = variante === 'primario' && !desabilitado;

  const reduzir = useReducedMotion();
  const escala = useSharedValue(1);
  const animado = useAnimatedStyle(() => ({ transform: [{ scale: escala.value }] }));

  // O botão responde quando o dedo encosta (vibração, som e escala); a ação vem ao soltar.
  function encostar() {
    if (desabilitado) return;
    haptico.selecao();
    tocar('toque');
    if (!reduzir && variante !== 'terciario') {
      escala.set(withTiming(toque.escala, { duration: toque.ms, easing: curva.saida }));
    }
  }

  function soltar() {
    escala.set(withTiming(1, { duration: toque.ms, easing: curva.saida }));
  }

  return (
    <Animated.View style={animado}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={sub ? `${rotulo} ${sub}` : rotulo}
        accessibilityState={{ disabled: desabilitado }}
        disabled={desabilitado}
        onPressIn={encostar}
        onPressOut={soltar}
        onPress={() => onPress?.()}
        style={({ pressed }) => [
          estilos.base,
          {
            backgroundColor: p.fundo,
            borderColor: p.borda,
            borderWidth: variante === 'secundario' && !desabilitado ? 2 : 0,
          },
          // Halo da luz: um anel fino e um brilho difuso. Ao toque, os dois crescem.
          acende ? { boxShadow: pressed ? brilho.botaoTocado : brilho.botao } : null,
        ]}>
        <Text style={[estilos.rotulo, variante === 'terciario' ? estilos.rotuloTerciario : null, { color: p.texto }]}>
          {rotulo}
          {sub ? <Text style={estilos.sub}>{`  ${sub}`}</Text> : null}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const estilos = StyleSheet.create({
  base: {
    minHeight: alvoMinimo + 6,
    borderRadius: raio.lg,
    paddingHorizontal: 18,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rotulo: {
    fontFamily: fonte.botao,
    fontSize: tamanho.md,
    textAlign: 'center',
  },
  rotuloTerciario: { fontFamily: fonte.textoSemi, fontSize: tamanho.sm },
  sub: {
    fontFamily: fonte.textoSemi,
    opacity: 0.7,
  },
});
