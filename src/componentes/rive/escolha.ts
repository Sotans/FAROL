/**
 * Quando a animação Rive dá lugar à reserva: com "reduzir movimento" ligado (a pessoa pediu menos
 * movimento) ou quando o arquivo não carrega. Nunca tela vazia.
 */
export function usarReserva({ reduzir, falhou }: { reduzir: boolean; falhou: boolean }): boolean {
  return reduzir || falhou;
}
