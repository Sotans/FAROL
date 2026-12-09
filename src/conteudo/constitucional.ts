import { carregarRascunho } from './rascunho';
import moduloDireitosIndividuaisRascunho from './rascunhos/dc-direitos-individuais.json';
import type { Modulo } from './tipos';

/**
 * A trilha de Direito Constitucional, na ordem do mapa (docs/19-mapa-direito-constitucional.md).
 * Escrita pela IA e conferida contra o texto oficial (referencias/constituicao.json); fica
 * "em revisão" (trilha.ts) até a conferência do fundador.
 */
export const moduloDireitosIndividuais = carregarRascunho(moduloDireitosIndividuaisRascunho);

export const trilhaDeConstitucional: readonly Modulo[] = [moduloDireitosIndividuais];
