import assert from 'node:assert/strict';
import { appendFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { criarLeitorDeUso } from '../lib/uso.mjs';

const config = mkdtempSync(join(tmpdir(), 'uso-'));
after(() => rmSync(config, { recursive: true, force: true }));

// Meio-dia de hoje: arquivos recém-criados passam no corte por data de modificação em qualquer data.
const AGORA = new Date().setHours(12, 0, 0, 0);
const HORA = 3_600_000;
const SEGREDO = 'TEXTO-QUE-NAO-PODE-VAZAR';
const linha = (id, horasAtras, saida) => JSON.stringify({
  type: 'assistant', requestId: 'r', cwd: 'C:\\obras\\app', timestamp: new Date(AGORA - horasAtras * HORA).toISOString(),
  message: {
    id, model: 'modelo-x', content: [{ type: 'text', text: SEGREDO }],
    usage: { input_tokens: 1, output_tokens: saida, cache_creation_input_tokens: 2, cache_read_input_tokens: 100 },
  },
});

test('soma por período sem contar repetidos, lê acréscimos e não expõe conteúdo', async () => {
  const dir = join(config, 'projects', 'p');
  mkdirSync(join(dir, 'sessao', 'subagents'), { recursive: true });
  const principal = join(dir, 'a.jsonl');
  // m1 repetida (uma linha por bloco), m2 de hoje fora das 5 h, m3 de ontem, m4 antiga, lixo e linha incompleta.
  const completas = [linha('m1', 1, 5), linha('m1', 1, 10), linha('m2', 8, 20), linha('m3', 30, 40), linha('m4', 24 * 20, 999), '{"usage": quebrado'];
  writeFileSync(principal, `${completas.join('\n')}\n${linha('m5', 2, 7)}`);
  // Sessão retomada (m1 copiada) e subagente.
  writeFileSync(join(dir, 'b.jsonl'), `${linha('m1', 1, 10)}\n`);
  writeFileSync(join(dir, 'sessao', 'subagents', 'agent-1.jsonl'), `${linha('s1', 3, 3)}\n`);

  const ler = criarLeitorDeUso(config);
  const antes = await ler(AGORA);
  assert.equal(antes.periodos.cincoHoras.saida, 13);
  assert.equal(antes.periodos.hoje.saida, 33);
  assert.equal(antes.periodos.semana.saida, 73);
  assert.equal(antes.periodos.semana.respostas, 4);
  assert.equal(antes.dias.length, 7);
  assert.equal(antes.dias.at(-2).saida, 40);
  assert.deepEqual(antes.projetos.map((p) => p.nome), ['app']);
  assert.equal(antes.modelos[0].cacheLido, 400);

  // Completa a linha pendente (m5) e acrescenta outra.
  // m6 vem de uma subpasta: continua contando no projeto em que a sessão começou.
  const emSubpasta = linha('m6', 0.5, 100).replace('obras\\\\app', 'obras\\\\app\\\\sub');
  assert.match(emSubpasta, /sub/);
  appendFileSync(principal, `\n${emSubpasta}\n`);
  const depois = await ler(AGORA);
  assert.equal(depois.periodos.cincoHoras.saida, 120);
  assert.deepEqual(depois.projetos.map((p) => p.nome), ['app']);
  assert.doesNotMatch(JSON.stringify(depois), new RegExp(`${SEGREDO}|obras`));
});

test('sem pasta de projetos, tudo zerado', async () => {
  const vazio = await criarLeitorDeUso(join(config, 'nada'))(AGORA);
  assert.equal(vazio.periodos.semana.respostas, 0);
  assert.deepEqual(vazio.modelos, []);
});
