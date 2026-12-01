import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { lerLimites } from '../lib/limites.mjs';
import { COMANDO, planejar } from '../scripts/plano.mjs';

const casa = mkdtempSync(join(tmpdir(), 'plano-'));
after(() => rmSync(casa, { recursive: true, force: true }));

// O script grava na pasta do usuário: o teste aponta a "pasta do usuário" para um temporário.
const statusline = (entrada) => spawnSync(process.execPath, [fileURLToPath(new URL('../scripts/statusline.mjs', import.meta.url))],
  { input: entrada, encoding: 'utf8', env: { ...process.env, HOME: casa, USERPROFILE: casa } });
const arquivo = join(casa, '.claude-monitor', 'limites.json');

test('statusline grava só percentuais e horários', () => {
  const r = statusline(JSON.stringify({
    transcript_path: 'SEGREDO', cwd: 'SEGREDO',
    rate_limits: { five_hour: { used_percentage: 34.4, resets_at: 2000 }, seven_day: { used_percentage: 150 } },
  }));
  assert.equal(r.status, 0);
  assert.equal(r.stdout.trim(), '5h 34% · semana 100%');
  assert.doesNotMatch(readFileSync(arquivo, 'utf8'), /SEGREDO/);
  assert.partialDeepStrictEqual(lerLimites(arquivo), { cincoHoras: { percentual: 34.4, reinicia: 2_000_000 }, semana: { percentual: 100 } });
});

test('entrada sem limites ou inválida não imprime, não falha e não apaga o que havia', () => {
  const antes = readFileSync(arquivo, 'utf8');
  for (const entrada of ['', 'lixo', '{}', '{"rate_limits":{}}']) {
    const r = statusline(entrada);
    assert.deepEqual([r.status, r.stdout, r.stderr], [0, '', ''], entrada);
  }
  assert.equal(readFileSync(arquivo, 'utf8'), antes);
});

test('arquivo ausente ou quebrado vale como sem dados', () => {
  assert.equal(lerLimites(join(casa, 'nao-existe')), undefined);
  writeFileSync(join(casa, 'ruim.json'), '{');
  assert.equal(lerLimites(join(casa, 'ruim.json')), undefined);
});

test('instalação preserva o restante e nunca sobrescreve statusline de terceiros', () => {
  const base = { model: 'x', theme: 'dark' };
  const instalado = planejar(base, 'instalar').settings;
  assert.deepEqual(instalado, { ...base, statusLine: { type: 'command', command: COMANDO } });
  assert.deepEqual(planejar(instalado, 'remover').settings, base);
  const alheia = { statusLine: { type: 'command', command: 'outra' } };
  for (const acao of ['instalar', 'remover']) assert.equal(planejar(alheia, acao).settings, undefined);
});
