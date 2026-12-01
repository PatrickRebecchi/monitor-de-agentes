// Planta do escritório, em tiles. Pura (sem DOM) para poder ser testada no Node.
export const LARGURA_SALA = 14;
/** Vão entre as salas: é o corredor por onde os personagens andam. */
export const FOLGA = 3;
const MESAS_POR_FILEIRA = 3;
const ALTURA_PAREDE = 2;
const ALTURA_FILEIRA = 5;
const ALTURA_COPA = 9;

/** Tempo parado até o personagem ir descansar na copa. */
export const DESCANSO_MS = 5 * 60 * 1000;
export const descansa = (s, agora) => ['parado', 'desconhecido'].includes(s.estado) && agora - s.desde >= DESCANSO_MS;
/** Onde o personagem deve estar: 'mesa', 'copa' ou 'teste'. */
export const destino = (s, agora) => (s.testando ? 'teste' : descansa(s, agora) ? 'copa' : 'mesa');

// Um "lugar" é onde o personagem fica: x é o centro e y os pés; `saida` são os pontos que levam dali a um
// trecho livre da sala, por onde se desce até a porta sem atravessar a mobília.

/** Mesa `i` de uma sala de mesas (projeto ou testes). */
function mesa(sala, i) {
  const tx = sala.x + 2 + (i % MESAS_POR_FILEIRA) * 4;
  const ty = sala.y + ALTURA_PAREDE + 2 + Math.floor(i / MESAS_POR_FILEIRA) * ALTURA_FILEIRA;
  const x = tx + 1;
  const y = ty + 2;
  // Os vãos entre as colunas de mesas ficam em +5 e +9.
  const vao = sala.x + (x - sala.x > sala.w / 2 ? 9 : 5);
  return { sala, tipo: 'mesa', tx, ty, x, y, saida: [[x, y + 0.6], [vao, y + 0.6]] };
}
const alturaDeMesas = (quantas) => ALTURA_PAREDE + Math.max(1, Math.ceil(quantas / MESAS_POR_FILEIRA)) * ALTURA_FILEIRA + 1;

// Lugares da copa, relativos ao canto do piso.
const sofa = (x, extra) => ({ x, y: 2.9, tipo: 'sofa', saida: [[x, 3.4], [6.5, 3.4]], ...extra });
const emPe = (x, y) => ({ x, y, tipo: 'cafe', saida: [[x, y + 0.5], [6.5, y + 0.5]] });
const NA_COPA = [
  sofa(8.6), sofa(9.5, { nomeAcima: true }), sofa(10.4),
  { x: 2.5, y: 3.9, tipo: 'cadeira', dir: 'right', saida: [[2.5, 4.8], [6.5, 4.8]] },
  { x: 4.5, y: 3.9, tipo: 'cadeira', dir: 'left', saida: [[4.5, 4.8], [6.5, 4.8]] },
  { x: 12.5, y: 4.9, tipo: 'puff', saida: [[12.5, 5.6], [7, 5.6]] },
  emPe(2.5, 1.8), emPe(4.5, 1.8), emPe(6.5, 1.8),
];
const EM_PE_POR_FILEIRA = 5;

/** O i-ésimo lugar da copa; passando dos fixos, abre fileiras de gente em pé no fim da sala. */
function naCopa(sala, i) {
  const extra = i - NA_COPA.length;
  const l = extra < 0 ? NA_COPA[i] : emPe(3 + (extra % EM_PE_POR_FILEIRA) * 2, 7 + Math.floor(extra / EM_PE_POR_FILEIRA) * 2);
  const noPredio = ([x, y]) => [sala.x + x, sala.y + ALTURA_PAREDE + y];
  const [x, y] = noPredio([l.x, l.y]);
  return { ...l, sala, x, y, saida: l.saida.map(noPredio) };
}
const alturaDaCopa = (quantos) => ALTURA_COPA + Math.ceil(Math.max(0, quantos - NA_COPA.length) / EM_PE_POR_FILEIRA) * 2;

const porId = (a, b) => a.id.localeCompare(b.id);

function salasDeProjeto(sessoes) {
  const porProjeto = new Map();
  // Ordem estável: ninguém troca de mesa porque mudou de estado.
  for (const s of [...sessoes].sort((a, b) => a.projeto.localeCompare(b.projeto) || porId(a, b))) {
    porProjeto.set(s.projeto, [...(porProjeto.get(s.projeto) ?? []), s]);
  }
  return [...porProjeto].map(([nome, lista]) => ({ tipo: 'projeto', nome, sessoes: lista, w: LARGURA_SALA, h: alturaDeMesas(lista.length) }));
}

/**
 * Distribui as salas em colunas, sempre na coluna mais baixa, e centraliza o conjunto. Cada sessão tem uma
 * mesa na sala do projeto e um `lugar`, que é onde o personagem está (`sessao.onde`).
 */
export function montarPlanta(sessoes, larguraDisponivel) {
  const em = (onde) => sessoes.filter((s) => s.onde === onde).sort(porId);
  const descansando = em('copa');
  const testando = em('teste');
  const copa = { tipo: 'copa', nome: 'Copa', sessoes: [], w: LARGURA_SALA, h: alturaDaCopa(descansando.length) };
  const teste = { tipo: 'teste', nome: 'Sala de testes', sessoes: [], w: LARGURA_SALA, h: alturaDeMesas(testando.length) };
  const salas = [...salasDeProjeto(sessoes), teste, copa];

  const passo = LARGURA_SALA + FOLGA;
  const colunas = Math.max(1, Math.min(salas.length, Math.floor((larguraDisponivel - FOLGA) / passo)));
  const largura = Math.max(larguraDisponivel, colunas * passo + FOLGA);
  const margem = Math.floor((largura - (colunas * passo - FOLGA)) / 2);
  const alturas = Array(colunas).fill(FOLGA);
  for (const sala of salas) {
    const coluna = alturas.indexOf(Math.min(...alturas));
    sala.x = margem + coluna * passo;
    sala.y = alturas[coluna];
    alturas[coluna] += sala.h + FOLGA;
  }

  const fora = new Map([
    ...descansando.map((s, i) => [s.id, naCopa(copa, i)]),
    ...testando.map((s, i) => [s.id, mesa(teste, i)]),
  ]);
  for (const sala of salas) {
    sala.estacoes = sala.sessoes.map((sessao, i) => {
      const propria = mesa(sala, i);
      return { sessao, mesa: propria, lugar: fora.get(sessao.id) ?? propria };
    });
  }
  // A sala de testes tem sempre ao menos uma fileira de bancadas, ocupadas ou não.
  const quantas = Math.max(1, Math.ceil(testando.length / MESAS_POR_FILEIRA)) * MESAS_POR_FILEIRA;
  teste.bancadas = Array.from({ length: quantas }, (_, i) => mesa(teste, i));

  return {
    largura,
    altura: Math.max(...alturas),
    salas,
    colunasX: Array.from({ length: colunas }, (_, i) => margem + i * passo),
    ocupacao: { copa: descansando.length, teste: testando.length },
  };
}

/** Estação cujo personagem está sob um ponto, em pixels do mundo. */
export function estacaoEm(planta, x, y, tile) {
  for (const sala of planta.salas) {
    for (const e of sala.estacoes) {
      const l = e.lugar;
      // Nas mesas a área vai do balão à etiqueta do nome; na copa os lugares são próximos.
      const [meia, acima, abaixo] = l.tipo === 'mesa' ? [1.5 * tile, 3.5 * tile, tile] : [tile / 2, 28, 12];
      if (x >= l.x * tile - meia && x < l.x * tile + meia && y >= l.y * tile - acima && y < l.y * tile + abaixo) return e;
    }
  }
  return undefined;
}

/** Largura (em tiles) que deixa o conjunto de salas com proporção próxima à da tela. */
export function larguraIdeal(sessoes, proporcao) {
  const salas = new Set(sessoes.map((s) => s.projeto)).size + 2;
  const colunas = Math.max(1, Math.min(salas, Math.round(Math.sqrt(salas * proporcao))));
  return colunas * (LARGURA_SALA + FOLGA) + FOLGA;
}
