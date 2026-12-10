import moduloVirgulaRascunho from './rascunhos/pt-virgula.json';
import { moduloCrase } from './portugues/crase';
import { carregarRascunho } from './rascunho';
import type { Modulo } from './tipos';

/**
 * A trilha de Português: os módulos na ordem de estudo, pela incidência nas provas
 * (docs/15-mapa-de-temas.md). Vírgula (7,6% no Cebraspe) vem antes de Crase (2,3%).
 */

export const moduloVirgula = carregarRascunho(moduloVirgulaRascunho);

export const trilhaDePortugues: readonly Modulo[] = [moduloVirgula, moduloCrase];

/** Módulos cujo conteúdo ainda não passou pela conferência do fundador (docs/14, seção 5). */
export const modulosEmRevisao: ReadonlySet<string> = new Set([
  'pt-virgula',
  'rl-proposicoes',
  'rl-porcentagem',
  'dc-direitos-individuais',
  'dc-administracao-publica',
  'da-lei-8112',
  'da-improbidade',
  'da-licitacoes',
  'da-atos',
  'da-poderes',
  'da-processo',
  'da-organizacao',
  'da-responsabilidade',
  'da-controle',
]);
