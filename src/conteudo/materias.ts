import { moduloEmAndamento, type ProgressoDosModulos } from '@/estado/modulos';
import { trilhaDeAdministrativo } from './administrativo';
import { trilhaDeConstitucional } from './constitucional';
import { trilhaDeRaciocinioLogico } from './raciocinio';
import type { Modulo } from './tipos';
import { trilhaDePortugues } from './trilha';

/**
 * O catálogo: cada matéria com os seus módulos, na ordem de estudo.
 * A pessoa escolhe a matéria do dia; o padrão é a última estudada (o módulo atual).
 */
export type IdMateria = Modulo['materia'];

export type Materia = {
  id: IdMateria;
  nome: string;
  /** Para o banner da Trilha. */
  nomeCurto: string;
  modulos: readonly Modulo[];
};

const catalogo: Materia[] = [
  { id: 'portugues', nome: 'Língua Portuguesa', nomeCurto: 'Português', modulos: trilhaDePortugues },
  {
    id: 'raciocinioLogico',
    nome: 'Raciocínio Lógico',
    nomeCurto: 'Raciocínio Lógico',
    modulos: trilhaDeRaciocinioLogico,
  },
  {
    id: 'constitucional',
    nome: 'Direito Constitucional',
    nomeCurto: 'Constitucional',
    modulos: trilhaDeConstitucional,
  },
  {
    id: 'administrativo',
    nome: 'Direito Administrativo',
    nomeCurto: 'Administrativo',
    modulos: trilhaDeAdministrativo,
  },
];

/** Só as matérias que já têm módulos. */
export const materias: readonly Materia[] = catalogo.filter((m) => m.modulos.length > 0);

export const todosOsModulos: readonly Modulo[] = materias.flatMap((m) => m.modulos);

export function moduloPorId(id: string): Modulo {
  return todosOsModulos.find((m) => m.id === id) ?? materias[0].modulos[0];
}

export function materiaDoModulo(id: string): Materia {
  const modulo = moduloPorId(id);
  return materias.find((m) => m.id === modulo.materia) ?? materias[0];
}

/** O módulo que fica aberto ao trocar para a matéria `id`. A mesma matéria, ou uma sem módulos, não muda nada. */
export function moduloAoTrocarDeMateria(moduloAtual: string, id: IdMateria, modulos: ProgressoDosModulos): string {
  const destino = materias.find((m) => m.id === id);
  if (!destino) return moduloAtual;
  const conhecido = todosOsModulos.some((m) => m.id === moduloAtual);
  if (conhecido && materiaDoModulo(moduloAtual).id === id) return moduloAtual;
  return moduloEmAndamento(destino.modulos, modulos).id;
}
