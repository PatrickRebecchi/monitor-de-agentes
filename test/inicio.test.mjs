import assert from 'node:assert/strict';
import { test } from 'node:test';
import { comandoDeInicio } from '../scripts/inicio.mjs';

const base = { node: 'C:\\Program Files\\nodejs\\node.exe', servidor: 'C:\\Users\\a b\\monitor\\server.mjs', sistema: 'C:\\Windows' };

test('comando de início põe cada caminho entre aspas, sem janela e com títulos', () => {
  const comando = comandoDeInicio(base);
  assert.match(comando, /conhost\.exe" --headless "/);
  assert.ok(comando.includes(`"${base.node}" "${base.servidor}" --titulos`));
});

test('comando longo demais é recusado em vez de falhar calado no login', () => {
  assert.throws(() => comandoDeInicio({ ...base, servidor: `C:\\${'x'.repeat(260)}\\server.mjs` }), /longo demais/);
});
