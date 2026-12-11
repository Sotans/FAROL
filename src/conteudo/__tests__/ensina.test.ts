import { ensina, oQueEnsina, todoTexto } from '../testes/ensina';

const JUIZ_REVOGA = /(judiciário|juiz)[^.]*revog/i;
const base = { nivel: 2, explicacao: 'Explicação.', dica: 'Dica.' };

describe('oQueEnsina', () => {
  it('pega a alternativa certa e deixa de fora as erradas', () => {
    const q = {
      ...base,
      tipo: 'multipla',
      enunciado: 'Quem revoga?',
      opcoes: ['A Administração', 'O juiz revoga o ato'],
      correta: 0,
    };
    expect(oQueEnsina(q)).toContain('A Administração');
    expect(oQueEnsina(q)).not.toContain('O juiz revoga o ato');
  });

  it('deixa de fora a afirmação marcada como errada', () => {
    const q = { ...base, tipo: 'certoErrado', afirmacao: 'O juiz revoga o ato.', certo: false };
    expect(oQueEnsina(q)).not.toContain('O juiz revoga o ato.');
  });

  it('mostra a frase corrigida, e não o trecho errado', () => {
    const q = {
      ...base,
      tipo: 'certoErradoCorrige',
      enunciado: 'Corrija.',
      trechos: ['O Tribunal', 'julga as contas.'],
      errado: 1,
      correcoes: ['anula as contas.', 'aprecia as contas.'],
      correcao: 1,
    };
    expect(oQueEnsina(q)).toContain('O Tribunal aprecia as contas.');
    expect(oQueEnsina(q).join(' ')).not.toMatch(/julga/);
  });

  it('preenche a lacuna com a palavra certa', () => {
    const q = {
      ...base,
      tipo: 'lacunaLei',
      enunciado: 'Complete.',
      texto: 'a lei não ___ da apreciação',
      opcoes: ['excluirá', 'incluirá'],
      correta: 0,
    };
    expect(oQueEnsina(q)).toContain('a lei não excluirá da apreciação');
  });

  it('lê cada item de classificar com a sua coluna', () => {
    const q = {
      ...base,
      tipo: 'classificar',
      enunciado: 'Arraste.',
      colunas: ['Cabe', 'Não cabe'],
      itens: [{ texto: 'Juiz revoga', coluna: 1 }],
    };
    expect(oQueEnsina(q)).toContain('Não cabe: Juiz revoga');
  });
});

describe('ensina', () => {
  it('acusa a frase que ensina o erro como certo', () => {
    const q = { ...base, tipo: 'certoErrado', afirmacao: 'O Judiciário pode revogar ato do Executivo.', certo: true };
    expect(ensina(q, JUIZ_REVOGA)).toBe(true);
  });

  it('não acusa a frase negada', () => {
    const q = { ...base, tipo: 'certoErrado', afirmacao: 'O Judiciário não revoga ato do Executivo.', certo: true };
    expect(ensina(q, JUIZ_REVOGA)).toBe(false);
  });

  it('não acusa item posto numa coluna negativa de classificar', () => {
    const q = {
      ...base,
      tipo: 'classificar',
      enunciado: 'Arraste.',
      colunas: ['Cabe', 'Não cabe'],
      itens: [{ texto: 'Juiz revoga', coluna: 1 }],
    };
    expect(ensina(q, JUIZ_REVOGA)).toBe(false);
  });

  it('não acusa a alternativa errada', () => {
    const q = {
      ...base,
      tipo: 'multipla',
      enunciado: 'Quem revoga?',
      opcoes: ['A Administração', 'O juiz revoga o ato'],
      correta: 0,
    };
    expect(ensina(q, JUIZ_REVOGA)).toBe(false);
  });
});

describe('todoTexto', () => {
  it('lê os itens de classificar e os pares de ligar', () => {
    const q = {
      ...base,
      tipo: 'classificar',
      enunciado: 'Arraste.',
      colunas: ['Prévio', 'Posterior'],
      itens: [{ texto: 'Estável após 24 meses', coluna: 0 }],
      pares: [['Servidor', 'dois anos']],
    };
    expect(todoTexto(q)).toEqual(
      expect.arrayContaining(['Arraste.', 'Prévio', 'Estável após 24 meses', 'Servidor', 'dois anos']),
    );
  });
});
