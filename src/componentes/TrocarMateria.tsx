import { Pressable, StyleSheet, Text, View } from 'react-native';

import { materiaDoModulo, materias } from '@/conteudo/materias';
import { useProgresso } from '@/estado/progresso';
import { IconeMaterias } from '@/icones';
import { resumoDaMateria } from '@/perfil/resumo';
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
        const situacao = `${r.acesos} de ${r.total} ${r.total === 1 ? 'farol aceso' : 'faróis acesos'}${
          r.emRevisao ? ' · em revisão' : ''
        }`;
        const emUso = m.id === atual;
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
            accessibilityLabel={`${m.nome}, ${situacao}`}
            style={[estilos.item, emUso ? estilos.itemEmUso : null]}>
            <View style={estilos.icone}>
              <IconeMaterias tamanho={24} cor={emUso ? cor.mareClaro : cor.textoSuave} />
            </View>
            <View style={estilos.textos}>
              <Text style={estilos.nome}>{m.nome}</Text>
              <Text style={estilos.situacao}>{situacao}</Text>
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
    paddingHorizontal: 12,
    borderRadius: raio.md,
    borderWidth: 1,
    borderColor: cor.linhaForte,
    backgroundColor: cor.fundo,
  },
  itemEmUso: { borderColor: cor.mare, backgroundColor: cor.selecionadaFundo },
  icone: { width: 44, alignItems: 'center' },
  textos: { flex: 1 },
  nome: { fontFamily: fonte.tituloMedio, fontSize: tamanho.md, color: cor.texto },
  situacao: { fontFamily: fonte.texto, fontSize: tamanho.sm, color: cor.textoSuave },
});
