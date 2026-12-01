// Caminho entre dois lugares do escritório, em tiles. Puro (sem DOM) para ser testado no Node.
// Fora das salas anda-se só nos corredores: a faixa abaixo de cada sala, o vão à esquerda de cada coluna
// e o corredor principal no topo do prédio.
export const MEIO_DO_CORREDOR = 1.5;

/** De um lugar até o corredor sob a porta da sua sala. */
function ateOCorredor({ sala, x, y, saida }) {
  const fundo = sala.y + sala.h - 1.4;
  const porta = sala.x + sala.w / 2;
  return [[x, y], ...saida, [saida.at(-1)[0], fundo], [porta, fundo], [porta, sala.y + sala.h + MEIO_DO_CORREDOR]];
}

function entreSalas(de, para) {
  const saidaDe = de.y + de.h + MEIO_DO_CORREDOR;
  const saidaPara = para.y + para.h + MEIO_DO_CORREDOR;
  const lateralDe = de.x - MEIO_DO_CORREDOR;
  const lateralPara = para.x - MEIO_DO_CORREDOR;
  const topo = MEIO_DO_CORREDOR;
  // Mesma coluna: basta o vão lateral. Colunas diferentes passam pelo corredor do topo.
  return de.x === para.x
    ? [[lateralDe, saidaDe], [lateralDe, saidaPara]]
    : [[lateralDe, saidaDe], [lateralDe, topo], [lateralPara, topo], [lateralPara, saidaPara]];
}

/** Pontos do lugar `origem` até o lugar `destino`; o caminho de volta é o mesmo, ao contrário. */
export function rota(origem, destino) {
  return [...ateOCorredor(origem), ...entreSalas(origem.sala, destino.sala), ...ateOCorredor(destino).reverse()];
}

export const comprimento = (pontos) => pontos.slice(1).reduce((total, [x, y], i) => total + Math.hypot(x - pontos[i][0], y - pontos[i][1]), 0);

/** Posição e direção do olhar depois de andar `distancia` tiles pelo caminho. */
export function andar(pontos, distancia) {
  let resta = Math.max(0, distancia);
  let dir = 'down';
  for (let i = 1; i < pontos.length; i++) {
    const [x0, y0] = pontos[i - 1];
    const [x1, y1] = pontos[i];
    const trecho = Math.hypot(x1 - x0, y1 - y0);
    if (!trecho) continue;
    dir = Math.abs(x1 - x0) > Math.abs(y1 - y0) ? (x1 > x0 ? 'right' : 'left') : (y1 > y0 ? 'down' : 'up');
    if (resta < trecho) return { x: x0 + ((x1 - x0) * resta) / trecho, y: y0 + ((y1 - y0) * resta) / trecho, dir, fim: false };
    resta -= trecho;
  }
  const [x, y] = pontos.at(-1);
  return { x, y, dir, fim: true };
}
