// Percentual do plano (5 horas e semana). A origem é o JSON que o próprio Claude Code entrega ao comando de
// statusline (campo `rate_limits`): nenhuma credencial é lida e nenhuma API é chamada.
import { homedir } from 'node:os';
import { join } from 'node:path';
import { lerTrecho, numero } from './arquivos.mjs';

export const ARQUIVO_LIMITES = join(homedir(), '.claude-monitor', 'limites.json');

function janela(w) {
  const percentual = numero(w?.used_percentage ?? w?.percentual);
  if (percentual === undefined) return undefined;
  // O Claude Code informa o reinício em segundos; o arquivo gravado já usa milissegundos.
  const reinicia = numero(w.reinicia) ?? (numero(w.resets_at) === undefined ? undefined : w.resets_at * 1000);
  return { percentual: Math.min(100, Math.max(0, percentual)), reinicia };
}

/** Extrai só os dois percentuais e horários; undefined se não houver nenhum. */
export function limitesDe(dados) {
  const cincoHoras = janela(dados?.five_hour ?? dados?.cincoHoras);
  const semana = janela(dados?.seven_day ?? dados?.semana);
  return cincoHoras || semana ? { cincoHoras, semana } : undefined;
}

export function lerLimites(arquivo = ARQUIVO_LIMITES) {
  try {
    const dados = JSON.parse(lerTrecho(arquivo, { bytes: 4096 }));
    const limites = limitesDe(dados);
    return limites && { ...limites, capturadoEm: numero(dados.capturadoEm) };
  } catch {
    return undefined;
  }
}
