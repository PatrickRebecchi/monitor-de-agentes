import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { lerSessoesClaude } from '../lib/claude.mjs';
import { PERMANENCIA_MS, emTeste } from '../lib/testes.mjs';

const raiz = mkdtempSync(join(tmpdir(), 'testes-'));
after(() => rmSync(raiz, { recursive: true, force: true }));

const AGORA = Date.parse('2026-12-01T12:00:00Z');
const chamada = (name, input, haMs = 0, id = '1') => ({ type: 'assistant', timestamp: new Date(AGORA - haMs).toISOString(), message: { content: [{ type: 'tool_use', id, name, input }] } });
const resposta = (id = '1') => ({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: id, content: 'ok' }] } });
const humano = { type: 'user', origin: { kind: 'human' }, message: { content: 'oi' } };
let n = 0;
function em(eventos, opcoes) {
  const caminho = join(raiz, `${n += 1}.jsonl`);
  writeFileSync(caminho, eventos.map((e) => JSON.stringify(e)).join('\n') + '\n');
  return emTeste(caminho, { agora: AGORA, ...opcoes });
}
const comando = (command, haMs) => chamada('Bash', { command }, haMs);

test('reconhece executores de teste e auditoria chamados como comando', () => {
  const sim = ['npm test', 'cd /x && npm run test -- --run', 'Set-Location C:\\x; npm audit', 'npx vitest run', 'node --test',
    'pytest -q', 'ng test --watch=false', './mvnw -q clean test', '.\\gradlew.bat test', 'cargo audit', 'npm run test:unit\n'];
  for (const c of sim) assert.equal(em([comando(c)]), true, c);
  const nao = ['grep -n "npm test" README.md', 'echo vitest', 'npm install jest', 'npm run build', 'ls testes', 'git commit -m "node --test"', 'mvn clean package'];
  for (const c of nao) assert.equal(em([comando(c)]), false, c);
});

test('comando concluído vale por um tempo; em execução ou em segundo plano, continua valendo', () => {
  assert.equal(em([comando('npm test', PERMANENCIA_MS - 1000), resposta()]), true);
  assert.equal(em([comando('npm test', PERMANENCIA_MS + 1000), resposta()]), false);
  assert.equal(em([comando('npm test', PERMANENCIA_MS * 10)]), true);
  assert.equal(em([comando('npm test', PERMANENCIA_MS * 10), resposta()], { segundoPlano: true }), true);
});

test('skill de auditoria vale o turno todo; subagente, só enquanto trabalha; turno anterior não conta', () => {
  const skill = chamada('Skill', { skill: 'api-security-auditor' }, PERMANENCIA_MS * 10);
  assert.equal(em([skill, resposta(), chamada('Read', {}, 0, '2')]), true);
  assert.equal(em([skill, resposta(), humano]), false);
  const agente = chamada('Agent', { description: 'Roda a suite de testes' });
  assert.equal(em([agente]), true);
  assert.equal(em([agente, resposta()]), false);
  assert.equal(em([chamada('Skill', { skill: 'design-produto' })]), false);
});

test('a sessão só informa se está testando quando trabalha, sem expor o comando', () => {
  const config = join(raiz, 'config');
  mkdirSync(join(config, 'sessions'), { recursive: true });
  mkdirSync(join(config, 'projects', 'C--app'), { recursive: true });
  writeFileSync(join(config, 'projects', 'C--app', 'abc.jsonl'), `${JSON.stringify(comando('npm test -- SEGREDO'))}\n`);
  const ler = (status) => {
    writeFileSync(join(config, 'sessions', '1.json'), JSON.stringify({ pid: 1, sessionId: 'abc', cwd: 'C:\\app', status }));
    return lerSessoesClaude(config, { vivo: () => true })[0];
  };
  assert.equal(ler('busy').testando, true);
  assert.equal(ler('shell').testando, true);
  assert.equal(ler('idle').testando, false);
  assert.equal(ler('waiting').testando, false);
  assert.doesNotMatch(JSON.stringify(ler('busy')), /SEGREDO/);
});
