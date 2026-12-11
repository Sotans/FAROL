import { Asset } from 'expo-asset';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { Fit, Layout, RuntimeLoader, useRive, useViewModelInstanceTrigger } from '@rive-app/react-canvas';

import { usarReserva } from './escolha';
import { MAQUINA_PADRAO, TRIGGER_DE_FIM, type PropsDaAnimacaoRive } from './tipos';

// O wasm do Rive sai do próprio app, não de um CDN de terceiros.
RuntimeLoader.setWasmUrl(
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  Asset.fromModule(require('@rive-app/canvas/rive.wasm')).uri,
);

/** Versão web do `AnimacaoRive` (runtime web oficial do Rive), com as mesmas props do celular. */
export function AnimacaoRive(props: PropsDaAnimacaoRive) {
  const reduzir = useReducedMotion();
  const [falhou, setFalhou] = useState(false);
  if (usarReserva({ reduzir, falhou })) {
    return (
      <View style={props.style} accessible accessibilityRole="image" accessibilityLabel={props.rotulo}>
        {props.reserva}
      </View>
    );
  }
  return <Tocador {...props} aoFalhar={() => setFalhou(true)} />;
}

function Tocador({
  arquivo,
  numeros,
  aoTerminar,
  rotulo,
  style,
  aoFalhar,
}: PropsDaAnimacaoRive & { aoFalhar: () => void }) {
  const { rive, RiveComponent } = useRive({
    src: Asset.fromModule(arquivo).uri,
    stateMachine: MAQUINA_PADRAO,
    autoplay: true,
    autoBind: true,
    layout: new Layout({ fit: Fit.Contain }),
    onLoadError: aoFalhar,
  });
  const terminar = useRef(aoTerminar);
  useEffect(() => {
    terminar.current = aoTerminar;
  }, [aoTerminar]);

  useEffect(() => {
    const instancia = rive?.viewModelInstance;
    if (!instancia || !numeros) return;
    for (const [nome, valor] of Object.entries(numeros)) {
      const propriedade = instancia.number(nome);
      if (propriedade) propriedade.value = valor;
    }
  }, [rive, numeros]);

  useViewModelInstanceTrigger(TRIGGER_DE_FIM, rive?.viewModelInstance, {
    onTrigger: () => terminar.current?.(),
  });

  return (
    <View style={style} accessible accessibilityRole="image" accessibilityLabel={rotulo}>
      <RiveComponent style={{ width: '100%', height: '100%' }} />
    </View>
  );
}
