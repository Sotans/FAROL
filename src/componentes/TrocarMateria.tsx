import { Pressable, StyleSheet, Text, View } from 'react-native';

import { materiaDoModulo, materias } from '@/conteudo/materias';
import { useProgresso } from '@/estado/progresso';
import { IconeDaMateria } from '@/icones';
import { ondeParou, resumoDaMateria } from '@/perfil/resumo';
import { haptico } from '@/servicos/haptico';
import { cor, fonte, raio, tamanho } from '@/tema/tokens';

/**
 * As linhas do cartão "Trocar matéria", na Trilha. A pessoa escolhe a matéria do dia; o app abre o
 * módulo em andamento dela. A matéria atual vem marcada em maré: o âmbar fica para o próximo passo.
 */
export function TrocarMateria({ aoEscolher }: { aoEscolher: () => void }) {
  const { modulo, modulos, escolherMateria } = useProgresso();
  const atual = materiaDoModulo(modulo.id).id;

  return (
    <View style={estilos.lista}>
      {materias.map((m) => {
        const r = resumoDaMateria(m, modulos);
        const onde = ondeParou(m, modulos, modulo.id);
        const farois = `${r.acesos} de ${r.total} ${r.total === 1 ? 'farol aceso' : 'faróis acesos'}`;
        const emUso = m.id === atual;
        const Icone = IconeDaMateria[m.id];
        return (
          <Pressable
            key={m.id}
            onPress={() => {
              haptico.selecao();
              escolherMateria(m.id);
              aoEscolher();
            }}
            accessibilityRole="button"
            accessibilityState={{ selected: emUso }}
            accessibilityLabel={`${m.nome}${emUso ? ', estudando agora' : ''}. ${onde}. ${farois}`}
            style={[estilos.item, emUso ? estilos.itemEmUso : null]}>
            <View style={estilos.icone}>
              <Icone tamanho={24} cor={emUso ? cor.mareClaro : cor.textoSuave} />
            </View>
            <View style={estilos.textos}>
              <View style={estilos.linhaDoNome}>
                <Text style={estilos.nome}>{m.nome}</Text>
                {emUso ? <Text style={estilos.agora}>Estudando agora</Text> : null}
              </View>
              <Text style={estilos.situacao}>{onde}</Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  lista: { marginTop: 14, gap: 8 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 64,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: raio.md,
    borderWidth: 1,
    borderColor: cor.linhaForte,
    backgroundColor: cor.fundo,
  },
  itemEmUso: { borderColor: cor.mare, backgroundColor: cor.selecionadaFundo },
  icone: { width: 44, alignItems: 'center' },
  textos: { flex: 1 },
  linhaDoNome: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', columnGap: 8 },
  agora: { fontFamily: fonte.textoSemi, fontSize: tamanho.xs, color: cor.mareClaro },
  nome: { fontFamily: fonte.tituloMedio, fontSize: tamanho.md, color: cor.texto },
  situacao: { fontFamily: fonte.texto, fontSize: tamanho.sm, color: cor.textoSuave },
});
