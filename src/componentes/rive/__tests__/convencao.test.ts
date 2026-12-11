import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';

import { MAQUINA_PADRAO, TRIGGER_DE_FIM } from '../tipos';

const RAIZ = join(__dirname, '../../../../rive');
const projetos = readdirSync(RAIZ, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

// O runtime web só toca a máquina de estados quando ela é pedida pelo nome; o do celular usa a
// padrão do arquivo. Com a convenção, os dois tocam a mesma.
describe.each(projetos)('rive/%s', (projeto) => {
  const rml = readFileSync(join(RAIZ, projeto, 'scene.rml'), 'utf8');

  test(`a máquina padrão se chama "${MAQUINA_PADRAO}"`, () => {
    const padrao = /<Artboard[^>]*defaultStateMachineId="([^"]+)"/.exec(rml)?.[1];
    expect(padrao).toBeDefined();
    const nome = new RegExp(`<StateMachine[^>]*name="([^"]+)"[^>]*id="${padrao}"`).exec(rml)?.[1];
    expect(nome).toBe(MAQUINA_PADRAO);
  });

  test(`o view model tem o trigger "${TRIGGER_DE_FIM}"`, () => {
    expect(rml).toMatch(new RegExp(`<ViewModelPropertyTrigger[^>]*name="${TRIGGER_DE_FIM}"`));
  });
});
