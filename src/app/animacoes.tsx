import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Botao } from '@/componentes/Botao';
import { AnimacaoRive } from '@/componentes/rive/AnimacaoRive';
import { IconeFechar } from '@/icones';
import { cor, fonte, raio, tamanho } from '@/tema/tokens';

/* eslint-disable @typescript-eslint/no-require-imports */
const TESTE = require('../../assets/rive/teste.riv') as number;
/** Um arquivo que não é `.riv`: mostra a reserva no lugar da animação. */
const INVALIDO = require('../../assets/favicon.png') as number;
/* eslint-enable @typescript-eslint/no-require-imports */

/**
 * Catálogo das animações Rive, aberto pelo laboratório. Serve para ver cada `.riv` tocando no
 * aparelho e na web, com os dados do app, antes de ir para a tela de verdade.
 */
export default function Animacoes() {
  const [dias, setDias] = useState(7);
  const [vezes, setVezes] = useState(0);
  const [rodada, setRodada] = useState(0);

  return (
    <SafeAreaView style={estilos.tela} edges={['top', 'bottom']}>
      <View style={estilos.topo}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          style={estilos.voltar}>
          <IconeFechar tamanho={26} />
        </Pressable>
        <Text style={estilos.titulo}>Animações Rive</Text>
      </View>
      <ScrollView contentContainerStyle={estilos.corpo}>
        <Secao titulo="Teste do runtime" detalhe={`Terminou ${vezes} ${vezes === 1 ? 'vez' : 'vezes'}`}>
          <AnimacaoRive
            key={rodada}
            arquivo={TESTE}
            numeros={{ dias }}
            aoTerminar={() => setVezes((v) => v + 1)}
            rotulo={`Luz acesa, ${dias} dias`}
            reserva={<Reserva texto={`${dias} dias`} />}
            style={estilos.palco}
          />
          <View style={estilos.botoes}>
            <Botao rotulo="Mais um dia" variante="secundario" onPress={() => setDias((d) => d + 1)} />
            <Botao rotulo="Tocar de novo" variante="secundario" onPress={() => setRodada((r) => r + 1)} />
          </View>
        </Secao>
        <Secao titulo="Arquivo com defeito" detalhe="Deve mostrar a reserva">
          <AnimacaoRive
            arquivo={INVALIDO}
            rotulo="Reserva do arquivo com defeito"
            reserva={<Reserva texto="Reserva no lugar da animação" />}
            style={estilos.palco}
          />
        </Secao>
      </ScrollView>
    </SafeAreaView>
  );
}

function Secao({ titulo, detalhe, children }: { titulo: string; detalhe: string; children: ReactNode }) {
  return (
    <View style={estilos.secao}>
      <Text style={estilos.secaoTitulo}>{titulo}</Text>
      <Text style={estilos.detalhe}>{detalhe}</Text>
      {children}
    </View>
  );
}

function Reserva({ texto }: { texto: string }) {
  return (
    <View style={estilos.reserva}>
      <Text style={estilos.reservaTexto}>{texto}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cor.fundo },
  topo: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 6 },
  voltar: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  titulo: { fontFamily: fonte.titulo, fontSize: tamanho.lg, color: cor.texto },
  corpo: { paddingHorizontal: 16, paddingBottom: 40, gap: 28 },
  secao: { gap: 8 },
  secaoTitulo: { fontFamily: fonte.textoSemi, fontSize: tamanho.sm, color: cor.textoSuave },
  detalhe: { fontFamily: fonte.texto, fontSize: tamanho.xs, color: cor.textoSuave },
  palco: { width: '100%', aspectRatio: 1, backgroundColor: cor.superficie, borderRadius: raio.md, overflow: 'hidden' },
  botoes: { gap: 10 },
  reserva: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  reservaTexto: { fontFamily: fonte.titulo, fontSize: tamanho.lg, color: cor.luz },
});
