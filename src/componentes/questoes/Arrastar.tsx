import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { View, type StyleProp, type ViewInstance, type ViewStyle } from 'react-native';
import { GestureDetector, useExclusiveGestures, usePanGesture, useTapGesture } from 'react-native-gesture-handler';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  type SharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { moverDegrau } from '@/componentes/Degrau';
import { haptico } from '@/servicos/haptico';
import { molaDeGesto } from '@/tema/movimento';
import { origemDoArraste, zonaNoPonto, type Retangulo } from './gestos';
import { ToqueDaFicha } from './toqueDaFicha';

/**
 * Arrastar e soltar das questões: fichas (Arrastavel) que a pessoa leva com o dedo até uma
 * zona (ZonaDeSoltura). Tocar numa ficha também funciona (o mesmo efeito, sem arrastar),
 * o que mantém a questão acessível para leitor de tela e para quem prefere tocar.
 *
 * Enquanto a pessoa arrasta, quem se move é uma cópia da ficha (o "fantasma"), desenhada por
 * cima de tudo na área da questão. A ficha original fica invisível no lugar. Assim a ficha
 * nunca passa por trás de outra parte da tela: no Android, o zIndex só vale entre irmãos.
 *
 * O gesto roda no worklet, junto com a animação: a tela só é chamada quando o arraste começa,
 * quando a zona sob o dedo muda e na soltura. As zonas são medidas na janela quando o dedo
 * encosta; ao soltar, vale a zona sob o dedo. Fora de uma zona, a ficha volta com uma mola que
 * herda a velocidade do dedo, e pegá-la de novo no caminho continua de onde ela está.
 */

type Fantasma = { conteudo: ReactNode; x: number; y: number; largura: number; altura: number };

type Contexto = {
  registrar: (id: string, ref: ViewInstance | null) => void;
  medir: () => Promise<void>;
  sobre: string | null;
  setSobre: (id: string | null) => void;
  /**
   * Mostra o fantasma da ficha. `continuar`: a mesma ficha foi pega de novo durante a volta,
   * e o fantasma que já está na tela segue de onde está. `mostrarOriginal` reaparece a ficha
   * no lugar quando o fantasma some.
   */
  iniciarFantasma: (
    conteudo: ReactNode,
    origem: ViewInstance | null,
    continuar: boolean,
    mostrarOriginal: () => void,
  ) => void;
  /** Some com o fantasma e mostra a ficha original. */
  encerrarFantasma: () => void;
  /** Deslocamento do fantasma, de quem é ele, se está voltando e as zonas medidas. */
  dx: SharedValue<number>;
  dy: SharedValue<number>;
  dono: SharedValue<string>;
  voltando: SharedValue<boolean>;
  medidas: SharedValue<Retangulo[]>;
};

const ContextoDeArrastar = createContext<Contexto | null>(null);

function medirNaJanela(ref: ViewInstance): Promise<Omit<Retangulo, 'id'>> {
  return new Promise((ok) =>
    ref.measureInWindow((x: number, y: number, largura: number, altura: number) => ok({ x, y, largura, altura })),
  );
}

export function AreaDeArrastar({ children }: { children: ReactNode }) {
  const area = useRef<ViewInstance>(null);
  const zonas = useRef(new Map<string, ViewInstance>());
  const [sobre, setSobre] = useState<string | null>(null);
  const [fantasma, setFantasma] = useState<Fantasma | null>(null);
  const mostrarAtual = useRef<(() => void) | null>(null);
  const dx = useSharedValue(0);
  const dy = useSharedValue(0);
  const dono = useSharedValue('');
  const voltando = useSharedValue(false);
  const medidas = useSharedValue<Retangulo[]>([]);

  const registrar = useCallback((id: string, ref: ViewInstance | null) => {
    if (ref) zonas.current.set(id, ref);
    else zonas.current.delete(id);
  }, []);

  const medir = useCallback(async () => {
    const lista = await Promise.all(
      [...zonas.current.entries()].map(async ([id, ref]) => ({ id, ...(await medirNaJanela(ref)) })),
    );
    medidas.set(lista);
  }, [medidas]);

  const iniciarFantasma = useCallback(
    (conteudo: ReactNode, origem: ViewInstance | null, continuar: boolean, mostrarOriginal: () => void) => {
      if (!continuar) {
        // Outra ficha ainda voltava: ela reaparece no lugar, e o fantasma passa para esta.
        mostrarAtual.current?.();
        if (origem && area.current) {
          const daArea = area.current;
          void Promise.all([medirNaJanela(origem), medirNaJanela(daArea)]).then(([o, a]) =>
            setFantasma({ conteudo, x: o.x - a.x, y: o.y - a.y, largura: o.largura, altura: o.altura }),
          );
        }
      }
      mostrarAtual.current = mostrarOriginal;
    },
    [],
  );

  const encerrarFantasma = useCallback(() => {
    setFantasma(null);
    mostrarAtual.current?.();
    mostrarAtual.current = null;
  }, []);

  const voando = useAnimatedStyle(() => ({
    transform: [{ translateX: dx.get() }, { translateY: dy.get() }, { scale: 1.06 }],
  }));

  const valor = useMemo(
    () => ({ registrar, medir, sobre, setSobre, iniciarFantasma, encerrarFantasma, dx, dy, dono, voltando, medidas }),
    [registrar, medir, sobre, iniciarFantasma, encerrarFantasma, dx, dy, dono, voltando, medidas],
  );

  return (
    <ContextoDeArrastar.Provider value={valor}>
      <View ref={area} collapsable={false}>
        {children}
        {fantasma ? (
          <Animated.View
            pointerEvents="none"
            style={[
              {
                position: 'absolute',
                left: fantasma.x,
                top: fantasma.y,
                width: fantasma.largura,
                height: fantasma.altura,
                zIndex: 1000,
                elevation: 8,
              },
              voando,
            ]}>
            {fantasma.conteudo}
          </Animated.View>
        ) : null}
      </View>
    </ContextoDeArrastar.Provider>
  );
}

function useArrastar() {
  const c = useContext(ContextoDeArrastar);
  if (!c) throw new Error('Use Arrastavel e ZonaDeSoltura dentro de AreaDeArrastar');
  return c;
}

/** Uma zona onde as fichas podem ser soltas. `estiloSobre` aparece enquanto uma ficha passa por cima. */
export function ZonaDeSoltura({
  id,
  children,
  style,
  estiloSobre,
}: {
  id: string;
  children?: ReactNode;
  style?: StyleProp<ViewStyle>;
  estiloSobre?: StyleProp<ViewStyle>;
}) {
  const { registrar, sobre } = useArrastar();
  const ref = useRef<ViewInstance>(null);
  useEffect(() => {
    registrar(id, ref.current);
    return () => registrar(id, null);
  }, [id, registrar]);
  return (
    <View ref={ref} collapsable={false} style={[style, sobre === id ? estiloSobre : null]}>
      {children}
    </View>
  );
}

/**
 * Uma ficha que se arrasta. Ao soltar numa zona, chama `onSoltar` com ela (ou null, fora de
 * qualquer zona); a tela decide para onde a ficha vai de verdade. Solta fora de uma zona,
 * a ficha volta ao lugar com uma mola. Um arraste cancelado (a rolagem tomou o gesto, uma
 * ligação chegou) nunca conta como soltura.
 */
export function Arrastavel({
  children,
  onSoltar,
  onToque,
  desabilitado = false,
  rotulo,
  style,
}: {
  children: ReactNode;
  onSoltar: (zona: string | null) => void;
  onToque: () => void;
  desabilitado?: boolean;
  /** O que o leitor de tela anuncia, e o que acontece ao tocar duas vezes. */
  rotulo: string;
  style?: StyleProp<ViewStyle>;
}) {
  const { medir, setSobre, iniciarFantasma, encerrarFantasma, dx, dy, dono, voltando, medidas } = useArrastar();
  const ref = useRef<ViewInstance>(null);
  const eu = useId();
  const reduzir = useReducedMotion();
  const escondida = useSharedValue(0);
  const zonaAtual = useSharedValue<string | null>(null);
  const inicioX = useSharedValue(0);
  const inicioY = useSharedValue(0);
  // A face da ficha (degrau): afunda quando o dedo encosta, volta quando sai ou o arraste começa.
  const face = useSharedValue(0);

  function mostrarOriginal() {
    escondida.set(0);
  }

  function comecar(continuar: boolean) {
    haptico.selecao();
    iniciarFantasma(children, ref.current, continuar, mostrarOriginal);
  }

  function soltar(zona: string | null, contar: boolean) {
    if (zona !== null) encerrarFantasma();
    if (contar) onSoltar(zona);
  }

  const pan = usePanGesture({
    enabled: !desabilitado,
    minDistance: 6,
    // Mede as zonas assim que o dedo encosta, antes de o arraste começar: as medidas já
    // estão prontas no primeiro movimento, mesmo se a tela rolou desde o último arraste.
    onBegin: () => {
      moverDegrau(face, true, reduzir);
      scheduleOnRN(medir);
    },
    onFinalize: () => {
      moverDegrau(face, false, reduzir);
    },
    onActivate: () => {
      const continuar = voltando.get() && dono.get() === eu;
      cancelAnimation(dx);
      cancelAnimation(dy);
      inicioX.set(origemDoArraste(continuar, dx.get()));
      inicioY.set(origemDoArraste(continuar, dy.get()));
      dx.set(inicioX.get());
      dy.set(inicioY.get());
      voltando.set(false);
      dono.set(eu);
      zonaAtual.set(null);
      // A original some e quem se move é o fantasma: a face já fica no lugar para quando ela voltar.
      face.set(0);
      escondida.set(1);
      scheduleOnRN(comecar, continuar);
    },
    onUpdate: (e) => {
      dx.set(inicioX.get() + e.translationX);
      dy.set(inicioY.get() + e.translationY);
      const z = zonaNoPonto(medidas.get(), e.absoluteX, e.absoluteY);
      if (z !== zonaAtual.get()) {
        zonaAtual.set(z);
        scheduleOnRN(setSobre, z);
      }
    },
    onDeactivate: (e) => {
      scheduleOnRN(setSobre, null);
      // Um arraste cancelado (a rolagem tomou o gesto) nunca conta como soltura: a ficha volta.
      const z = e.canceled ? null : zonaNoPonto(medidas.get(), e.absoluteX, e.absoluteY);
      if (z === null) {
        if (reduzir) {
          dx.set(0);
          dy.set(0);
          scheduleOnRN(encerrarFantasma);
        } else {
          voltando.set(true);
          dy.set(withSpring(0, { ...molaDeGesto, velocity: e.velocityY }));
          dx.set(
            withSpring(0, { ...molaDeGesto, velocity: e.velocityX }, (terminou) => {
              // Interrompida (a ficha foi pega de novo), a volta não termina aqui.
              if (!terminou) return;
              voltando.set(false);
              scheduleOnRN(encerrarFantasma);
            }),
          );
        }
      }
      // Numa zona, a tela já desenha a ficha no destino; fora dela (ou cancelado), ela volta.
      scheduleOnRN(soltar, z, !e.canceled);
    },
  });

  const toque = useTapGesture({
    enabled: !desabilitado,
    onActivate: () => {
      scheduleOnRN(tocou);
    },
  });

  function tocou() {
    haptico.leve();
    onToque();
  }

  const gesto = useExclusiveGestures(pan, toque);

  const animado = useAnimatedStyle(() => ({ opacity: escondida.get() ? 0 : 1 }));

  return (
    <GestureDetector gesture={gesto}>
      <Animated.View
        ref={ref}
        collapsable={false}
        style={[style, animado]}
        accessible
        accessibilityRole="button"
        accessibilityLabel={rotulo}
        accessibilityState={{ disabled: desabilitado }}
        accessibilityActions={[{ name: 'activate' }]}
        onAccessibilityAction={() => !desabilitado && onToque()}>
        <ToqueDaFicha.Provider value={face}>{children}</ToqueDaFicha.Provider>
      </Animated.View>
    </GestureDetector>
  );
}
