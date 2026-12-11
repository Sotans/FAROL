import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import {
  Fit,
  RiveView,
  useRiveFile,
  useRiveTrigger,
  useViewModelInstance,
  type RiveFile,
} from '@rive-app/react-native';

import { usarReserva } from './escolha';
import { TRIGGER_DE_FIM, type PropsDaAnimacaoRive } from './tipos';

/**
 * Toca um `.riv` no celular (runtime nativo do Rive). Com "reduzir movimento" ou se o arquivo
 * falhar, mostra a `reserva`. A versão da web fica em `AnimacaoRive.web.tsx`, com as mesmas props.
 */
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
  const { riveFile, error } = useRiveFile(arquivo as Parameters<typeof useRiveFile>[0]);
  useEffect(() => {
    if (error) aoFalhar();
  }, [error, aoFalhar]);
  if (!riveFile) return <View style={style} />;
  return (
    <Vista
      riveFile={riveFile}
      numeros={numeros}
      aoTerminar={aoTerminar}
      rotulo={rotulo}
      style={style}
      aoFalhar={aoFalhar}
    />
  );
}

function Vista({
  riveFile,
  numeros,
  aoTerminar,
  rotulo,
  style,
  aoFalhar,
}: Pick<PropsDaAnimacaoRive, 'numeros' | 'aoTerminar' | 'rotulo' | 'style'> & {
  riveFile: RiveFile;
  aoFalhar: () => void;
}) {
  const { instance } = useViewModelInstance(riveFile);
  const terminar = useRef(aoTerminar);
  useEffect(() => {
    terminar.current = aoTerminar;
  }, [aoTerminar]);

  useEffect(() => {
    if (!instance || !numeros) return;
    for (const [nome, valor] of Object.entries(numeros)) instance.numberProperty(nome)?.set(valor);
  }, [instance, numeros]);

  useRiveTrigger(TRIGGER_DE_FIM, instance, { onTrigger: () => terminar.current?.() });

  return (
    <View style={style} accessible accessibilityRole="image" accessibilityLabel={rotulo}>
      {instance ? (
        <RiveView
          file={riveFile}
          fit={Fit.Contain}
          autoPlay
          dataBind={instance}
          onError={aoFalhar}
          style={{ flex: 1 }}
        />
      ) : null}
    </View>
  );
}
