import {
  type IdMateria,
  materiaDoModulo,
  materias,
  moduloAoTrocarDeMateria,
  moduloPorId,
  todosOsModulos,
} from '@/conteudo/materias';
import { proximoModulo } from '@/estado/modulos';

describe('catálogo de matérias', () => {
  it('os ids dos módulos são únicos', () => {
    const ids = todosOsModulos.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('cada módulo está na matéria dele', () => {
    materias.forEach((materia) => materia.modulos.forEach((m) => expect(m.materia).toBe(materia.id)));
  });

  it('acha a matéria e o módulo pelo id', () => {
    expect(materiaDoModulo('pt-crase').id).toBe('portugues');
    expect(moduloPorId('pt-crase').id).toBe('pt-crase');
  });

  it('id desconhecido cai no 1º módulo de Português', () => {
    expect(moduloPorId('nao-existe').id).toBe(materias[0].modulos[0].id);
    expect(materiaDoModulo('nao-existe').id).toBe('portugues');
  });

  it('trocar para a matéria atual não muda nada', () => {
    expect(moduloAoTrocarDeMateria('pt-crase', 'portugues', {})).toBe('pt-crase');
  });

  it('matéria sem módulos não muda o módulo atual', () => {
    // As quatro matérias do tipo já têm módulos; 'penal' faz o papel de uma matéria futura.
    expect(moduloAoTrocarDeMateria('pt-crase', 'penal' as IdMateria, {})).toBe('pt-crase');
  });

  it('o último módulo de cada matéria não aponta para outra matéria', () => {
    materias.forEach((m) => expect(proximoModulo(m.modulos, m.modulos[m.modulos.length - 1].id)).toBeNull());
  });

  it('trocar para Raciocínio Lógico abre o módulo em andamento dele', () => {
    expect(moduloAoTrocarDeMateria('pt-crase', 'raciocinioLogico', {})).toBe('rl-proposicoes');
  });

  it('as matérias com módulos, na ordem do catálogo', () => {
    expect(materias.map((m) => m.id)).toEqual(['portugues', 'raciocinioLogico', 'constitucional', 'administrativo']);
  });

  it('trocar para Constitucional sem progresso abre Direitos e garantias individuais', () => {
    expect(moduloAoTrocarDeMateria('pt-crase', 'constitucional', {})).toBe('dc-direitos-individuais');
  });

  it('Constitucional tem os dois módulos do mapa, na ordem', () => {
    expect(materias.find((m) => m.id === 'constitucional')!.modulos.map((m) => m.id)).toEqual([
      'dc-direitos-individuais',
      'dc-administracao-publica',
    ]);
  });

  it('trocar para Administrativo sem progresso abre Servidor público (Lei 8.112)', () => {
    expect(moduloAoTrocarDeMateria('pt-crase', 'administrativo', {})).toBe('da-lei-8112');
  });

  it('Administrativo tem os nove módulos do mapa, na ordem', () => {
    expect(materias.find((m) => m.id === 'administrativo')!.modulos.map((m) => m.id)).toEqual([
      'da-lei-8112',
      'da-improbidade',
      'da-licitacoes',
      'da-atos',
      'da-poderes',
      'da-processo',
      'da-organizacao',
      'da-responsabilidade',
      'da-controle',
    ]);
  });

  it('módulo atual desconhecido, trocando para Português, cai no 1º módulo', () => {
    expect(moduloAoTrocarDeMateria('nao-existe', 'portugues', {})).toBe('pt-virgula');
  });
});
