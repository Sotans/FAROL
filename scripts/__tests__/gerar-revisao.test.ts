import { execFileSync } from 'child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'fs';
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
        {
          ...base,
          tipo: 'multipla',
          enunciado: 'Qual é o [artigo] certo?',
          opcoes: ['art. 5º | caput', 'art. *37*'],
          correta: 1,
        },
      ],
    },
  ],
  farol: [],
};

const pasta = mkdtempSync(join(tmpdir(), 'revisao-'));

afterAll(() => {
  // roda depois da limpeza do describe: a pasta temporária não pode sobrar
  expect(existsSync(pasta)).toBe(false);
});

describe('gerar-revisao.js', () => {
  const entrada = join(pasta, 'm.json');
  const saida = join(pasta, 'm.md');
  writeFileSync(entrada, JSON.stringify(modulo));
  execFileSync('node', [join(__dirname, '..', 'gerar-revisao.js'), entrada, saida]);
  const md = readFileSync(saida, 'utf8');
  afterAll(() => rmSync(pasta, { recursive: true, force: true }));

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

  it('escapa os símbolos do markdown no conteúdo', () => {
    expect(md).toContain('Qual é o \\[artigo\\] certo?');
    expect(md).toContain('- art. 5º \\| caput');
    expect(md).toContain('- **art. \\*37\\*** ✓');
  });
});
