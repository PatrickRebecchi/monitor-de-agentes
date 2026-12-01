import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { lerSessoesClaude } from '../lib/claude.mjs';
import { pedidoPendente, resumoDoPedido } from '../lib/pedido.mjs';

const raiz = mkdtempSync(join(tmpdir(), 'pedido-'));
after(() => rmSync(raiz, { recursive: true, force: true }));

const SEGREDO = 'TEXTO-QUE-NAO-PODE-VAZAR';
const chamada = (id, name, input) => ({ type: 'assistant', message: { content: [{ type: 'tool_use', id, name, input }] } });
const resposta = (id) => ({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: id, content: SEGREDO }] } });
const humano = { type: 'user', origin: { kind: 'human' }, message: { content: SEGREDO } };

function arquivo(nome, eventos) {
  const caminho = join(raiz, `${nome}.jsonl`);
  writeFileSync(caminho, eventos.map((e) => JSON.stringify(e)).join('\n') + '\n');
  return caminho;
}

test('resumo usa só descrição, nome do arquivo ou pergunta', () => {
  const casos = [
    ['Bash', { command: SEGREDO, description: 'Instala as dependências' }, 'Instala as dependências'],
    ['PowerShell', { command: SEGREDO }, 'Rodar comando'],
    ['Edit', { file_path: 'C:\\obras\\app\\server.mjs', old_string: SEGREDO }, 'Editar server.mjs'],
    ['Write', { file_path: '/obras/app/novo.js', content: SEGREDO }, 'Gravar novo.js'],
    ['AskUserQuestion', { questions: [{ question: 'Qual banco?', options: [SEGREDO] }] }, 'Qual banco?'],
    ['mcp__x__enviar', { corpo: SEGREDO, description: SEGREDO }, 'mcp__x__enviar'],
    ['constructor', {}, 'constructor'],
  ];
  for (const [name, input, esperado] of casos) assert.equal(resumoDoPedido({ name, input }), esperado, name);
});

test('mostra a chamada mais antiga sem resposta do último grupo', () => {
  const um = chamada('1', 'Bash', { description: 'primeiro' });
  const dois = chamada('2', 'Bash', { description: 'segundo' });
  const tres = chamada('3', 'Bash', { description: 'terceiro' });
  assert.equal(pedidoPendente(arquivo('a', [um, resposta('1'), dois, tres])), 'segundo');
  assert.equal(pedidoPendente(arquivo('b', [um, dois, resposta('1'), resposta('2')])), undefined);
  // Chamada abandonada antes de uma nova mensagem do usuário não conta.
  assert.equal(pedidoPendente(arquivo('c', [um, humano])), undefined);
});

test('pedido só aparece em sessão esperando e com resumos ligados', () => {
  const config = join(raiz, 'config');
  mkdirSync(join(config, 'sessions'), { recursive: true });
  mkdirSync(join(config, 'projects', 'C--app'), { recursive: true });
  writeFileSync(join(config, 'projects', 'C--app', 'abc.jsonl'), `${JSON.stringify(chamada('1', 'Bash', { command: SEGREDO, description: 'Publicar' }))}\n`);
  const ler = (status, titulos) => {
    writeFileSync(join(config, 'sessions', '1.json'), JSON.stringify({ pid: 1, sessionId: 'abc', cwd: 'C:\\app', status }));
    return lerSessoesClaude(config, { vivo: () => true, titulos })[0];
  };
  assert.equal(ler('waiting', true).pedido, 'Publicar');
  assert.equal(ler('waiting', false).pedido, undefined);
  assert.equal(ler('busy', true).pedido, undefined);
  assert.doesNotMatch(JSON.stringify(ler('waiting', true)), new RegExp(SEGREDO));
});
