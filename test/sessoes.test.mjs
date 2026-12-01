import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { lerSessoesClaude } from '../lib/claude.mjs';
import { JANELA_MS, lerSessoesCodex } from '../lib/codex.mjs';

const raiz = mkdtempSync(join(tmpdir(), 'monitor-'));
after(() => rmSync(raiz, { recursive: true, force: true }));

const SEGREDO = 'TEXTO-QUE-NAO-PODE-VAZAR';
const jsonl = (...eventos) => eventos.map((e) => JSON.stringify(e)).join('\n') + '\n';

function claude(nome, registro, eventos) {
  const config = join(raiz, nome);
  mkdirSync(join(config, 'sessions'), { recursive: true });
  writeFileSync(join(config, 'sessions', '10.json'), typeof registro === 'string' ? registro : JSON.stringify(registro));
  if (eventos) {
    mkdirSync(join(config, 'projects', 'C--obras-app'), { recursive: true });
    writeFileSync(join(config, 'projects', 'C--obras-app', 'abc.jsonl'), jsonl(...eventos));
  }
  return config;
}

const REGISTRO = { pid: 10, sessionId: 'abc', cwd: 'C:\\obras\\app', status: 'waiting', waitingFor: 'permissão', statusUpdatedAt: 5 };

test('Claude: devolve estado e última ferramenta, sem conteúdo nem caminho completo', () => {
  const config = claude('ok', REGISTRO, [
    { type: 'user', message: { content: SEGREDO } },
    { type: 'assistant', timestamp: '2026-12-01T10:00:00Z', message: { model: 'modelo-x', content: [{ type: 'tool_use', name: 'Read', input: { path: SEGREDO } }, { type: 'tool_use', name: 'Bash', input: { command: SEGREDO } }] } },
    { type: 'system', subtype: 'turn_duration', durationMs: 1500 },
    { type: 'assistant', message: { content: [{ type: 'text', text: SEGREDO }] } },
  ]);
  const sessoes = lerSessoesClaude(config, { vivo: () => true });
  assert.equal(sessoes.length, 1);
  assert.partialDeepStrictEqual(sessoes[0], { projeto: 'app', estado: 'esperando', esperando: 'permissão', acao: 'Bash', desde: 5 });
  assert.doesNotMatch(JSON.stringify(sessoes), new RegExp(`${SEGREDO}|obras`));
  assert.deepEqual(sessoes[0].acoes.map((a) => a.nome), ['Bash', 'Read']);
  assert.equal(sessoes[0].acoes[0].quando, Date.parse('2026-12-01T10:00:00Z'));
  assert.partialDeepStrictEqual(sessoes[0], { modelo: 'modelo-x', turnoMs: 1500 });
});

test('Claude: título só aparece quando pedido; o nome dado pelo usuário vence o gerado', () => {
  const config = claude('titulo', REGISTRO, [
    { type: 'custom-title', customTitle: 'Nome que dei' },
    { type: 'ai-title', aiTitle: 'Resumo gerado' },
  ]);
  assert.equal(lerSessoesClaude(config, { vivo: () => true })[0].titulo, undefined);
  assert.equal(lerSessoesClaude(config, { vivo: () => true, titulos: true })[0].titulo, 'Nome que dei');
  const gerado = claude('titulo2', REGISTRO, [{ type: 'ai-title', aiTitle: 'Antigo' }, { type: 'ai-title', aiTitle: 'Resumo gerado' }]);
  assert.equal(lerSessoesClaude(gerado, { vivo: () => true, titulos: true })[0].titulo, 'Resumo gerado');
});

test('Claude: processo encerrado, JSON quebrado e pasta ausente não geram sessão', () => {
  assert.deepEqual(lerSessoesClaude(claude('morto', REGISTRO), { vivo: () => false }), []);
  assert.deepEqual(lerSessoesClaude(claude('quebrado', '{"pid":'), { vivo: () => true }), []);
  assert.deepEqual(lerSessoesClaude(join(raiz, 'nao-existe')), []);
});

test('Claude: sessionId com caminho não abre arquivo fora de projects', () => {
  const config = claude('fuga', { ...REGISTRO, sessionId: '../../fora' });
  writeFileSync(join(raiz, 'fora.jsonl'), jsonl({ type: 'assistant', message: { content: [{ type: 'tool_use', name: SEGREDO }] } }));
  mkdirSync(join(config, 'projects', 'C--obras-app'), { recursive: true });
  assert.equal(lerSessoesClaude(config, { vivo: () => true })[0].acao, undefined);
});

function codex(nome, eventos, idadeMs = 0) {
  const home = join(raiz, nome);
  const dia = join(home, 'sessions', '2026', '12', '01');
  mkdirSync(dia, { recursive: true });
  const arquivo = join(dia, 'rollout-teste.jsonl');
  writeFileSync(arquivo, jsonl({ type: 'session_meta', payload: { cwd: 'C:\\obras\\api', base_instructions: SEGREDO } }, ...eventos));
  const quando = new Date(Date.now() - idadeMs);
  utimesSync(arquivo, quando, quando);
  return home;
}

const evento = (type) => ({ type: 'event_msg', payload: { type } });
const chamada = { type: 'response_item', payload: { type: 'function_call', name: 'exec', arguments: SEGREDO } };

test('Codex: turno aberto é trabalhando; concluído é parado', () => {
  const [aberta] = lerSessoesCodex(codex('c1', [evento('task_started'), chamada]));
  assert.partialDeepStrictEqual(aberta, { projeto: 'api', estado: 'trabalhando', acao: 'exec' });
  assert.doesNotMatch(JSON.stringify(aberta), new RegExp(`${SEGREDO}|obras`));
  const [fechada] = lerSessoesCodex(codex('c2', [evento('task_started'), chamada, evento('task_complete')]));
  assert.equal(fechada.estado, 'parado');
});

test('Codex: turno mudo vira desconhecido e sessão antiga some', () => {
  assert.equal(lerSessoesCodex(codex('c3', [evento('task_started')], 10 * 60_000))[0].estado, 'desconhecido');
  assert.deepEqual(lerSessoesCodex(codex('c4', [evento('task_complete')], JANELA_MS + 60_000)), []);
});
