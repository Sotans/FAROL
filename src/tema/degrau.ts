import { degrau, toque } from './movimento';

/** A cor escurecida: cada canal multiplicado pelo que sobra da fração (0,35 → 65%). */
export function escurecer(hex: string, fracao: number): string {
  const canal = (i: number) =>
    Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - fracao))
      .toString(16)
      .padStart(2, '0');
  return `#${canal(1)}${canal(3)}${canal(5)}`.toUpperCase();
}

/** Para onde a face vai e em quanto tempo. Com "reduzir movimento", troca na hora. */
export function alvoDoDegrau(afundar: boolean, reduzir: boolean): { y: number; ms: number } {
  'worklet';
  const y = afundar ? degrau.altura : 0;
  if (reduzir) return { y, ms: 0 };
  return { y, ms: afundar ? degrau.descerMs : toque.ms };
}
