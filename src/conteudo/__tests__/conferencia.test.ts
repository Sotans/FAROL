import { conferirQuestao, normalizar } from '../conferencia';
import type { Referencia } from '../referencias/lei';

const ref: Referencia = {
  fonte: 'teste',
  extraidoEm: '2026-12-09',
  ultimaEmenda: 142,
  dispositivos: {
    'art5.XI': {
      texto:
        'a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial;',
      situacao: 'vigente',
    },
    'art5.p1': {
      texto: 'As normas definidoras dos direitos e garantias fundamentais têm aplicação imediata.',
      situacao: 'vigente',
    },
    'art5.LXXIX': { texto: 'texto que saiu da Constituição', situacao: 'revogado' },
    'art39.caput': { texto: 'texto que depende do STF', situacao: 'decisaoJudicial' },
  },
};

const lacuna = (opcoes: string[], correta = 0, base = ['art5.XI']) => ({
  tipo: 'lacunaLei',
  texto: 'ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de ___ ou desastre',
  opcoes,
  correta,
  base,
});

describe('normalizar', () => {
  it('ignora maiúsculas, aspas curvas, espaço no parágrafo e pontuação final', () => {
    expect(normalizar('“A Casa”  é asilo §1º;')).toBe('"a casa" é asilo § 1º');
  });
});

describe('conferirQuestao: base', () => {
  it('sem base é problema', () => {
    expect(conferirQuestao({ tipo: 'certoErrado' }, ref, 'q1')).toEqual([expect.stringMatching(/^q1: .*base/)]);
  });

  it('chave que não existe na referência é problema', () => {
    expect(conferirQuestao({ tipo: 'certoErrado', base: ['art99.caput'] }, ref, 'q1')).toEqual([
      expect.stringContaining('art99.caput'),
    ]);
  });

  it('dispositivo revogado é problema', () => {
    expect(conferirQuestao({ tipo: 'certoErrado', base: ['art5.LXXIX'] }, ref, 'q1')).toEqual([
      expect.stringContaining('revogado'),
    ]);
  });

  it('dispositivo mudado por decisão judicial pede decisão do fundador', () => {
    expect(conferirQuestao({ tipo: 'certoErrado', base: ['art39.caput'] }, ref, 'q1')).toEqual([
      expect.stringContaining('decisão do fundador'),
    ]);
  });

  it('base válida e nada para conferir: sem problemas', () => {
    expect(
      conferirQuestao({ tipo: 'certoErrado', afirmacao: 'A casa é inviolável.', base: ['art5.XI'] }, ref, 'q1'),
    ).toEqual([]);
  });
});

describe('conferirQuestao: lacuna de lei', () => {
  it('a opção certa reproduz a lei', () => {
    expect(conferirQuestao(lacuna(['flagrante delito', 'crime permanente', 'ordem policial']), ref, 'q')).toEqual([]);
  });

  it('palavra trocada na opção certa é problema', () => {
    expect(conferirQuestao(lacuna(['flagrante crime', 'ordem policial']), ref, 'q')).toEqual([
      expect.stringContaining('não reproduz'),
    ]);
  });

  it('opção errada que também reproduz a lei é problema', () => {
    expect(
      conferirQuestao({ ...lacuna(['flagrante delito', 'flagrante']), texto: 'salvo em caso de ___' }, ref, 'q'),
    ).toEqual([expect.stringContaining('também reproduz')]);
  });
});

describe('conferirQuestao: citações entre aspas', () => {
  const base = { tipo: 'casoConcreto', base: ['art5.XI', 'art5.p1'] };

  it('citação que está na lei passa, com §, maiúscula e aspas curvas', () => {
    const q = {
      ...base,
      explicacao: 'O § 1º diz: “as normas definidoras dos direitos e garantias fundamentais têm aplicação imediata”.',
    };
    expect(conferirQuestao(q, ref, 'q')).toEqual([]);
  });

  it('citação que não está na lei é problema', () => {
    const q = { ...base, contexto: 'A lei diz "a casa é asilo absoluto do indivíduo".' };
    expect(conferirQuestao(q, ref, 'q')).toEqual([expect.stringContaining('a casa é asilo absoluto do indivíduo')]);
  });

  it('fala com travessão e aspas curtas não são conferidas', () => {
    const q = { ...base, contexto: 'O policial diz — Vou entrar agora mesmo na casa. O termo "flagrante" importa.' };
    expect(conferirQuestao(q, ref, 'q')).toEqual([]);
  });
});

describe('conferirQuestao: certo ou errado com correção', () => {
  const trechos = ['a casa é asilo inviolável do indivíduo,', 'salvo por determinação judicial', 'durante a noite'];

  it('com literal, a correção reproduz a lei', () => {
    const q = {
      tipo: 'certoErradoCorrige',
      literal: true,
      base: ['art5.XI'],
      trechos: ['durante o dia,', 'por determinação policial'],
      errado: 1,
      correcoes: ['por determinação judicial', 'por ordem do delegado'],
      correcao: 0,
    };
    expect(conferirQuestao(q, ref, 'q')).toEqual([]);
  });

  it('com literal, correção que não reproduz a lei é problema', () => {
    const q = {
      tipo: 'certoErradoCorrige',
      literal: true,
      base: ['art5.XI'],
      trechos,
      errado: 2,
      correcoes: ['durante o dia'],
      correcao: 0,
    };
    expect(conferirQuestao(q, ref, 'q')).toEqual([expect.stringContaining('correção')]);
  });

  it('com literal, correção errada que também reproduz a lei é problema', () => {
    const q = {
      tipo: 'certoErradoCorrige',
      literal: true,
      base: ['art5.XI'],
      trechos: ['ninguém nela podendo penetrar sem consentimento do morador,', 'salvo em caso de incêndio'],
      errado: 1,
      correcoes: ['salvo em caso de flagrante delito', 'salvo em caso de flagrante delito ou desastre'],
      correcao: 0,
    };
    expect(conferirQuestao(q, ref, 'q')).toEqual([expect.stringContaining('também reproduz a lei')]);
  });

  it('sem literal, não confere a frase montada', () => {
    const q = {
      tipo: 'certoErradoCorrige',
      base: ['art5.XI'],
      trechos,
      errado: 2,
      correcoes: ['durante o dia'],
      correcao: 0,
    };
    expect(conferirQuestao(q, ref, 'q')).toEqual([]);
  });
});

describe('conferirQuestao: base com várias leis', () => {
  const lei8429 = {
    dispositivos: {
      'art9.caput': {
        texto: 'Constitui ato de improbidade administrativa importando em enriquecimento ilícito auferir vantagem.',
        situacao: 'vigente' as const,
      },
    },
  };
  const refs = { cf: ref, '8429': lei8429 };

  it('chave com prefixo acha o dispositivo da lei', () => {
    const q = { tipo: 'certoErrado', base: ['8429:art9.caput'] };
    expect(conferirQuestao(q, refs, 'q')).toEqual([]);
  });

  it('chave sem prefixo é da Constituição', () => {
    const q = { tipo: 'certoErrado', base: ['art5.XI'] };
    expect(conferirQuestao(q, refs, 'q')).toEqual([]);
  });

  it('prefixo de lei desconhecida é problema', () => {
    const q = { tipo: 'certoErrado', base: ['9999:art1.caput'] };
    expect(conferirQuestao(q, refs, 'q')).toEqual([expect.stringContaining('lei desconhecida')]);
  });

  it('citação de uma das leis passa com a base misturando cf: e 8429:', () => {
    const q = {
      tipo: 'certoErrado',
      base: ['cf:art5.p1', '8429:art9.caput'],
      explicacao: 'A lei diz "importando em enriquecimento ilícito auferir vantagem".',
    };
    expect(conferirQuestao(q, refs, 'q')).toEqual([]);
  });

  it('citação que não está em nenhuma das leis da base é problema', () => {
    const q = {
      tipo: 'certoErrado',
      base: ['cf:art5.p1', '8429:art9.caput'],
      explicacao: 'A lei diz "importando em lesão ao erário sempre".',
    };
    expect(conferirQuestao(q, refs, 'q')).toEqual([expect.stringContaining('não está na lei')]);
  });
});

describe('conferirQuestao: questões de doutrina', () => {
  const lei9784 = {
    dispositivos: {
      'art53.caput': {
        texto: 'A Administração deve anular seus próprios atos, quando eivados de vício de legalidade.',
        situacao: 'vigente' as const,
      },
    },
  };
  const refs = { cf: ref, '9784': lei9784 };

  it('chave doutrina:<tema> é aceita sem texto de lei', () => {
    const q = {
      tipo: 'certoErrado',
      base: ['doutrina:atributos'],
      afirmacao: 'O ato goza de presunção de legitimidade.',
    };
    expect(conferirQuestao(q, refs, 'q')).toEqual([]);
  });

  it('questão só de doutrina não pode citar trecho entre aspas', () => {
    const q = {
      tipo: 'certoErrado',
      base: ['doutrina:atributos'],
      explicacao: 'A doutrina diz "o ato se presume legítimo até prova em contrário".',
    };
    expect(conferirQuestao(q, refs, 'q')).toEqual([expect.stringContaining('não está na lei')]);
  });

  it('doutrina misturada com lei: a citação precisa estar na lei citada', () => {
    const q = {
      tipo: 'certoErrado',
      base: ['doutrina:extincao', '9784:art53.caput'],
      explicacao: 'O art. 53 manda "anular seus próprios atos, quando eivados".',
    };
    expect(conferirQuestao(q, refs, 'q')).toEqual([]);
  });

  it('doutrina: sem tema é problema', () => {
    const q = { tipo: 'certoErrado', base: ['doutrina:'] };
    expect(conferirQuestao(q, refs, 'q')).toEqual([expect.stringContaining('doutrina sem tema')]);
  });
});

describe('conferirQuestao: questões de jurisprudência', () => {
  const refs = { cf: ref };

  it('chave jurisprudencia:<tema> é aceita sem texto de lei', () => {
    const q = {
      tipo: 'certoErrado',
      base: ['jurisprudencia:tema-532'],
      afirmacao: 'O poder de polícia pode ser delegado a empresa estatal em certas condições.',
    };
    expect(conferirQuestao(q, refs, 'q')).toEqual([]);
  });

  it('jurisprudencia: sem tema é problema', () => {
    const q = { tipo: 'certoErrado', base: ['jurisprudencia:'] };
    expect(conferirQuestao(q, refs, 'q')).toEqual([expect.stringContaining('jurisprudencia sem tema')]);
  });

  it('lacuna com base só de jurisprudência não reproduz lei nenhuma', () => {
    const q = {
      tipo: 'lacunaLei',
      base: ['jurisprudencia:tema-532'],
      texto: 'A delegação é ___.',
      opcoes: ['possível', 'vedada'],
      correta: 0,
    };
    expect(conferirQuestao(q, refs, 'q')).toEqual([expect.stringContaining('não reproduz a lei')]);
  });

  it('questão só de jurisprudência não pode citar trecho entre aspas', () => {
    const q = {
      tipo: 'certoErrado',
      base: ['jurisprudencia:tema-532'],
      explicacao: 'O STF disse "é constitucional a delegação do poder de polícia".',
    };
    expect(conferirQuestao(q, refs, 'q')).toEqual([expect.stringContaining('não está na lei')]);
  });
});
