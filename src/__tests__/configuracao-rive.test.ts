/* eslint-disable @typescript-eslint/no-require-imports */
test('metro trata .riv e .wasm como assets', () => {
  const config = require('../../metro.config.js');
  expect(config.resolver.assetExts).toEqual(expect.arrayContaining(['riv', 'wasm']));
});

test('eas tem perfil de desenvolvimento com dev client', () => {
  const eas = require('../../eas.json');
  expect(eas.build.development).toMatchObject({ developmentClient: true, distribution: 'internal' });
});
