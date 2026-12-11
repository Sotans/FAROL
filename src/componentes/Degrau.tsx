import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

import { alvoDoDegrau } from '@/tema/degrau';
import { curva, degrau } from '@/tema/movimento';

/** Move a face para cima (solta) ou para baixo (afundada). Roda no app ou num worklet do gesto. */
export function moverDegrau(y: SharedValue<number>, afundar: boolean, reduzir: boolean) {
  'worklet';
  const alvo = alvoDoDegrau(afundar, reduzir);
  y.set(alvo.ms === 0 ? alvo.y : withTiming(alvo.y, { duration: alvo.ms, easing: curva.saida }));
}

/** A posição da face e as duas ações do toque: afundar ao encostar, soltar ao tirar o dedo. */
export function useDegrau() {
  const reduzir = useReducedMotion();
  const y = useSharedValue(0);
  return {
    y,
    afundar: () => moverDegrau(y, true, reduzir),
    soltar: () => moverDegrau(y, false, reduzir),
  };
}

/**
 * O degrau de botões, opções e fichas, como a lateral de uma tecla: uma camada mais escura atrás,
 * aparecendo só embaixo, e a face por cima. Ao toque, a face desce `degrau.altura` e cobre o degrau;
 * o conjunto não muda de altura. `style` é o da face (fundo, borda, raio, halo).
 */
export function Degrau({
  corDoDegrau,
  raio,
  y,
  vazado = false,
  style,
  children,
}: {
  corDoDegrau: string;
  raio: number;
  y: SharedValue<number>;
  /** Face transparente (botão de contorno): o degrau é só o contorno de baixo, sem preencher o meio. */
  vazado?: boolean;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}) {
  const face = useAnimatedStyle(() => ({ transform: [{ translateY: y.get() }] }));
  return (
    <View>
      <View
        pointerEvents="none"
        style={[
          estilos.degrau,
          { borderRadius: raio },
          vazado ? [estilos.vazado, { borderColor: corDoDegrau }] : { backgroundColor: corDoDegrau },
        ]}
      />
      <Animated.View style={[{ borderRadius: raio, marginBottom: degrau.altura }, style, face]}>
        {children}
      </Animated.View>
    </View>
  );
}

const estilos = StyleSheet.create({
  degrau: { position: 'absolute', left: 0, right: 0, top: degrau.altura, bottom: 0 },
  vazado: { borderWidth: 2, borderTopWidth: 0, borderBottomWidth: degrau.altura },
});
