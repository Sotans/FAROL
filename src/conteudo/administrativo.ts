import { carregarRascunho } from './rascunho';
import moduloAtosRascunho from './rascunhos/da-atos.json';
import moduloImprobidadeRascunho from './rascunhos/da-improbidade.json';
import moduloLei8112Rascunho from './rascunhos/da-lei-8112.json';
import moduloLicitacoesRascunho from './rascunhos/da-licitacoes.json';
import moduloPoderesRascunho from './rascunhos/da-poderes.json';
import moduloProcessoRascunho from './rascunhos/da-processo.json';
import moduloOrganizacaoRascunho from './rascunhos/da-organizacao.json';
import moduloResponsabilidadeRascunho from './rascunhos/da-responsabilidade.json';
import moduloControleRascunho from './rascunhos/da-controle.json';
import type { Modulo } from './tipos';

/**
 * A trilha de Direito Administrativo, na ordem do mapa (docs/20-mapa-direito-administrativo.md).
 * Escrita pela IA e conferida contra o texto oficial das leis (referencias/lei-*.json); fica
 * "em revisão" (trilha.ts) até a conferência do fundador.
 */
export const moduloLei8112 = carregarRascunho(moduloLei8112Rascunho);

export const moduloImprobidade = carregarRascunho(moduloImprobidadeRascunho);

export const moduloLicitacoes = carregarRascunho(moduloLicitacoesRascunho);

export const moduloAtos = carregarRascunho(moduloAtosRascunho);

export const moduloPoderes = carregarRascunho(moduloPoderesRascunho);

export const moduloProcesso = carregarRascunho(moduloProcessoRascunho);
export const moduloOrganizacao = carregarRascunho(moduloOrganizacaoRascunho);
export const moduloResponsabilidade = carregarRascunho(moduloResponsabilidadeRascunho);
export const moduloControle = carregarRascunho(moduloControleRascunho);

export const trilhaDeAdministrativo: readonly Modulo[] = [
  moduloLei8112,
  moduloImprobidade,
  moduloLicitacoes,
  moduloAtos,
  moduloPoderes,
  moduloProcesso,
  moduloOrganizacao,
  moduloResponsabilidade,
  moduloControle,
];
