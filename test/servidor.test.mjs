import assert from 'node:assert/strict';
import { request } from 'node:http';
import { after, before, test } from 'node:test';
import { criarServidor, ENDERECO } from '../server.mjs';

let falhar = false;
const servidor = criarServidor({
  limites: () => undefined,
  lerUso: async () => {
    if (falhar) throw new Error('detalhe interno');
    return { agora: 1 };
  },
  ler: () => {
    if (falhar) throw new Error('detalhe interno');
    return [];
  },
});
let porta;
before(() => new Promise((ok) => servidor.listen(0, ENDERECO, () => { porta = servidor.address().port; ok(); })));
after(() => servidor.close());

function pedir(path, { method = 'GET', host = `localhost:${porta}` } = {}) {
  return new Promise((ok, falha) => {
    request({ host: ENDERECO, port: porta, path, method, headers: { host } }, (res) => {
      let corpo = '';
      res.on('data', (c) => (corpo += c));
      res.on('end', () => ok({ status: res.statusCode, headers: res.headers, corpo }));
    }).on('error', falha).end();
  });
}

test('responde página e API para Host local, sem CORS', async () => {
  for (const host of [`localhost:${porta}`, `127.0.0.1:${porta}`]) assert.equal((await pedir('/', { host })).status, 200);
  const api = await pedir('/api/sessoes');
  assert.deepEqual(JSON.parse(api.corpo).sessoes, []);
  assert.equal(api.headers['access-control-allow-origin'], undefined);
  assert.match(api.headers['content-security-policy'], /default-src 'self'/);
});

test('serve todos os arquivos que a página importa', async () => {
  for (const path of ['/app.js', '/escritorio.js', '/planta.js', '/rota.js', '/plano.js', '/uso.js', '/comum.js', '/paineis.js', '/vendor/arte.js', '/style.css']) assert.equal((await pedir(path)).status, 200, path);
});

test('uso responde só ao Host local', async () => {
  assert.deepEqual(JSON.parse((await pedir('/api/uso')).corpo), { agora: 1 });
  assert.equal((await pedir('/api/uso', { host: 'evil.example' })).status, 403);
});

test('recusa Host externo', async () => {
  for (const host of ['evil.example', `evil.localhost:${porta}`, `localhost.evil.example:${porta}`, 'localhost:1']) {
    assert.equal((await pedir('/api/sessoes', { host })).status, 403, host);
  }
});

test('recusa qualquer método de escrita', async () => {
  for (const method of ['POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS']) {
    assert.equal((await pedir('/api/sessoes', { method })).status, 405, method);
  }
});

test('só serve a lista fechada de arquivos', async () => {
  for (const path of ['/server.mjs', '/../server.mjs', '/%2e%2e/package.json', '/__proto__', '/constructor']) {
    assert.equal((await pedir(path)).status, 404, path);
  }
});

test('erro não vaza detalhe interno', async (t) => {
  t.mock.method(console, 'error', () => {});
  falhar = true;
  const resposta = await pedir('/api/sessoes');
  const uso = await pedir('/api/uso');
  falhar = false;
  assert.equal(uso.status, 500);
  assert.doesNotMatch(uso.corpo, /detalhe interno/);
  assert.equal(resposta.status, 500);
  assert.doesNotMatch(resposta.corpo, /detalhe interno/);
});
