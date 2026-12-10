/**
 * Regrava src/conteudo/referencias/lei-<n>.json com o texto atualizado de uma lei, lido da página
 * "norma atualizada" da Câmara. Mantém as chaves que já estão no arquivo e acrescenta as passadas.
 *
 *   node scripts/extrair-lei.mts 8112 art13.p1 art132.IV
 *
 * A API do Senado só tem a ficha da 8.112 e da 8.429; por isso a fonte é a Câmara (doc 20).
 * A 14.133, a 9.784 e o CTN (5.172) vêm da mesma fonte, para usar um leitor só.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import {
  atualizadoAte,
  dispositivosDaPagina,
  lerDispositivo,
  type LeiDaCamara,
} from '../src/conteudo/referencias/camara.ts';
import type { ReferenciaDeLei } from '../src/conteudo/referencias/lei.ts';

const PAGINAS: Record<LeiDaCamara, string> = {
  '8112': 'https://www2.camara.leg.br/legin/fed/lei/1990/lei-8112-11-dezembro-1990-322161-normaatualizada-pl.html',
  '8429': 'https://www2.camara.leg.br/legin/fed/lei/1992/lei-8429-2-junho-1992-357452-normaatualizada-pl.html',
  '14133': 'https://www2.camara.leg.br/legin/fed/lei/2021/lei-14133-1-abril-2021-791222-normaatualizada-pl.html',
  '9784': 'https://www2.camara.leg.br/legin/fed/lei/1999/lei-9784-29-janeiro-1999-322239-normaatualizada-pl.html',
  '5172': 'https://www2.camara.leg.br/legin/fed/lei/1960-1969/lei-5172-25-outubro-1966-358971-normaatualizada-pl.html',
  dl200:
    'https://www2.camara.leg.br/legin/fed/declei/1960-1969/decreto-lei-200-25-fevereiro-1967-376033-normaatualizada-pe.html',
};

/** Ordena por artigo (com a letra: 17, 17-A, 17-B, 18) e depois pelo resto da chave. */
function compararChaves(a: string, b: string): number {
  const [, na, la = '', ra = ''] = a.match(/^art(\d+)([A-Z]?)(.*)$/) ?? [];
  const [, nb, lb = '', rb = ''] = b.match(/^art(\d+)([A-Z]?)(.*)$/) ?? [];
  return Number(na) - Number(nb) || la.localeCompare(lb) || ra.localeCompare(rb, 'en', { numeric: true });
}

async function main(): Promise<void> {
  const [lei, ...pedidas] = process.argv.slice(2) as [LeiDaCamara, ...string[]];
  if (!(lei in PAGINAS)) throw new Error(`Lei desconhecida: ${lei}. Use ${Object.keys(PAGINAS).join(' ou ')}.`);
  const arquivo = new URL(`../src/conteudo/referencias/lei-${lei}.json`, import.meta.url);
  const atual: ReferenciaDeLei | null = existsSync(arquivo) ? JSON.parse(readFileSync(arquivo, 'utf8')) : null;
  const chaves = [...new Set([...Object.keys(atual?.dispositivos ?? {}), ...pedidas])];
  if (!chaves.length) throw new Error('Diga ao menos uma chave, como art132.IV');

  // O site da Câmara recusa (403) o User-Agent padrão do Node.
  const resposta = await fetch(PAGINAS[lei], { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; extrair-lei)' } });
  if (!resposta.ok) throw new Error(`A Câmara respondeu ${resposta.status}`);
  const html = await resposta.text();
  const pagina = dispositivosDaPagina(html);

  const dispositivos: ReferenciaDeLei['dispositivos'] = {};
  const faltando: string[] = [];
  for (const chave of chaves.sort(compararChaves)) {
    if (!(chave in pagina)) {
      faltando.push(chave);
      continue;
    }
    dispositivos[chave] = lerDispositivo(lei, chave, pagina[chave]);
    if (dispositivos[chave].situacao !== 'vigente')
      console.warn(`atenção: ${chave} está ${dispositivos[chave].situacao}`);
  }
  if (faltando.length) throw new Error(`Não achei na página: ${faltando.join(', ')}`);

  const referencia: ReferenciaDeLei = {
    fonte: PAGINAS[lei],
    extraidoEm: new Date().toISOString().slice(0, 10),
    atualizadoAte: atualizadoAte(html) || (atual?.atualizadoAte ?? ''),
    dispositivos,
  };
  writeFileSync(arquivo, `${JSON.stringify(referencia, null, 2)}\n`);
  console.log(
    `Lei ${lei}: ${Object.keys(dispositivos).length} dispositivos, atualizada até a ${referencia.atualizadoAte}`,
  );
}

main().catch((e: unknown) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
