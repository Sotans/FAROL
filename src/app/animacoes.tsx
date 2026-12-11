import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Botao } from '@/componentes/Botao';
import { IlustracaoDoFarol } from '@/componentes/Ilustracoes';
import { Personagem } from '@/componentes/Personagem';
import { carreiras } from '@/carreiras/dados';
import { AnimacaoRive } from '@/componentes/rive/AnimacaoRive';
import { IconeFechar } from '@/icones';
import { cor, fonte, raio, tamanho } from '@/tema/tokens';

/* eslint-disable @typescript-eslint/no-require-imports */
const GUIA = require('../../assets/rive/guia.riv') as number;
const OFENSIVA = require('../../assets/rive/ofensiva.riv') as number;
const TESTE = require('../../assets/rive/teste.riv') as number;
/** Um arquivo que não é `.riv`: mostra a reserva no lugar da animação. */
const INVALIDO = require('../../assets/favicon.png') as number;
/* eslint-enable @typescript-eslint/no-require-imports */

/**
 * Catálogo das animações Rive, aberto pelo laboratório. Serve para ver cada `.riv` tocando no
 * aparelho e na web, com os dados do app, antes de ir para a tela de verdade.
 */
export default function Animacoes() {
  const [reacao, setReacao] = useState<0 | 1 | 2>(0);
  const [rodadaDoGuia, setRodadaDoGuia] = useState(0);
  const [diasDeOfensiva, setDiasDeOfensiva] = useState(383);
  const [acendeu, setAcendeu] = useState(0);
  const [rodadaDaOfensiva, setRodadaDaOfensiva] = useState(0);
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
        <Secao titulo="Guia na faixa do resultado (prova)" detalhe="Toque em Acertou ou Errou">
          <View style={estilos.cenaDoGuia}>
            {reacao ? (
              <AnimacaoRive
                key={rodadaDoGuia}
                arquivo={GUIA}
                numeros={{ reacao }}
                rotulo={reacao === 1 ? 'Seu guia comemora com você' : 'Seu guia incentiva você'}
                reserva={
                  <Personagem
                    carreira={carreiras[0]}
                    expressao={reacao === 1 ? 'comemorando' : 'incentivando'}
                    tamanho={110}
                  />
                }
                style={estilos.guia}
              />
            ) : (
              <View style={estilos.guia} />
            )}
            <View style={[estilos.faixa, reacao === 2 ? estilos.faixaErro : estilos.faixaAcerto]}>
              <Text style={[estilos.faixaTexto, { color: reacao === 2 ? cor.atencao : cor.acerto }]}>
                {reacao === 2
                  ? 'Quase. Vamos olhar com calma.'
                  : reacao === 1
                    ? 'Isso! Muito bem.'
                    : 'Escolha um resultado'}
              </Text>
            </View>
          </View>
          <View style={estilos.botoes}>
            <Botao
              rotulo="Acertou"
              variante="secundario"
              onPress={() => {
                setReacao(1);
                setRodadaDoGuia((r) => r + 1);
              }}
            />
            <Botao
              rotulo="Errou"
              variante="secundario"
              onPress={() => {
                setReacao(2);
                setRodadaDoGuia((r) => r + 1);
              }}
            />
          </View>
        </Secao>
        <Secao titulo="Acender a ofensiva" detalhe={`Terminou ${acendeu} ${acendeu === 1 ? 'vez' : 'vezes'}`}>
          <AnimacaoRive
            key={rodadaDaOfensiva}
            arquivo={OFENSIVA}
            numeros={{ dias: diasDeOfensiva }}
            aoTerminar={() => setAcendeu((v) => v + 1)}
            rotulo={`Farol aceso, ${rotuloDaOfensiva(diasDeOfensiva)}`}
            reserva={<ReservaDaOfensiva dias={diasDeOfensiva} />}
            style={[estilos.palco, estilos.palcoDoFarol]}
          />
          <View style={estilos.botoes}>
            <Botao rotulo="Mais um dia" variante="secundario" onPress={() => setDiasDeOfensiva((d) => d + 1)} />
            <Botao rotulo="Tocar de novo" variante="secundario" onPress={() => setRodadaDaOfensiva((r) => r + 1)} />
          </View>
        </Secao>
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

function rotuloDaOfensiva(dias: number) {
  return `${dias} ${dias === 1 ? 'dia' : 'dias'} de ofensiva`;
}

/** Sem animação (reduzir movimento ou falha): o farol aceso parado e o número. */
function ReservaDaOfensiva({ dias }: { dias: number }) {
  return (
    <View style={estilos.reserva}>
      <IlustracaoDoFarol estado="aceso" altura={220} decorativa />
      <Text style={estilos.reservaTexto}>{rotuloDaOfensiva(dias)}</Text>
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
  cenaDoGuia: { backgroundColor: cor.fundo, borderRadius: raio.md, overflow: 'hidden', paddingTop: 16 },
  /** Mesma proporção da prancheta do guia (240 × 220), encostado na faixa. */
  guia: { width: 200, aspectRatio: 240 / 220, marginLeft: 8, alignItems: 'center', justifyContent: 'flex-end' },
  faixa: { paddingHorizontal: 16, paddingVertical: 20, borderTopWidth: 2 },
  faixaAcerto: { backgroundColor: cor.acertoFundo, borderTopColor: cor.acerto },
  faixaErro: { backgroundColor: cor.atencaoFundo, borderTopColor: cor.atencao },
  faixaTexto: { fontFamily: fonte.titulo, fontSize: tamanho.md },
  /** Mesma proporção da prancheta do `.riv` (360 × 520). */
  palcoDoFarol: { aspectRatio: 360 / 520, backgroundColor: cor.fundo },
  botoes: { gap: 10 },
  reserva: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  reservaTexto: { fontFamily: fonte.titulo, fontSize: tamanho.lg, color: cor.luz },
});
