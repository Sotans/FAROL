import {
  DECISOES_CONHECIDAS,
  atualizadoAte,
  dispositivosDaPagina,
  lerDispositivo,
  situacaoPelasNotas,
  textoSemNotas,
} from '../camara';

const p = (conteudo: string) =>
  `<p align="justify" style="text-indent: 2cm">\n<font size="3" style="font-size: 12pt">${conteudo}</font></p>\n`;
const nota = (texto: string) => `</font><font color="#0000ff"><font size="3"><i>${texto}</i></font></font>`;

const PAGINA = [
  p('Art. 1º Esta Lei institui o Regime Jurídico.'),
  p('Parágrafo único. Texto do parágrafo único.'),
  p('Art. 9º Constitui ato de improbidade:'),
  p('I - receber, para si ou para outrem, dinheiro;'),
  p('a) alínea do inciso;'),
  p('Art. 17. A ação seguirá o procedimento comum.'),
  p('§ 6º A petição inicial observará o seguinte:'),
  p(`§ 6º-B A petição inicial será rejeitada. ${nota('(Parágrafo acrescido pela Lei nº 14.230, de 25/10/2021)')}`),
  p('Art. 17-B. O Ministério Público poderá celebrar acordo:'),
  p('§ 3º Para fins de apuração do valor do dano.'),
  p(
    `Art. 20. Ao entrar em exercício, o servidor ficará sujeito a estágio probatório por período de 24 (vinte e quatro) meses: ${nota('(Vide art. 6º da Emenda Constitucional nº 19, de 4/6/1998)')}`,
  ),
  p('Art. 132. A demissão será aplicada nos seguintes casos:'),
  p('IV - improbidade administrativa;'),
  p('Art. 142. A ação disciplinar prescreverá:'),
  p('§ 1º O prazo de prescrição começa a correr da data em que o fato se tornou conhecido.'),
  p(`§ 2º ${nota('(Revogado pela Lei nº 14.230, de 25/10/2021)')}`),
  p(`Art. 23. Ação nova. ${nota('(Artigo com redação dada pela Lei nº 15.269, de 24/11/2025)')}`),
].join('');

describe('dispositivosDaPagina', () => {
  const d = dispositivosDaPagina(PAGINA);

  it('acha caput, parágrafo único, inciso, alínea e parágrafo numerado', () => {
    expect(textoSemNotas(d['art1.caput'])).toBe('Esta Lei institui o Regime Jurídico.');
    expect(textoSemNotas(d['art1.pu'])).toBe('Texto do parágrafo único.');
    expect(textoSemNotas(d['art9.I'])).toBe('receber, para si ou para outrem, dinheiro;');
    expect(textoSemNotas(d['art9.I.a'])).toBe('alínea do inciso;');
    expect(textoSemNotas(d['art132.IV'])).toBe('improbidade administrativa;');
    expect(textoSemNotas(d['art142.p1'])).toBe(
      'O prazo de prescrição começa a correr da data em que o fato se tornou conhecido.',
    );
  });

  it('alínea logo abaixo de parágrafo vira chave do parágrafo', () => {
    const pagina = [
      p('Art. 5º Para os fins desta lei:'),
      p('§ 2º Considera-se, para os fins do parágrafo anterior:'),
      p('a) primeira hipótese;'),
      p('b) segunda hipótese.'),
    ].join('');
    const e = dispositivosDaPagina(pagina);
    expect(textoSemNotas(e['art5.p2.a'])).toBe('primeira hipótese;');
    expect(textoSemNotas(e['art5.p2.b'])).toBe('segunda hipótese.');
  });

  it('avisa quando acha alínea sem inciso nem parágrafo acima', () => {
    const aviso = jest.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      dispositivosDaPagina([p('Art. 9º São hipóteses:'), p('a) primeira hipótese;')].join(''));
      expect(aviso).toHaveBeenCalledWith(expect.stringContaining('art9'));
    } finally {
      aviso.mockRestore();
    }
  });

  it('não avisa quando a alínea tem inciso acima', () => {
    const aviso = jest.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      dispositivosDaPagina([p('Art. 9º São hipóteses:'), p('I - casos:'), p('a) primeira hipótese;')].join(''));
      expect(aviso).not.toHaveBeenCalled();
    } finally {
      aviso.mockRestore();
    }
  });

  it('artigo e parágrafo com letra viram chaves próprias', () => {
    expect(textoSemNotas(d['art17B.caput'])).toBe('O Ministério Público poderá celebrar acordo:');
    expect(textoSemNotas(d['art17B.p3'])).toBe('Para fins de apuração do valor do dano.');
    expect(textoSemNotas(d['art17.p6B'])).toBe('A petição inicial será rejeitada.');
    expect(textoSemNotas(d['art17.p6'])).toBe('A petição inicial observará o seguinte:');
    expect(textoSemNotas(d['art17.caput'])).toBe('A ação seguirá o procedimento comum.');
    expect(d['art17.p3']).toBeUndefined();
  });

  it('dispositivo só com a nota de revogação fica revogado', () => {
    expect(situacaoPelasNotas(d['art142.p2'])).toBe('revogado');
    expect(textoSemNotas(d['art142.p2'])).toBe('');
  });
});

describe('situacaoPelasNotas', () => {
  it('revogado', () => {
    expect(situacaoPelasNotas('§ 1º (Revogado pela Lei nº 14.230, de 25/10/2021)')).toBe('revogado');
  });
  it('referência a ADI é decisão judicial', () => {
    expect(situacaoPelasNotas('texto (Vide ADIs nºs 7.042 e 7.043/2021 )')).toBe('decisaoJudicial');
  });
  it('dispositivo declarado inconstitucional é decisão judicial', () => {
    expect(
      situacaoPelasNotas(
        'Não poderá retornar. (Parágrafo declarado inconstitucional, em controle concentrado, pelo STF)',
      ),
    ).toBe('decisaoJudicial');
    expect(textoSemNotas('Não poderá retornar. (Parágrafo declarado inconstitucional pelo STF)')).toBe(
      'Não poderá retornar.',
    );
  });
  it('acréscimo por lei é vigente', () => {
    expect(situacaoPelasNotas('texto (Parágrafo acrescido pela Lei nº 14.230, de 25/10/2021)')).toBe('vigente');
  });
  it('"Vide" de emenda constitucional não é decisão judicial', () => {
    expect(situacaoPelasNotas('meses: (Vide art. 6º da Emenda Constitucional nº 19, de 4/6/1998)')).toBe('vigente');
  });
});

describe('textoSemNotas', () => {
  it('tira a nota de parágrafo transformado (Decreto-Lei 200)', () => {
    expect(
      textoSemNotas(
        'vinculam-se ao Ministério. (Primitivo § 1º transformado em parágrafo único pela Lei nº 7.596, de 10/4/1987)',
      ),
    ).toBe('vinculam-se ao Ministério.');
  });
  it('tira notas de redação, acréscimo e "Vide", e o espaço antes da pontuação', () => {
    expect(
      textoSemNotas(
        'O sistema tutelará a probidade . (“Caput” do artigo com redação dada pela Lei nº 14.230, de 25/10/2021) (Vide ADIs nºs 7.042 e 7.043/2021 )',
      ),
    ).toBe('O sistema tutelará a probidade.');
    expect(textoSemNotas('o dano; (Inciso acrescido pela Lei nº 14.230, de 25/10/2021)')).toBe('o dano;');
  });
});

describe('lerDispositivo', () => {
  it('a lista de decisões conhecidas vale mesmo sem nota na página', () => {
    expect(DECISOES_CONHECIDAS['8429']['art12.p1']).toMatch(/ADI 7236/);
    expect(lerDispositivo('8429', 'art12.p1', 'texto sem nota').situacao).toBe('decisaoJudicial');
  });
  it('Lei 14.133: "Vide Decreto" que atualiza valores mantém o dispositivo vigente, sem a nota', () => {
    const bruto =
      'para contratação que envolva valores inferiores a R$ 50.000,00 (cinquenta mil reais), no caso de outros serviços e compras; (Vide Decreto nº 12.343, de 30/12/2024)';
    expect(lerDispositivo('14133', 'art75.II', bruto)).toEqual({
      texto:
        'para contratação que envolva valores inferiores a R$ 50.000,00 (cinquenta mil reais), no caso de outros serviços e compras;',
      situacao: 'vigente',
    });
  });
  it('Lei 9.784: dispositivo sem nota fica vigente', () => {
    expect(lerDispositivo('9784', 'art54.caput', 'O direito da Administração de anular decai em cinco anos.')).toEqual({
      texto: 'O direito da Administração de anular decai em cinco anos.',
      situacao: 'vigente',
    });
  });
  it('CTN (Lei 5.172): dispositivo sem nota fica vigente', () => {
    const bruto = 'Considera-se poder de polícia atividade da administração pública.';
    expect(lerDispositivo('5172', 'art78.caput', bruto)).toEqual({ texto: bruto, situacao: 'vigente' });
  });
  it('Decreto-Lei 200: art. 5º, II, superado pela CF, fica fora da base', () => {
    expect(lerDispositivo('dl200', 'art5.II', 'Empresa Pública - a entidade criada por lei.').situacao).toBe(
      'decisaoJudicial',
    );
  });
  it('Decreto-Lei 200: art. 5º, I, segue vigente', () => {
    expect(lerDispositivo('dl200', 'art5.I', 'Autarquia - o serviço autônomo, criado por lei.').situacao).toBe(
      'vigente',
    );
  });
  it('sem decisão e sem nota, vigente e sem notas no texto', () => {
    expect(lerDispositivo('8112', 'art132.IV', 'improbidade administrativa;')).toEqual({
      texto: 'improbidade administrativa;',
      situacao: 'vigente',
    });
  });
});

describe('atualizadoAte', () => {
  it('a lei de data mais recente citada nas notas', () => {
    expect(atualizadoAte(PAGINA)).toBe('Lei nº 15.269, de 24/11/2025');
  });
  it('lei complementar com dia e mês de um algarismo (CTN)', () => {
    const html =
      '<p>Art. 1º Texto. (Redação dada pela Lei nº 5.368, de 1º/12/1967)</p>' +
      '<p>Art. 2º Texto. (Parágrafo acrescido pela Lei Complementar nº 236, de 4/9/2026)</p>' +
      '<p>Art. 3º Texto. (Redação dada pela Lei Complementar nº 118, de 9/2/2005)</p>';
    expect(atualizadoAte(html)).toBe('Lei Complementar nº 236, de 4/9/2026');
  });
});
