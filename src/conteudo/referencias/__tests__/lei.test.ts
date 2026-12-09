import { chaveParaUrn, limparTexto, versaoVigente } from '../lei';

describe('chaveParaUrn', () => {
  it.each([
    ['art5.XI', 'art5_cpt_inc11'],
    ['art5.caput', 'art5_cpt'],
    ['art37.p6', 'art37_par6'],
    ['art4.pu', 'art4_par1u'],
    ['art37.XVI.a', 'art37_cpt_inc16_ali1'],
    ['art41.p1.II', 'art41_par1_inc2'],
  ])('%s → %s', (chave, urn) => {
    expect(chaveParaUrn(chave)).toBe(urn);
  });

  it('recusa chave fora do formato', () => {
    expect(() => chaveParaUrn('artigo 5')).toThrow();
  });
});

describe('versaoVigente', () => {
  const original = { legislationDate: '1988-10-05', legislationType: 'Original_Version', text: 'texto de 1988' };

  it('pega a versão mais recente', () => {
    const nova = { legislationDate: '1998-06-04', legislationType: 'Text_Change_Version', text: 'texto de 1998' };
    expect(versaoVigente([nova, original])).toEqual({
      texto: 'texto de 1998',
      situacao: 'vigente',
      data: '1998-06-04',
    });
  });

  it('aceita uma versão só, fora de lista', () => {
    expect(versaoVigente(original).situacao).toBe('vigente');
  });

  it('marca o revogado', () => {
    const revogacao = { legislationDate: '2019-11-12', legislationType: 'Repeal_Version' };
    expect(versaoVigente([original, revogacao]).situacao).toBe('revogado');
  });

  it('marca o texto mudado por decisão judicial', () => {
    const decisao = {
      legislationDate: '2024-11-06',
      legislationType: 'Court_Decision_Version',
      text: 'texto pela decisão',
    };
    expect(versaoVigente([original, decisao]).situacao).toBe('decisaoJudicial');
  });
});

describe('versaoVigente com tipos combinados', () => {
  it('marca decisão judicial quando o tipo vem junto com outro (art. 39, ADI 2135)', () => {
    const versoes = [
      { legislationDate: '1998-06-04', legislationType: 'Text_Change_Version', text: 'conselho de política' },
      {
        legislationDate: '2024-11-06',
        legislationType: 'Text_Change_Version, Court_Decision_Version, Court_Decision_Version',
        text: 'conselho de política, pela decisão',
      },
    ];
    expect(versaoVigente(versoes).situacao).toBe('decisaoJudicial');
  });

  it('marca revogado quando o tipo vem junto com outro', () => {
    const versoes = [{ legislationDate: '2019-11-12', legislationType: 'Repeal_Version, Court_Decision_Version' }];
    expect(versaoVigente(versoes).situacao).toBe('revogado');
  });
});

describe('limparTexto', () => {
  it('tira as notas de redação e o rodapé da página', () => {
    expect(
      limparTexto(
        'a casa é asilo inviolável (Redação dada por Emenda Constitucional nº 19 de 04/06/1998)Proposições em tramitação',
      ),
    ).toBe('a casa é asilo inviolável');
  });

  it('tira a marcação HTML e o espaço antes da pontuação', () => {
    expect(
      limparTexto(
        'nos termos desta <span xmlns="http://www.lexml.gov.br/1.0" xlink:href="urn:lex:br:federal:constituicao:1988-10-05;1988">Constituição</span> ;',
      ),
    ).toBe('nos termos desta Constituição;');
  });

  it('tira "Incluído" e "Vide" e junta espaços', () => {
    expect(
      limparTexto('é livre  a expressão (Incluído pela Emenda Constitucional nº 45, de 2004) (Vide ADIN 3392)'),
    ).toBe('é livre a expressão');
  });
});
