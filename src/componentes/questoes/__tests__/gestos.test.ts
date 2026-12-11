import { origemDoArraste, valorNoX, xDoValor, zonaNoPonto } from '../gestos';

const q = { min: 0, max: 100, passo: 5 };
const zonas = [
  { id: 'a', x: 0, y: 0, largura: 100, altura: 50 },
  { id: 'b', x: 0, y: 60, largura: 100, altura: 50 },
];

describe('zonaNoPonto', () => {
  it('acha a zona sob o ponto', () => expect(zonaNoPonto(zonas, 10, 70)).toBe('b'));
  it('a borda da zona conta como dentro', () => expect(zonaNoPonto(zonas, 100, 50)).toBe('a'));
  it('fora de toda zona dá null', () => expect(zonaNoPonto(zonas, 10, 55)).toBeNull());
});

describe('régua', () => {
  it('x vira valor encaixado no passo', () => expect(valorNoX(q, 61, 200)).toBe(30));
  it('x fora da régua fica no limite', () => {
    expect(valorNoX(q, -40, 200)).toBe(0);
    expect(valorNoX(q, 260, 200)).toBe(100);
  });
  it('antes do layout (largura 0) não há valor', () => expect(valorNoX(q, 10, 0)).toBeNull());
  it('valor vira x na régua', () => expect(xDoValor(q, 25, 200)).toBe(50));
});

describe('origemDoArraste', () => {
  it('pegar durante a volta começa de onde a ficha está', () => {
    expect(origemDoArraste(true, 37)).toBe(37);
    expect(origemDoArraste(false, 37)).toBe(0);
  });
});
