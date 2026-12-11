import type { QuestaoDeRegua } from '@/licao/tipos';
import { arredondar } from '@/licao/interativas';

/**
 * Contas dos gestos das questões (docs/superpowers/specs/2026-12-11-toque-e-gestos-design.md).
 * São worklets: rodam junto com o gesto, sem passar pela parte do app que desenha a tela.
 */

/** Uma zona de soltura medida na janela. */
export type Retangulo = { id: string; x: number; y: number; largura: number; altura: number };

/** A zona sob o ponto (a borda conta como dentro), ou null fora de todas. */
export function zonaNoPonto(medidas: Retangulo[], x: number, y: number): string | null {
  'worklet';
  for (const r of medidas) {
    if (x >= r.x && x <= r.x + r.largura && y >= r.y && y <= r.y + r.altura) return r.id;
  }
  return null;
}

/** O valor da régua sob o x do dedo, encaixado no passo. Antes do layout (largura 0), null. */
export function valorNoX(q: Pick<QuestaoDeRegua, 'min' | 'max' | 'passo'>, x: number, largura: number): number | null {
  'worklet';
  if (largura <= 0) return null;
  const limitado = Math.min(Math.max(x, 0), largura);
  return arredondar(q, q.min + (limitado / largura) * (q.max - q.min));
}

/** Onde um valor fica na régua, em pontos a partir da esquerda. */
export function xDoValor(q: Pick<QuestaoDeRegua, 'min' | 'max'>, valor: number, largura: number): number {
  'worklet';
  return ((valor - q.min) / (q.max - q.min)) * largura;
}

/** De onde o arraste parte: pegar a ficha durante a volta continua de onde ela está. */
export function origemDoArraste(voltando: boolean, atual: number): number {
  'worklet';
  return voltando ? atual : 0;
}
