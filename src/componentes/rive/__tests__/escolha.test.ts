import { usarReserva } from '../escolha';

describe('usarReserva', () => {
  test('com "reduzir movimento" ligado, usa a reserva', () => {
    expect(usarReserva({ reduzir: true, falhou: false })).toBe(true);
  });
  test('quando o arquivo falha, usa a reserva', () => {
    expect(usarReserva({ reduzir: false, falhou: true })).toBe(true);
  });
  test('sem motivo, toca a animação', () => {
    expect(usarReserva({ reduzir: false, falhou: false })).toBe(false);
  });
});
