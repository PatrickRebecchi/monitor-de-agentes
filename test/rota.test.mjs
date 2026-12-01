import assert from 'node:assert/strict';
import { test } from 'node:test';
import { montarPlanta } from '../public/planta.js';
import { andar, comprimento, rota } from '../public/rota.js';

const sessoes = (n, projetos, onde) => Array.from({ length: n }, (_, i) => ({ id: `s${String(i).padStart(2, '0')}`, projeto: `p${i % projetos}`, onde }));
const dentro = (s, x, y) => x > s.x && x < s.x + s.w && y > s.y && y < s.y + s.h;

function conferir(planta, origem, destino) {
  const pontos = rota(origem, destino);
  assert.deepEqual(pontos[0], [origem.x, origem.y]);
  assert.deepEqual(pontos.at(-1), [destino.x, destino.y]);
  const total = comprimento(pontos);
  for (let d = 0; d <= total; d += 0.2) {
    const { x, y } = andar(pontos, d);
    assert.ok(x >= 0 && y >= 0 && x <= planta.largura && y <= planta.altura, `fora do prédio: ${x},${y}`);
    for (const outra of planta.salas) {
      if (outra !== origem.sala && outra !== destino.sala) assert.ok(!dentro(outra, x, y), `atravessa ${outra.nome} em ${x},${y}`);
    }
  }
  for (let i = 1; i < pontos.length; i++) {
    const [[x0, y0], [x1, y1]] = [pontos[i - 1], pontos[i]];
    assert.ok(x0 === x1 || y0 === y1, `diagonal em ${x0},${y0} → ${x1},${y1}`);
    // Parede sul das salas de origem e destino: só se cruza pela porta.
    for (const s of [origem.sala, destino.sala]) {
      const parede = s.y + s.h - 0.5;
      if ((y0 - parede) * (y1 - parede) < 0 && x0 > s.x && x0 < s.x + s.w) assert.equal(x0, s.x + s.w / 2);
    }
  }
}

test('liga mesa, copa e sala de testes só em linhas retas, sem atravessar outras salas', () => {
  for (const [n, projetos, largura] of [[1, 1, 20], [9, 4, 40], [16, 7, 60]]) {
    const na = (onde) => montarPlanta(sessoes(n, projetos, onde), largura);
    for (const onde of ['copa', 'teste']) {
      const planta = na(onde);
      for (const sala of planta.salas) {
        for (const e of sala.estacoes) {
          conferir(planta, e.mesa, e.lugar);
          conferir(planta, e.lugar, e.mesa);
        }
      }
    }
    // Entre a sala de testes e a copa.
    const planta = na('copa');
    const teste = planta.salas.find((s) => s.tipo === 'teste');
    for (const e of planta.salas.flatMap((s) => s.estacoes)) conferir(planta, teste.bancadas[0], e.lugar);
  }
});

test('andar avança pelo caminho, informa a direção e para no fim', () => {
  const pontos = [[0, 0], [0, 0], [0, 2], [3, 2]];
  assert.equal(comprimento(pontos), 5);
  assert.deepEqual(andar(pontos, 1), { x: 0, y: 1, dir: 'down', fim: false });
  assert.deepEqual(andar(pontos, 3), { x: 1, y: 2, dir: 'right', fim: false });
  assert.deepEqual(andar(pontos, 99), { x: 3, y: 2, dir: 'right', fim: true });
  assert.deepEqual(andar([...pontos].reverse(), 1), { x: 2, y: 2, dir: 'left', fim: false });
  assert.equal(andar(pontos, -5).y, 0);
});
