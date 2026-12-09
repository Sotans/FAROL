import { diagnosticoCobre } from '../dados';

describe('diagnosticoCobre', () => {
  it('cobre Português, que tem questões no diagnóstico', () => {
    expect(diagnosticoCobre('portugues')).toBe(true);
  });

  it('não cobre Raciocínio Lógico, que ainda não tem questões nele', () => {
    expect(diagnosticoCobre('raciocinioLogico')).toBe(false);
  });
});
