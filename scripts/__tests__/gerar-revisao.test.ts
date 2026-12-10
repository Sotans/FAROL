import { execFileSync } from 'child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

const base = { nivel: 2, explicacao: 'Explicação.', dica: 'Dica.' };
const modulo = {
  nome: 'Módulo de teste',
  partes: [
    {
      nome: 'Parte única',
      questoes: [
        {
          ...base,
          tipo: 'lacunaLei',
          enunciado: 'Complete.',
          texto: 'a lei não ___ da apreciação',
          opcoes: ['excluirá', 'incluirá'],
          correta: 0,
        },
        {
          ...base,
          tipo: 'casoConcreto',
          contexto: 'Um servidor faltou.',
          enunciado: 'O que cabe?',
          opcoes: ['Advertência', 'Nada'],
          correta: 0,
        },
        {
          ...base,
          tipo: 'classificar',
          enunciado: 'Arraste.',
          colunas: ['Prévio', 'Posterior'],
          itens: [
            { texto: 'Autorização', coluna: 0 },
            { texto: 'Julgamento de contas', coluna: 1 },
          ],
        },
        {
          ...base,
          tipo: 'certoErradoCorrige',
          enunciado: 'Certo ou errado?',
          trechos: ['O Tribunal', 'julga as contas'],
          errado: 1,
          correcoes: ['anula as contas', 'aprecia as contas'],
          correcao: 1,
        },
      ],
    },
  ],
  farol: [],
};

describe('gerar-revisao.js', () => {
  const pasta = mkdtempSync(join(tmpdir(), 'revisao-'));
  const entrada = join(pasta, 'm.json');
  const saida = join(pasta, 'm.md');
  writeFileSync(entrada, JSON.stringify(modulo));
  execFileSync('node', [join(__dirname, '..', 'gerar-revisao.js'), entrada, saida]);
  const md = readFileSync(saida, 'utf8');

  it('mostra o texto da lacuna e a palavra certa', () => {
    expect(md).toContain('a lei não ___ da apreciação');
    expect(md).toContain('- **excluirá** ✓');
  });

  it('mostra o contexto do caso concreto', () => {
    expect(md).toContain('Um servidor faltou.');
  });

  it('mostra cada item de classificar com a coluna certa', () => {
    expect(md).toContain('- Autorização → **Prévio**');
    expect(md).toContain('- Julgamento de contas → **Posterior**');
  });

  it('mostra o trecho errado e a correção certa', () => {
    expect(md).toContain('**[julga as contas]**');
    expect(md).toContain('- Correção: **aprecia as contas**');
  });
});
