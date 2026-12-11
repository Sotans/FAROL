import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Degrau, useDegrau } from './Degrau';
import { haptico } from '@/servicos/haptico';
import { tocar } from '@/servicos/som';
import { escurecer } from '@/tema/degrau';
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
 * Botão do FAROL. O primário é a luz do próximo passo: afunda no degrau, como uma tecla, e o
 * halo âmbar se acende ao toque. O secundário afunda num degrau de contorno; o terciário é um
 * link, sem degrau. Rótulos em caixa normal ("Continuar").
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

  const temDegrau = variante !== 'terciario';
  // Desabilitado: o espaço do degrau fica reservado (sem cor), para o botão não mudar de altura
  // quando é habilitado, como o "Confirmar" depois de escolher uma resposta.
  const { y, afundar, soltar } = useDegrau();

  // O botão responde quando o dedo encosta (vibração, som e o afundar); a ação vem ao soltar.
  function encostar() {
    if (desabilitado) return;
    haptico.selecao();
    tocar('toque');
    if (temDegrau) afundar(); // desabilitado já saiu acima
  }

  const rotuloVisivel = (
    <Text style={[estilos.rotulo, variante === 'terciario' ? estilos.rotuloTerciario : null, { color: p.texto }]}>
      {rotulo}
      {sub ? <Text style={estilos.sub}>{`  ${sub}`}</Text> : null}
    </Text>
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={sub ? `${rotulo} ${sub}` : rotulo}
      accessibilityState={{ disabled: desabilitado }}
      disabled={desabilitado}
      onPressIn={encostar}
      onPressOut={soltar}
      onPress={() => onPress?.()}>
      {({ pressed }) =>
        temDegrau ? (
          <Degrau
            corDoDegrau={desabilitado ? 'transparent' : escurecer(cor.luz, 0.35)}
            raio={raio.lg}
            y={y}
            vazado={variante === 'secundario' && !desabilitado}
            style={[
              estilos.base,
              {
                backgroundColor: p.fundo,
                borderColor: p.borda,
                borderWidth: variante === 'secundario' && !desabilitado ? 2 : 0,
              },
              // Halo da luz: um anel fino e um brilho difuso. Ao toque, os dois crescem.
              acende ? { boxShadow: pressed ? brilho.botaoTocado : brilho.botao } : null,
            ]}>
            {rotuloVisivel}
          </Degrau>
        ) : (
          <View style={[estilos.base, { backgroundColor: p.fundo }]}>{rotuloVisivel}</View>
        )
      }
    </Pressable>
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
