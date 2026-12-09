import moduloPorcentagemRascunho from './rascunhos/rl-porcentagem.json';
import moduloProposicoesRascunho from './rascunhos/rl-proposicoes.json';
import { carregarRascunho } from './rascunho';
import type { Modulo } from './tipos';

/**
 * A trilha de Raciocínio Lógico, na ordem do mapa (docs/18-mapa-raciocinio-logico.md).
 * Escrita pela IA: fica "em revisão" (trilha.ts) até a conferência do fundador.
 */
export const moduloProposicoes = carregarRascunho(moduloProposicoesRascunho);

export const moduloPorcentagem = carregarRascunho(moduloPorcentagemRascunho);

export const trilhaDeRaciocinioLogico: readonly Modulo[] = [moduloProposicoes, moduloPorcentagem];
