import { useContext } from 'react';
import { StyleSheet, Text } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

import { Degrau } from '@/componentes/Degrau';
import { escurecer } from '@/tema/degrau';
import { alvoMinimo, cor, fonte, raio, tamanho } from '@/tema/tokens';
import type { Tom } from './comum';
import { ToqueDaFicha } from './toqueDaFicha';

export type EstadoDaFicha = 'normal' | 'selecionada' | 'certa' | 'errada';

const visualDaFicha: Record<EstadoDaFicha, { fundo: string; borda: string; texto: string }> = {
  normal: { fundo: cor.superficie, borda: cor.linhaForte, texto: cor.texto },
  selecionada: { fundo: cor.selecionadaFundo, borda: cor.mare, texto: cor.texto },
  certa: { fundo: cor.acertoFundo, borda: cor.acerto, texto: cor.acerto },
  errada: { fundo: cor.atencaoFundo, borda: cor.atencao, texto: cor.atencao },
};

/** A peça que se arrasta ou se toca (números, blocos de frase, itens a classificar). */
export function Ficha({
  texto,
  estado = 'normal',
  pequena = false,
}: {
  texto: string;
  estado?: EstadoDaFicha;
  pequena?: boolean;
}) {
  const v = visualDaFicha[estado];
  const doToque = useContext(ToqueDaFicha);
  const parada = useSharedValue(0);
  return (
    <Degrau
      corDoDegrau={escurecer(v.borda, 0.35)}
      raio={raio.md}
      y={doToque ?? parada}
      style={[
        estilos.ficha,
        pequena ? estilos.fichaPequena : null,
        { backgroundColor: v.fundo, borderColor: v.borda },
      ]}>
      <Text style={[estilos.fichaTexto, pequena ? estilos.fichaTextoPequeno : null, { color: v.texto }]}>{texto}</Text>
    </Degrau>
  );
}

/** O estado da ficha a partir do tom da questão: conferida, ela fica verde ou coral. */
export function estadoPeloTom(tom: Tom, selecionada = false): EstadoDaFicha {
  if (tom === 'certo') return 'certa';
  if (tom === 'errado') return 'errada';
  return selecionada ? 'selecionada' : 'normal';
}

const estilos = StyleSheet.create({
  ficha: {
    minHeight: alvoMinimo,
    minWidth: alvoMinimo,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: raio.md,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fichaPequena: { minHeight: 40, paddingHorizontal: 10, paddingVertical: 6 },
  fichaTexto: { fontFamily: fonte.textoSemi, fontSize: tamanho.md, textAlign: 'center' },
  fichaTextoPequeno: { fontSize: tamanho.sm },
});
