/**
 * Regrava src/conteudo/referencias/constituicao.json com o texto atual da Constituição, lido da API
 * pública do Senado. Mantém as chaves que já estão no arquivo e acrescenta as passadas na linha de comando.
 *
 *   node scripts/extrair-constituicao.mts art5.XI art37.caput
 *
 * Rodar de novo depois de uma emenda: o diff do arquivo e o teste de conferência mostram o que mudou.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

import { chaveParaUrn, versaoVigente, type Referencia, type Versao } from '../src/conteudo/referencias/lei.ts';

const ARQUIVO = new URL('../src/conteudo/referencias/constituicao.json', import.meta.url);
const URN = 'urn:lex:br:federal:constituicao:1988-10-05;1988';
const FONTE = `https://normas.leg.br/?urn=${URN}`;
const API = `https://normas.leg.br/api/public/normas?urn=${URN}&&tipo_documento=maior-detalhe`;

type No = { legislationIdentifier?: string; workExample?: Versao | Versao[]; hasPart?: No | No[] };

function indexar(no: No, indice: Map<string, No>): void {
  const id = no.legislationIdentifier;
  if (id?.includes('!') && no.workExample) indice.set(id.slice(id.indexOf('!') + 1), no);
  const filhos = no.hasPart === undefined ? [] : Array.isArray(no.hasPart) ? no.hasPart : [no.hasPart];
  for (const f of filhos) indexar(f, indice);
}

async function main(): Promise<void> {
  const atual: Referencia | null = existsSync(ARQUIVO) ? JSON.parse(readFileSync(ARQUIVO, 'utf8')) : null;
  const chaves = [...new Set([...Object.keys(atual?.dispositivos ?? {}), ...process.argv.slice(2)])];
  if (!chaves.length) throw new Error('Diga ao menos uma chave, como art5.XI');

  const resposta = await fetch(API);
  if (!resposta.ok) throw new Error(`API do Senado respondeu ${resposta.status}`);
  const bruto = await resposta.text();
  const indice = new Map<string, No>();
  indexar(JSON.parse(bruto) as No, indice);

  const emendas = [...bruto.matchAll(/Emenda Constitucional n[º°] ?(\d+)/g)].map((m) => Number(m[1]));
  const dispositivos: Referencia['dispositivos'] = {};
  const faltando: string[] = [];
  for (const chave of chaves.sort(compararChaves)) {
    const no = indice.get(chaveParaUrn(chave));
    if (!no?.workExample) {
      faltando.push(chave);
      continue;
    }
    const { texto, situacao } = versaoVigente(no.workExample);
    dispositivos[chave] = { texto, situacao };
    if (situacao !== 'vigente') console.warn(`atenção: ${chave} está ${situacao}`);
  }
  if (faltando.length) throw new Error(`Não achei na API: ${faltando.join(', ')}`);

  const referencia: Referencia = {
    fonte: FONTE,
    extraidoEm: new Date().toISOString().slice(0, 10),
    ultimaEmenda: emendas.length ? Math.max(...emendas) : (atual?.ultimaEmenda ?? 0),
    dispositivos,
  };
  writeFileSync(ARQUIVO, `${JSON.stringify(referencia, null, 2)}\n`);
  console.log(`${Object.keys(dispositivos).length} dispositivos, até a Emenda ${referencia.ultimaEmenda}`);
}

/** Ordena por artigo, depois pela ordem natural do resto da chave. */
function compararChaves(a: string, b: string): number {
  const na = Number(a.match(/^art(\d+)/)?.[1]);
  const nb = Number(b.match(/^art(\d+)/)?.[1]);
  return na - nb || chaveParaUrn(a).localeCompare(chaveParaUrn(b), 'en', { numeric: true });
}

main().catch((e: unknown) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
