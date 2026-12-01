import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DESCANSO_MS, descansa, destino, estacaoEm, larguraIdeal, montarPlanta } from '../public/planta.js';

const sessoes = (n, onde = () => 'mesa') => Array.from({ length: n }, (_, i) => ({ id: `s${String(i).padStart(2, '0')}`, projeto: `p${i % 3}`, estado: 'parado', onde: onde(i) }));
const sobrepoe = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const todas = (planta) => planta.salas.flatMap((s) => s.estacoes);

test('salas não se sobrepõem, cabem na planta e cada sessão tem uma mesa dentro da sua sala', () => {
  for (const [n, largura] of [[0, 20], [1, 20], [10, 40], [25, 90]]) {
    const planta = montarPlanta(sessoes(n), largura);
    assert.equal(todas(planta).length, n);
    assert.equal(new Set(todas(planta).map((e) => `${e.mesa.tx},${e.mesa.ty}`)).size, n);
    for (const { sessao, mesa, lugar } of todas(planta)) {
      const { sala, tx, ty } = mesa;
      assert.equal(lugar, mesa);
      assert.equal(sessao.projeto, sala.nome);
      assert.ok(tx > sala.x && tx + 2 < sala.x + sala.w && ty > sala.y + 2 && ty + 2 < sala.y + sala.h);
    }
    planta.salas.forEach((a, i) => {
      assert.ok(a.x >= 0 && a.x + a.w <= planta.largura && a.y + a.h <= planta.altura);
      for (const b of planta.salas.slice(i + 1)) assert.ok(!sobrepoe(a, b), `${a.nome} x ${b.nome}`);
    });
  }
});

test('a mesa não muda quando só o estado, o lugar ou a ordem de chegada mudam', () => {
  const mesas = (lista) => todas(montarPlanta(lista, 40)).map((e) => `${e.sessao.id}@${e.mesa.tx - e.mesa.sala.x},${e.mesa.ty - e.mesa.sala.y}`);
  const mudadas = sessoes(7, (i) => ['mesa', 'copa', 'teste'][i % 3]).reverse().map((s) => ({ ...s, estado: 'esperando' }));
  assert.deepEqual(mesas(mudadas), mesas(sessoes(7)));
});

test('há sempre copa e sala de testes, com bancadas mesmo sem ninguém', () => {
  const planta = montarPlanta([], 40);
  assert.deepEqual(planta.salas.map((s) => s.tipo), ['teste', 'copa']);
  assert.equal(planta.salas[0].bancadas.length, 3);
});

test('quem sai da mesa ganha um lugar só seu na sala de destino e é clicável lá', () => {
  for (const onde of ['copa', 'teste']) {
    for (const quantos of [1, 9, 10, 23]) {
      const planta = montarPlanta(sessoes(quantos + 2, (i) => (i < quantos ? onde : 'mesa')), 40);
      const destinoSala = planta.salas.find((s) => s.tipo === onde);
      const fora = todas(planta).filter((e) => e.lugar !== e.mesa);
      assert.equal(fora.length, quantos);
      assert.equal(planta.ocupacao[onde], quantos);
      assert.equal(new Set(fora.map((e) => `${e.lugar.x},${e.lugar.y}`)).size, quantos);
      for (const e of fora) {
        const { x, y, sala } = e.lugar;
        assert.equal(sala, destinoSala);
        assert.ok(x > sala.x && x < sala.x + sala.w && y > sala.y + 2 && y < sala.y + sala.h - 0.5, `${onde} ${quantos}: ${x},${y}`);
        assert.equal(estacaoEm(planta, x * 16, y * 16 - 10, 16)?.sessao.id, e.sessao.id);
        assert.notEqual(estacaoEm(planta, e.mesa.x * 16, e.mesa.y * 16 - 10, 16)?.sessao.id, e.sessao.id);
      }
    }
  }
});

test('clique em cada mesa devolve a sessão dela; fora das mesas, nada', () => {
  const planta = montarPlanta(sessoes(10), larguraIdeal(sessoes(10), 1.6));
  for (const e of todas(planta)) assert.equal(estacaoEm(planta, e.mesa.x * 16, e.mesa.y * 16 - 16, 16).sessao.id, e.sessao.id);
  assert.equal(estacaoEm(planta, 0, 0, 16), undefined);
});

test('testando vai para a sala de testes; parado há tempo, para a copa; o resto fica na mesa', () => {
  const ha = (estado, ms, extra) => destino({ estado, desde: 1e9 - ms, ...extra }, 1e9);
  assert.equal(ha('parado', DESCANSO_MS), 'copa');
  assert.equal(ha('desconhecido', DESCANSO_MS), 'copa');
  assert.equal(ha('parado', DESCANSO_MS - 1), 'mesa');
  for (const estado of ['trabalhando', 'esperando', 'shell']) assert.equal(ha(estado, DESCANSO_MS * 10), 'mesa');
  assert.equal(ha('trabalhando', 0, { testando: true }), 'teste');
  assert.equal(ha('shell', 0, { testando: true }), 'teste');
  assert.equal(descansa({ estado: 'parado' }, 1e9), false);
});
