import { alvoDoDegrau, escurecer } from '../degrau';

// movimento.ts só precisa das curvas do Reanimated, que não carrega no Jest sem o app.
jest.mock('react-native-reanimated', () => ({ Easing: { bezier: () => () => 0 } }));

describe('escurecer', () => {
  it('multiplica cada canal pelo que sobra da fração', () => {
    expect(escurecer('#FFC857', 0.35)).toBe('#A68239');
  });
  it('preto continua preto', () => {
    expect(escurecer('#000000', 0.35)).toBe('#000000');
  });
  it('fração zero só normaliza para maiúsculas', () => {
    expect(escurecer('#ffffff', 0)).toBe('#FFFFFF');
  });
});

describe('alvoDoDegrau', () => {
  it('afunda 4 px em 60 ms', () => {
    expect(alvoDoDegrau(true, false)).toEqual({ y: 4, ms: 60 });
  });
  it('volta em 120 ms', () => {
    expect(alvoDoDegrau(false, false)).toEqual({ y: 0, ms: 120 });
  });
  it('com reduzir movimento, troca na hora', () => {
    expect(alvoDoDegrau(true, true)).toEqual({ y: 4, ms: 0 });
    expect(alvoDoDegrau(false, true)).toEqual({ y: 0, ms: 0 });
  });
});
