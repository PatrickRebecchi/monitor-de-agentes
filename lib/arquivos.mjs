import { closeSync, fstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';

export const TRECHO = 256 * 1024;
export const MAX_ACOES = 8;

export const numero = (v) => (Number.isFinite(v) ? v : undefined);
/** Data ISO em milissegundos; inválida vira ausente. */
export const instante = (v) => numero(Date.parse(v));

/** Lê no máximo `bytes` do começo ou do fim do arquivo (transcrições passam de dezenas de MB). */
export function lerTrecho(arquivo, { doFim = false, bytes = TRECHO } = {}) {
  const fd = openSync(arquivo, 'r');
  try {
    const { size } = fstatSync(fd);
    const tamanho = Math.min(size, bytes);
    const buffer = Buffer.alloc(tamanho);
    const lidos = readSync(fd, buffer, 0, tamanho, doFim ? size - tamanho : 0);
    return buffer.toString('utf8', 0, lidos);
  } finally {
    closeSync(fd);
  }
}

/** Objetos JSON do fim de um .jsonl, do mais novo para o mais antigo. Linhas cortadas são ignoradas. */
export function* eventosDoFim(arquivo) {
  const linhas = lerTrecho(arquivo, { doFim: true }).split('\n');
  for (let i = linhas.length - 1; i >= 0; i--) {
    if (!linhas[i]) continue;
    try {
      const evento = JSON.parse(linhas[i]);
      if (evento && typeof evento === 'object') yield evento;
    } catch {
      // linha incompleta (início do trecho ou gravação em andamento)
    }
  }
}

/** Entradas de um diretório; pasta ausente ou ilegível vale como vazia. */
export function listar(dir) {
  try {
    return readdirSync(dir, { withFileTypes: true }).map((e) => ({
      nome: e.name,
      caminho: join(dir, e.name),
      pasta: e.isDirectory(),
    }));
  } catch {
    return [];
  }
}

/** Texto curto de uma linha, para o que vai à tela. */
export function curto(valor, max = 60) {
  if (typeof valor !== 'string') return undefined;
  const limpo = valor.replace(/\s+/g, ' ').trim();
  if (!limpo) return undefined;
  return limpo.length > max ? `${limpo.slice(0, max - 1)}…` : limpo;
}

/** Último trecho de um caminho Windows ou Unix: o caminho completo não vai à tela. */
export function nomeDoProjeto(cwd) {
  return curto(String(cwd ?? '').split(/[\\/]+/).filter(Boolean).pop()) ?? '(sem pasta)';
}
